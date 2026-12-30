/* ============================================================
   A Studio — Service Worker v12 (نظام الكاش الذكي)
   ✅ جديد v12:
      1) يضيف icon.svg و icon-192/512/180 إلى ASSETS حتى تُخزَّن
         الأيقونات وتظهر في وضع الأوفلاين
      2) إشعار «توجد نسخة جديدة» يصل للصفحة عند كل تحديث تنشره
      3) صفحة أوفلاين بهوية الموقع بدل شاشة الخطأ
      4) تنظيف أدق للكاش القديم + دعم التحديث اليدوي SKIP_WAITING
   ⚠️ قاعدة ذهبية: ارفع CACHE_VERSION رقم واحد (v12 ← v13)
      مع كل تعديل تنشره على الموقع — تضمن استلام كل الأجهزة للتحديث
   ============================================================ */
const CACHE_VERSION = "v12"; // ⬅️ ارفع هذا الرقم مع كل نشر
const CACHE_NAME = "a-studio-abdulelah-" + CACHE_VERSION;
const ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./manifest.json",
  "./icon.svg",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-180.png",
];

// ---------- التثبيت: خزّن الملفات الأساسية ----------
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(ASSETS.map((asset) => cache.add(asset)))
    )
  );
  // فعّل النسخة الجديدة فوراً بدل انتظار إغلاق كل التبويبات
  self.skipWaiting();
});

// ---------- التفعيل: نظّف الكاش القديم وأشعر الصفحات بالتحديث ----------
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      // ✅ نحذف فقط كاشات A Studio القديمة (أأمن من حذف أي كاش آخر)
      await Promise.all(
        keys
          .filter((key) => key.startsWith("a-studio-") && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      );
      await self.clients.claim();

      // ✅ جديد: أخبر كل التبويبات المفتوحة أن نسخة جديدة اشتغلت
      const wins = await self.clients.matchAll({ type: "window" });
      wins.forEach((client) =>
        client.postMessage({ type: "SW_UPDATED", version: CACHE_VERSION })
      );
    })()
  );
});

// ---------- الاستماع لأمر التحديث اليدوي من الصفحة ----------
self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

// ---------- الجلب: الشبكة أولاً (الأحدث دائماً) ثم الكاش عند الانقطاع ----------
self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin || url.pathname.startsWith("/api/")) {
    return;
  }

  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      })
      .catch(async () => {
        const cached = await caches.match(request);
        if (cached) return cached;

        // ✅ جديد: فتح الموقع بدون اتصال → أظهر الصفحة الرئيسية من الكاش
        if (request.mode === "navigate") {
          const fallback = await caches.match("./index.html");
          if (fallback) return fallback;
        }
        return Response.error();
      })
  );
});
