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

// استخراج الرابط حتى لو نُسخ مع نص إضافي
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

// إنشاء زر "تحرير في الاستوديو" تلقائياً بجانب زر التحميل إذا لم يكن في HTML
let sendToStudioBtn = document.getElementById("send-to-studio-btn");
if (!sendToStudioBtn && downloadLink?.parentElement) {
  sendToStudioBtn = document.createElement("button");
  sendToStudioBtn.id = "send-to-studio-btn";
  sendToStudioBtn.type = "button";
  sendToStudioBtn.className = downloadLink.className || "mini-btn";
  sendToStudioBtn.textContent = "فتح في الاستوديو المحلي";
  sendToStudioBtn.style.marginInlineStart = "8px";
  downloadLink.parentElement.appendChild(sendToStudioBtn);
}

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

// نقل الفيديو المستخرج مباشرة للاستوديو المحلي
sendToStudioBtn?.addEventListener("click", () => {
  if (!currentExtractedUrl) return;
  loadIntoStudio(currentExtractedUrl);
  switchTab("studio");
});

// ---------- الاستوديو المحلي ----------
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
let activeObjectUrl = null;

function applyTransform() {
  if (!localPreview) return;
  const scaleX = flipped ? -1 : 1;
  localPreview.style.transform = `rotate(${rotation}deg) scaleX(${scaleX})`;
}

function loadIntoStudio(src, isObjectUrl = false) {
  if (!localPreview) return;
  if (activeObjectUrl) {
    URL.revokeObjectURL(activeObjectUrl);
    activeObjectUrl = null;
  }
  if (isObjectUrl) activeObjectUrl = src;

  localPreview.src = src;
  localPreview.load();
  rotation = 0;
  flipped = false;
  speedIndex = 1;
  localPreview.playbackRate = 1;
  localPreview.muted = false;
  if (speedBtn) speedBtn.textContent = "السرعة: 1x";
  if (muteBtn) muteBtn.textContent = "كتم الصوت";
  applyTransform();
  studioWorkspace?.classList.remove("hidden");
}

localFileInput?.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  loadIntoStudio(URL.createObjectURL(file), true);
  e.target.value = "";
});

rotateBtn?.addEventListener("click", () => {
  rotation = (rotation + 90) % 360;
  applyTransform();
});

flipBtn?.addEventListener("click", () => {
  flipped = !flipped;
  applyTransform();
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

// تسجيل Service Worker
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}
