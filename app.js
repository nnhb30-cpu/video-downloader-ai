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

function applyVisuals() {
  if (!localPreview) return;
  if (isComparing) {
    localPreview.style.transform = "none";
    localPreview.style.filter = "none";
    if (previewShell) previewShell.style.aspectRatio = "auto";
    return;
  }
  const scaleX = flipped ? -1 : 1;
  localPreview.style.transform = `rotate(${rotation}deg) scaleX(${scaleX})`;
  localPreview.style.filter = FILTERS[activeFilter] || "none";
  if (previewShell) {
    previewShell.style.aspectRatio =
      activeRatio === "original" ? "auto" : activeRatio;
  }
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

  document.querySelectorAll("#ratio-chips .chip").forEach((c) => {
    c.classList.toggle("active", c.dataset.ratio === "original");
  });
  document.querySelectorAll("#filter-chips .chip").forEach((c) => {
    c.classList.toggle("active", c.dataset.filter === "none");
  });

  applyVisuals();
}

function loadIntoStudio(src, isObjectUrl = false, fromExtractor = false) {
  if (!localPreview) return;
  if (activeObjectUrl) {
    URL.revokeObjectURL(activeObjectUrl);
    activeObjectUrl = null;
  }
  if (isObjectUrl) activeObjectUrl = src;

  sourceBadge?.classList.toggle("hidden", !fromExtractor);
  localPreview.src = src;
  localPreview.load();
  resetEdits();
  studioWorkspace?.classList.remove("hidden");
}

localPreview?.addEventListener("loadedmetadata", () => {
  if (trimStartInput) trimStartInput.value = "0";
  if (trimEndInput) {
    trimEndInput.value = Number(localPreview.duration || 0).toFixed(1);
    trimEndInput.max = Number(localPreview.duration || 0).toFixed(1);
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

  document.querySelectorAll("#filter-chips .chip").forEach((c) => {
    c.classList.remove("active");
  });
  document.querySelectorAll("#ratio-chips .chip").forEach((c) => {
    c.classList.toggle("active", c.dataset.ratio === "9/16");
  });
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
    document
      .querySelectorAll("#ratio-chips .chip")
      .forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    activeRatio = chip.dataset.ratio || "original";
    applyVisuals();
  });
});

document.querySelectorAll("#filter-chips .chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document
      .querySelectorAll("#filter-chips .chip")
      .forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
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
  compareBtn.textContent = isComparing ? "العودة بعد التعديل" : "مقارنة قبل التعديل";
  applyVisuals();
});

resetBtn?.addEventListener("click", resetEdits);

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}
