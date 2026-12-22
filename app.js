const API_ENDPOINT = "/api/extract"; // غيّرها إلى رابط الـ API الخاص بك عند الحاجة

const form = document.getElementById("download-form");
const input = document.getElementById("video-url");
const submitBtn = document.getElementById("submit-btn");
const statusEl = document.getElementById("status");
const statusText = document.getElementById("status-text");
const resultEl = document.getElementById("result");
const previewEl = document.getElementById("preview");
const titleEl = document.getElementById("video-title");
const downloadLink = document.getElementById("download-link");
const errorEl = document.getElementById("error-msg");

function setLoading(isLoading, text = "جاري المعالجة...") {
  submitBtn.disabled = isLoading;
  statusEl.classList.toggle("hidden", !isLoading);
  statusText.textContent = text;
}

function showError(message) {
  errorEl.textContent = message;
  errorEl.classList.remove("hidden");
  resultEl.classList.add("hidden");
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  errorEl.classList.add("hidden");
  const url = input.value.trim();
  if (!url) return;

  setLoading(true, "جاري جلب بيانات الفيديو...");

  try {
    const res = await fetch(API_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url })
    });

    if (!res.ok) throw new Error("تعذر جلب الفيديو من الخادم.");
    const data = await res.json();

    if (!data.downloadUrl) throw new Error("لم يتم العثور على رابط تحميل مباشر.");

    previewEl.src = data.previewUrl || data.downloadUrl;
    titleEl.textContent = data.title || "معاينة الفيديو";
    downloadLink.href = data.downloadUrl;
    resultEl.classList.remove("hidden");
  } catch (err) {
    showError(err.message || "حدث خطأ غير متوقع.");
  } finally {
    setLoading(false);
  }
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
