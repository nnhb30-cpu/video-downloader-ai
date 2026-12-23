const tabDownloader = document.getElementById("tab-downloader");
const tabStudio = document.getElementById("tab-studio");
const panelDownloader = document.getElementById("panel-downloader");
const panelStudio = document.getElementById("panel-studio");

function switchTab(target) {
  const isDownloader = target === "downloader";
  tabDownloader?.classList.toggle("active", isDownloader);
  tabStudio?.classList.toggle("active", !isDownloader);
  panelDownloader?.classList.toggle("hidden", !isDownloader);
  panelStudio?.classList.toggle("hidden", isDownloader);
}

tabDownloader?.addEventListener("click", () => switchTab("downloader"));
tabStudio?.addEventListener("click", () => switchTab("studio"));

function readLink(text) {
  const found = /https?:\/\/[^\s<>"'،؛]+/i.exec(text)?.[0];
  if (!found) return text.trim();
  try {
    return new URL(found).href.replace(/[.,!)\]»]+$/, "");
  } catch {
    return text.trim();
  }
}

// ---------- جلب الفيديو من الرابط ----------
const form = document.getElementById("download-form");
const urlInput = document.getElementById("video-url");
const statusEl = document.getElementById("status");
const resultEl = document.getElementById("result");
const titleEl = document.getElementById("video-title");
const previewEl = document.getElementById("video-preview");
const downloadLink = document.getElementById("download-link");
const sendToStudioBtn = document.getElementById("send-to-studio-btn");

let currentExtractedUrl = "";

form?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const url = readLink(urlInput.value);
  if (!url) return;
  urlInput.value = url;

  statusEl.textContent = "جارٍ جلب الفيديو...";
  resultEl.classList.add("hidden");
  previewEl.removeAttribute("src");
  previewEl.load();

  try {
    const res = await fetch("/api/extract", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      statusEl.textContent = data.error || "تعذر جلب الفيديو من الخادم.";
      return;
    }

    const videoUrl = data.url || data.previewUrl || data.downloadUrl || "";
    if (!videoUrl) {
      statusEl.textContent = "لم يتم العثور على رابط تشغيل صالح.";
      return;
    }

    currentExtractedUrl = videoUrl;
    statusEl.textContent = "";
    titleEl.textContent = data.title || "معاينة الفيديو";
    previewEl.src = videoUrl;
    previewEl.load();
    downloadLink.href = videoUrl;
    downloadLink.setAttribute("download", data.filename || "video.mp4");
    resultEl.classList.remove("hidden");
  } catch {
    statusEl.textContent = "حدث خطأ في الاتصال بالخادم.";
  }
});

sendToStudioBtn?.addEventListener("click", () => {
  if (!currentExtractedUrl) return;
  loadIntoStudio(currentExtractedUrl, false, true);
  switchTab("studio");
});

// ---------- الاستوديو المحلي ----------
const localFileInput = document.getElementById("local-file");
const sourceBadge = document.getElementById("source-badge");
const studioWorkspace = document.getElementById("studio-workspace");
const previewShell = document.getElementById("preview-shell");
const localPreview = document.getElementById("local-preview");

const autoEnhanceBtn = document.getElementById("auto-enhance-btn");
const rotateBtn = document.getElementById("rotate-btn");
const flipBtn = document.getElementById("flip-btn");
const muteBtn = document.getElementById("mute-btn");
const speedBtn = document.getElementById("speed-btn");
const trimStartInput = document.getElementById("trim-start");
const trimEndInput = document.getElementById("trim-end");
const previewTrimBtn = document.getElementById("preview-trim-btn");
const compareBtn = document.getElementById("compare-btn");
const exportBtn = document.getElementById("export-btn");
const exportStatus = document.getElementById("export-status");
const resetBtn = document.getElementById("reset-btn");

const FILTERS = {
  none: "none",
  auto: "contrast(1.12) saturate(1.18) brightness(1.04)",
  warm: "sepia(0.28) saturate(1.25) brightness(1.04)",
  cool: "hue-rotate(185deg) saturate(0.95) brightness(1.02)",
  cinema: "contrast(1.18) saturate(0.88) brightness(0.96)",
  vivid: "contrast(1.1) saturate(1.45) brightness(1.05)",
};

let rotation = 0;
let flipped = false;
const speeds = [0.5, 1, 1.5, 2];
let speedIndex = 1;
let activeFilter = "none";
let activeRatio = "original";
let isComparing = false;
let trimActive = false;
let activeObjectUrl = null;
let isExporting = false;
let loadedFromExtractor = false;

function syncChipStates() {
  const showRatio = isComparing ? "original" : activeRatio;
  const showFilter = isComparing ? "none" : activeFilter;

  document.querySelectorAll("#ratio-chips .chip").forEach((c) => {
    c.classList.toggle("active", c.dataset.ratio === showRatio);
  });
  document.querySelectorAll("#filter-chips .chip").forEach((c) => {
    c.classList.toggle("active", c.dataset.filter === showFilter);
  });

  if (autoEnhanceBtn) {
    const autoOn = !isComparing && activeFilter === "auto" && activeRatio === "9/16";
    autoEnhanceBtn.classList.toggle("is-active", autoOn);
    autoEnhanceBtn.textContent = autoOn
      ? "تم تفعيل التحسين التلقائي (9:16)"
      : "✨ تحسين تلقائي للجودة (ألوان + حدة + تباين)";
  }
}

function applyVisuals() {
  if (!localPreview) return;
  if (isComparing) {
    localPreview.style.transform = "none";
    localPreview.style.filter = "none";
    localPreview.style.objectFit = "contain";
    if (previewShell) previewShell.style.aspectRatio = "auto";
    syncChipStates();
    return;
  }
  const scaleX = flipped ? -1 : 1;
  localPreview.style.transform = `rotate(${rotation}deg) scaleX(${scaleX})`;
  localPreview.style.filter = FILTERS[activeFilter] || "none";
  localPreview.style.objectFit = activeRatio === "original" ? "contain" : "cover";
  if (previewShell) {
    previewShell.style.aspectRatio =
      activeRatio === "original" ? "auto" : activeRatio;
  }
  syncChipStates();
}

function resetEdits() {
  rotation = 0;
  flipped = false;
  speedIndex = 1;
  activeFilter = "none";
  activeRatio = "original";
  isComparing = false;
  trimActive = false;

  if (localPreview) {
    localPreview.playbackRate = 1;
    localPreview.muted = false;
  }
  if (speedBtn) speedBtn.textContent = "السرعة: 1x";
  if (muteBtn) muteBtn.textContent = "كتم الصوت";
  if (compareBtn) compareBtn.textContent = "مقارنة قبل التعديل";
  if (exportStatus) exportStatus.textContent = "";

  applyVisuals();
}

function loadIntoStudio(src, isObjectUrl = false, fromExtractor = false) {
  if (!localPreview) return;
  if (activeObjectUrl) {
    URL.revokeObjectURL(activeObjectUrl);
    activeObjectUrl = null;
  }
  if (isObjectUrl) activeObjectUrl = src;

  loadedFromExtractor = Boolean(fromExtractor && !isObjectUrl);
  sourceBadge?.classList.toggle("hidden", !loadedFromExtractor);

  localPreview.pause();
  localPreview.removeAttribute("src");
  localPreview.removeAttribute("crossOrigin");

  localPreview.src = src;
  localPreview.load();
  resetEdits();
  studioWorkspace?.classList.remove("hidden");
}

localPreview?.addEventListener("loadedmetadata", () => {
  const dur = Number(localPreview.duration || 0);
  if (trimStartInput) trimStartInput.value = "0";
  if (trimEndInput) {
    trimEndInput.value = dur ? dur.toFixed(1) : "0";
    trimEndInput.max = dur ? dur.toFixed(1) : "0";
  }
});

localPreview?.addEventListener("timeupdate", () => {
  if (!trimActive) return;
  const start = parseFloat(trimStartInput?.value || "0") || 0;
  const end = parseFloat(trimEndInput?.value || "0") || localPreview.duration;
  if (end > start && localPreview.currentTime >= end) {
    localPreview.pause();
    localPreview.currentTime = start;
    trimActive = false;
  }
});

localFileInput?.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  loadIntoStudio(URL.createObjectURL(file), true, false);
  e.target.value = "";
});

autoEnhanceBtn?.addEventListener("click", () => {
  isComparing = false;
  activeFilter = "auto";
  activeRatio = "9/16";
  if (compareBtn) compareBtn.textContent = "مقارنة قبل التعديل";
  applyVisuals();
});

rotateBtn?.addEventListener("click", () => {
  rotation = (rotation + 90) % 360;
  applyVisuals();
});

flipBtn?.addEventListener("click", () => {
  flipped = !flipped;
  applyVisuals();
});

muteBtn?.addEventListener("click", () => {
  if (!localPreview) return;
  localPreview.muted = !localPreview.muted;
  muteBtn.textContent = localPreview.muted ? "تفعيل الصوت" : "كتم الصوت";
});

speedBtn?.addEventListener("click", () => {
  if (!localPreview) return;
  speedIndex = (speedIndex + 1) % speeds.length;
  const s = speeds[speedIndex];
  localPreview.playbackRate = s;
  speedBtn.textContent = `السرعة: ${s}x`;
});

document.querySelectorAll("#ratio-chips .chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    isComparing = false;
    if (compareBtn) compareBtn.textContent = "مقارنة قبل التعديل";
    activeRatio = chip.dataset.ratio || "original";
    applyVisuals();
  });
});

document.querySelectorAll("#filter-chips .chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    isComparing = false;
    if (compareBtn) compareBtn.textContent = "مقارنة قبل التعديل";
    activeFilter = chip.dataset.filter || "none";
    applyVisuals();
  });
});

previewTrimBtn?.addEventListener("click", () => {
  if (!localPreview) return;
  const start = Math.max(0, parseFloat(trimStartInput?.value || "0") || 0);
  trimActive = true;
  localPreview.currentTime = start;
  localPreview.play().catch(() => {});
});

compareBtn?.addEventListener("click", () => {
  isComparing = !isComparing;
  compareBtn.textContent = isComparing
    ? "العودة بعد التعديل"
    : "مقارنة قبل التعديل";
  applyVisuals();
});

resetBtn?.addEventListener("click", resetEdits);

// ---------- التصدير المحلي (Canvas + MediaRecorder) ----------
function getCanvasSize(vw, vh, ratio) {
  if (ratio === "9/16") return { w: 720, h: 1280 };
  if (ratio === "1/1") return { w: 720, h: 720 };
  if (ratio === "16/9") return { w: 1280, h: 720 };
  return { w: vw || 720, h: vh || 1280 };
}

function getSupportedMimeType() {
  const candidates = [
    "video/webm;codecs=vp9,opus",
    "video/webm;codecs=vp8,opus",
    "video/webm",
    "video/mp4",
  ];
  return candidates.find((t) => window.MediaRecorder?.isTypeSupported?.(t)) || "";
}

function createRecorder(stream, preferredMimeType) {
  if (preferredMimeType) {
    try {
      return {
        recorder: new MediaRecorder(stream, { mimeType: preferredMimeType }),
        mimeType: preferredMimeType,
      };
    } catch {
      // fallback below
    }
  }
  const recorder = new MediaRecorder(stream);
  return { recorder, mimeType: recorder.mimeType || "video/webm" };
}

exportBtn?.addEventListener("click", async () => {
  if (isExporting || !localPreview?.src) return;

  if (loadedFromExtractor) {
    if (exportStatus) {
      exportStatus.textContent =
        "هذا الرابط الخارجي لا يسمح بالتصدير المباشر (CORS). حمّل الفيديو أولاً ثم ارفعه عبر «اختيار ملف».";
    }
    return;
  }

  if (!("MediaRecorder" in window)) {
    if (exportStatus) {
      exportStatus.textContent = "متصفحك لا يدعم التصدير المباشر عبر MediaRecorder.";
    }
    return;
  }

  const vw = localPreview.videoWidth;
  const vh = localPreview.videoHeight;
  if (!vw || !vh) {
    if (exportStatus) {
      exportStatus.textContent = "انتظر حتى يكتمل تحميل الفيديو ثم أعد المحاولة.";
    }
    return;
  }

  const duration = Number(localPreview.duration || 0);
  const start = Math.max(0, parseFloat(trimStartInput?.value || "0") || 0);
  const rawEnd = parseFloat(trimEndInput?.value || "0") || duration;
  const end = duration
    ? Math.min(duration, Math.max(start + 0.2, rawEnd))
    : Math.max(start + 0.2, rawEnd);

  const { w, h } = getCanvasSize(vw, vh, activeRatio);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  if (typeof canvas.captureStream !== "function") {
    if (exportStatus) {
      exportStatus.textContent = "متصفحك لا يدعم التقاط إطارات Canvas للتصدير.";
    }
    return;
  }

  const canvasStream = canvas.captureStream(30);

  let audioTracks = [];
  if (!localPreview.muted && typeof localPreview.captureStream === "function") {
    try {
      const videoStream = localPreview.captureStream();
      audioTracks = videoStream.getAudioTracks();
    } catch {
      audioTracks = [];
    }
  }

  const combinedStream = new MediaStream([
    ...canvasStream.getVideoTracks(),
    ...audioTracks,
  ]);

  let recorder;
  let usedMimeType = "";
  try {
    const created = createRecorder(combinedStream, getSupportedMimeType());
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
  let rafId = null;

  function finishExport(errorMsg = "") {
    if (finalized) return;
    finalized = true;
    if (rafId) cancelAnimationFrame(rafId);

    isExporting = false;
    if (exportBtn) exportBtn.disabled = false;

    const blob = new Blob(chunks, { type: usedMimeType || "video/webm" });
    if (errorMsg || blob.size === 0) {
      if (exportStatus) {
        exportStatus.textContent =
          errorMsg ||
          "خرج الملف فارغاً (0 بايت)؛ غالباً بسبب قيود CORS على الرابط الخارجي. نزّل الفيديو ثم ارفعه في الاستوديو المحلي.";
      }
      return;
    }

    const ext = usedMimeType.includes("mp4") ? "mp4" : "webm";
    const downloadUrl = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = downloadUrl;
    a.download = `abdulelah-studio-edited.${ext}`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(downloadUrl), 5000);

    if (exportStatus) {
      exportStatus.textContent = "تم التصدير والتحميل محلياً بنجاح.";
    }
  }

  recorder.ondataavailable = (ev) => {
    if (ev.data && ev.data.size > 0) chunks.push(ev.data);
  };

  recorder.onerror = () => {
    finishExport(
      "حدث خطأ أثناء التسجيل المحلي؛ جرّب رفع ملف فيديو من جهازك مباشرة."
    );
  };

  recorder.onstop = () => {
    finishExport();
  };

  isExporting = true;
  isComparing = false;
  trimActive = false;
  applyVisuals();

  if (exportBtn) exportBtn.disabled = true;
  if (exportStatus) {
    exportStatus.textContent = "جارٍ التصدير المحلي... يرجى الانتظار وعدم إغلاق الصفحة.";
  }

  function drawFrame() {
    ctx.save();
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, w, h);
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

    ctx.drawImage(localPreview, -dw / 2, -dh / 2, dw, dh);
    ctx.restore();
  }

  function loop() {
    if (!isExporting || finalized) return;
    try {
      drawFrame();
    } catch {
      localPreview.pause();
      if (recorder.state !== "inactive") recorder.stop();
      finishExport(
        "تعذر قراءة إطارات الفيديو للـ Canvas بسبب قيود CORS. نزّل الفيديو ثم ارفعه محلياً."
      );
      return;
    }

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
    finishExport(
      "تعذر التصدير المباشر من رابط خارجي. نزّل الفيديو أولاً ثم ارفعه في الاستوديو المحلي."
    );
  }
});

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}
