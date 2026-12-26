// ---------- التصدير المحلي (Canvas + MediaRecorder بجودة أعلى) ----------
const EXPORT_QUALITY_PRESETS = {
  original: { maxSide: 4096, fps: 30, videoBitsPerSecond: 18_000_000 },
  "1080p":  { maxSide: 1920, fps: 30, videoBitsPerSecond: 12_000_000 },
  "720p":   { maxSide: 1280, fps: 30, videoBitsPerSecond: 6_000_000 },
};

let activeExportQuality = "1080p"; // "original" | "1080p" | "720p"

function getCanvasSize(vw, vh, ratio, quality = activeExportQuality) {
  const preset = EXPORT_QUALITY_PRESETS[quality] || EXPORT_QUALITY_PRESETS["1080p"];
  const srcW = vw || 1920;
  const srcH = vh || 1080;

  let w = srcW;
  let h = srcH;

  if (ratio === "9/16") {
    h = Math.min(preset.maxSide, 1920);
    w = Math.round((h * 9) / 16);
  } else if (ratio === "1/1") {
    w = h = Math.min(preset.maxSide, 1440);
  } else if (ratio === "16/9") {
    w = Math.min(preset.maxSide, 1920);
    h = Math.round((w * 9) / 16);
  } else {
    const maxDim = Math.max(srcW, srcH);
    if (maxDim > preset.maxSide) {
      const scale = preset.maxSide / maxDim;
      w = Math.round(srcW * scale);
      h = Math.round(srcH * scale);
    }
  }

  w = Math.max(2, w % 2 === 0 ? w : w - 1);
  h = Math.max(2, h % 2 === 0 ? h : h - 1);
  return { w, h };
}

function getSupportedMimeType() {
  const candidates = [
    "video/mp4;codecs=avc1.640028,mp4a.40.2",
    "video/mp4;codecs=avc1.42E01E,mp4a.40.2",
    "video/mp4;codecs=h264,aac",
    "video/mp4",
    "video/webm;codecs=vp9,opus",
    "video/webm;codecs=vp8,opus",
    "video/webm",
  ];
  return candidates.find((t) => window.MediaRecorder?.isTypeSupported?.(t)) || "";
}

function createRecorder(stream, preferredMimeType, videoBitsPerSecond) {
  const richOpts = {
    ...(preferredMimeType ? { mimeType: preferredMimeType } : {}),
    videoBitsPerSecond,
    audioBitsPerSecond: 192_000,
  };

  try {
    const recorder = new MediaRecorder(stream, richOpts);
    return { recorder, mimeType: recorder.mimeType || preferredMimeType || "video/webm" };
  } catch {
    if (preferredMimeType) {
      try {
        const recorder = new MediaRecorder(stream, { mimeType: preferredMimeType });
        return { recorder, mimeType: recorder.mimeType || preferredMimeType };
      } catch {}
    }
    const recorder = new MediaRecorder(stream);
    return { recorder, mimeType: recorder.mimeType || "video/webm" };
  }
}

exportBtn?.addEventListener("click", async () => {
  if (isExporting || !localPreview?.src) return;
  ensureExtraControls();

  if (loadedFromExtractor) {
    if (exportStatus) {
      exportStatus.textContent =
        "هذا الرابط الخارجي لا يسمح بالتصدير المباشر (CORS). حمّل الفيديو أولاً ثم ارفعه عبر «اختيار ملف».";
    }
    return;
  }

  if (!("MediaRecorder" in window)) {
    if (exportStatus) exportStatus.textContent = "متصفحك لا يدعم التصدير المباشر عبر MediaRecorder.";
    return;
  }

  const vw = localPreview.videoWidth;
  const vh = localPreview.videoHeight;
  if (!vw || !vh) {
    if (exportStatus) exportStatus.textContent = "انتظر حتى يكتمل تحميل الفيديو ثم أعد المحاولة.";
    return;
  }

  const duration = Number(localPreview.duration || 0);
  const start = Math.max(0, parseFloat(trimStartInput?.value || "0") || 0);
  const rawEnd = parseFloat(trimEndInput?.value || "0") || duration;
  const end = duration ? Math.min(duration, Math.max(start + 0.2, rawEnd)) : Math.max(start + 0.2, rawEnd);
  const span = Math.max(0.2, end - start);

  const preset = EXPORT_QUALITY_PRESETS[activeExportQuality] || EXPORT_QUALITY_PRESETS["1080p"];
  const { w, h } = getCanvasSize(vw, vh, activeRatio, activeExportQuality);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  if (!ctx || typeof canvas.captureStream !== "function") {
    if (exportStatus) exportStatus.textContent = "متصفحك لا يدعم التقاط إطارات Canvas للتصدير.";
    return;
  }

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  const canvasStream = canvas.captureStream(preset.fps);

  let audioTracks = [];
  let capturedStream = null;
  let audioWarning = "";
  if (!localPreview.muted && typeof localPreview.captureStream === "function") {
    try {
      capturedStream = localPreview.captureStream();
      audioTracks = capturedStream.getAudioTracks();
      if (audioTracks.length === 0) {
        audioWarning = " (تنبيه: خرج الملف بدون صوت بسبب قيود captureStream في المتصفح)";
      }
    } catch {
      audioTracks = [];
      audioWarning = " (تنبيه: تعذر التقاط مسار الصوت في المتصفح)";
    }
  }

  const combinedStream = new MediaStream([
    ...canvasStream.getVideoTracks(),
    ...audioTracks,
  ]);

  let recorder;
  let usedMimeType = "";
  try {
    const created = createRecorder(combinedStream, getSupportedMimeType(), preset.videoBitsPerSecond);
    recorder = created.recorder;
    usedMimeType = created.mimeType;
  } catch {
    if (exportStatus) {
      exportStatus.textContent =
        "تعذر تصدير هذا الرابط مباشرة بسبب قيود CORS. نزّل الفيديو ثم ارفعه في الاستوديو المحلي.";
    }
    return;
  }

  const chunks = [];
  let finalized = false;
  let cancelledByUser = false;
  let rafId = null;

  function stopTracks() {
    canvasStream.getTracks().forEach((t) => t.stop());
    capturedStream?.getTracks().forEach((t) => t.stop());
  }

  async function finishExport(errorMsg = "") {
    if (finalized) return;
    finalized = true;
    if (rafId) cancelAnimationFrame(rafId);
    stopTracks();

    isExporting = false;
    cancelCurrentExport = null;
    if (exportBtn) exportBtn.disabled = false;
    cancelExportBtn?.classList.add("hidden");

    if (cancelledByUser) {
      setExportProgress(null, "تم إلغاء التصدير المحلي ولم يتم تنزيل الملف.");
      return;
    }

    const blob = new Blob(chunks, { type: usedMimeType || "video/webm" });
    if (errorMsg || blob.size === 0) {
      setExportProgress(
        null,
        errorMsg ||
          "خرج الملف فارغاً (0 بايت)؛ غالباً بسبب قيود CORS على الرابط الخارجي. نزّل الفيديو ثم ارفعه في الاستوديو المحلي."
      );
      return;
    }

    const ext = usedMimeType.includes("mp4") ? "mp4" : "webm";
    const filename = `a-studio-edited-${activeExportQuality}.${ext}`;
    await addToExportsVault(blob, filename, `تصدير محلي (${activeExportQuality})`);
    const destText = currentUser ? "السحابة ومقاطعي المحفوظة" : "خانة «مقاطعي المحفوظة»";
    setExportProgress(100, `تم التصدير بجودة ${activeExportQuality} وإضافته إلى ${destText}.${audioWarning}`);
  }

  cancelCurrentExport = () => {
    if (!isExporting || finalized) return;
    cancelledByUser = true;
    localPreview.pause();
    if (recorder.state !== "inactive") {
      try {
        recorder.stop();
      } catch {
        finishExport("تم إلغاء التصدير المحلي.");
      }
    } else {
      finishExport("تم إلغاء التصدير المحلي.");
    }
  };

  recorder.ondataavailable = (ev) => {
    if (ev.data && ev.data.size > 0) chunks.push(ev.data);
  };
  recorder.onerror = () => finishExport("حدث خطأ أثناء التسجيل المحلي؛ جرّب رفع ملف فيديو من جهازك مباشرة.");
  recorder.onstop = () => finishExport();

  isExporting = true;
  isComparing = false;
  trimActive = false;
  applyVisuals();

  if (exportBtn) exportBtn.disabled = true;
  cancelExportBtn?.classList.remove("hidden");

  const longNote = span > 60 ? " (مقطع طويل — يمكنك الإلغاء بأي وقت)" : "";
  setExportProgress(0, `جارٍ التصدير المحلي (0%) — متبقي ~${span.toFixed(1)} ث${longNote}`);

  function drawFrame() {
    ctx.save();
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, w, h);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.filter = FILTERS[activeFilter] || "none";
    ctx.translate(w / 2, h / 2);
    ctx.rotate((rotation * Math.PI) / 180);
    ctx.scale(flipped ? -1 : 1, 1);

    const rot90 = rotation % 180 !== 0;
    const targetW = rot90 ? h : w;
    const targetH = rot90 ? w : h;
    const scale =
      activeRatio === "original"
        ? Math.min(targetW / vw, targetH / vh)
        : Math.max(targetW / vw, targetH / vh);
    const dw = vw * scale;
    const dh = vh * scale;

    const maxShiftX = Math.max(0, (dw - targetW) / 2);
    const shiftX = (panX / 100) * maxShiftX;

    ctx.drawImage(localPreview, -dw / 2 - shiftX, -dh / 2, dw, dh);
    ctx.restore();
  }

  function loop() {
    if (!isExporting || finalized) return;
    try {
      drawFrame();
    } catch {
      localPreview.pause();
      if (recorder.state !== "inactive") recorder.stop();
      finishExport("تعذر قراءة إطارات الفيديو للـ Canvas بسبب قيود CORS. نزّل الفيديو ثم ارفعه محلياً.");
      return;
    }

    const elapsed = Math.max(0, Math.min(span, localPreview.currentTime - start));
    const pct = (elapsed / span) * 100;
    const rem = Math.max(0, end - localPreview.currentTime);
    setExportProgress(pct, `جارٍ التصدير المحلي (${pct.toFixed(0)}%) — متبقي ~${rem.toFixed(1)} ث`);

    if (localPreview.currentTime >= end || localPreview.ended) {
      localPreview.pause();
      if (recorder.state !== "inactive") recorder.stop();
      return;
    }
    rafId = requestAnimationFrame(loop);
  }

  try {
    if (Math.abs(localPreview.currentTime - start) > 0.05) {
      localPreview.currentTime = start;
      await new Promise((resolve) => {
        const onSeeked = () => {
          clearTimeout(timer);
          resolve();
        };
        const timer = setTimeout(resolve, 1500);
        localPreview.addEventListener("seeked", onSeeked, { once: true });
      });
    }
    localPreview.playbackRate = speeds[speedIndex];
    recorder.start(250);
    await localPreview.play();
    loop();
  } catch {
    if (recorder.state !== "inactive") recorder.stop();
    finishExport("تعذر التصدير المباشر من رابط خارجي. نزّل الفيديو أولاً ثم ارفعه في الاستوديو المحلي.");
  }
});
