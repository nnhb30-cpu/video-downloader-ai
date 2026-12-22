const tabDownloader = document.getElementById("tab-downloader");
const tabStudio = document.getElementById("tab-studio");
const panelDownloader = document.getElementById("panel-downloader");
const panelStudio = document.getElementById("panel-studio");

tabDownloader.addEventListener("click", () => {
  tabDownloader.classList.add("active");
  tabStudio.classList.remove("active");
  panelDownloader.classList.remove("hidden");
  panelStudio.classList.add("hidden");
});

tabStudio.addEventListener("click", () => {
  tabStudio.classList.add("active");
  tabDownloader.classList.remove("active");
  panelStudio.classList.remove("hidden");
  panelDownloader.classList.add("hidden");
});

// جلب الفيديو من الرابط
const form = document.getElementById("download-form");
const urlInput = document.getElementById("video-url");
const statusEl = document.getElementById("status");
const resultEl = document.getElementById("result");
const titleEl = document.getElementById("video-title");
const previewEl = document.getElementById("video-preview");
const downloadLink = document.getElementById("download-link");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const url = urlInput.value.trim();
  if (!url) return;

  statusEl.textContent = "جارٍ جلب الفيديو...";
  resultEl.classList.add("hidden");

  try {
    const res = await fetch("/api/extract", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url })
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      statusEl.textContent = data.error || "تعذر جلب الفيديو من الخادم.";
      return;
    }

    statusEl.textContent = "";
    titleEl.textContent = data.title || "معاينة الفيديو";
    previewEl.src = data.previewUrl || data.downloadUrl || "";
    downloadLink.href = data.downloadUrl || data.previewUrl || "#";
    resultEl.classList.remove("hidden");
  } catch {
    statusEl.textContent = "حدث خطأ في الاتصال بالخادم.";
  }
});

// الاستوديو المحلي
const localFileInput = document.getElementById("local-file");
const studioWorkspace = document.getElementById("studio-workspace");
const localPreview = document.getElementById("local-preview");
const rotateBtn = document.getElementById("rotate-btn");
const flipBtn = document.getElementById("flip-btn");
const muteBtn = document.getElementById("mute-btn");
const speedBtn = document.getElementById("speed-btn");

let rotation = 0;
let flipped = false;
const speeds = [0.5, 1, 1.5, 2];
let speedIndex = 1;

function applyTransform() {
  const scaleX = flipped ? -1 : 1;
  localPreview.style.transform = `rotate(${rotation}deg) scaleX(${scaleX})`;
}

localFileInput.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  localPreview.src = URL.createObjectURL(file);
  rotation = 0;
  flipped = false;
  speedIndex = 1;
  localPreview.playbackRate = 1;
  speedBtn.textContent = "السرعة: 1x";
  applyTransform();
  studioWorkspace.classList.remove("hidden");
});

rotateBtn.addEventListener("click", () => {
  rotation = (rotation + 90) % 360;
  applyTransform();
});

flipBtn.addEventListener("click", () => {
  flipped = !flipped;
  applyTransform();
});

muteBtn.addEventListener("click", () => {
  localPreview.muted = !localPreview.muted;
  muteBtn.textContent = localPreview.muted ? "تفعيل الصوت" : "كتم الصوت";
});

speedBtn.addEventListener("click", () => {
  speedIndex = (speedIndex + 1) % speeds.length;
  const s = speeds[speedIndex];
  localPreview.playbackRate = s;
  speedBtn.textContent = `السرعة: ${s}x`;
});

// تسجيل Service Worker
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}
