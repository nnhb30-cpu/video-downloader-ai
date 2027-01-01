/* A Studio — Service Worker
   ارفع CACHE_VERSION مع كل نشر حتى تستلم الأجهزة النسخة الجديدة.
   لا نخزّن إلا ملفات الموقع الثابتة المعروفة: لا فيديوهات، لا ردود
   جزئية (206)، ولا واجهات API. */
const CACHE_VERSION = "v14";
const CACHE_NAME = "a-studio-abdulelah-" + CACHE_VERSION;
const ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./manifest.json",
  "./icon.svg",
];
const ASSET_PATHS = new Set(
  ASSETS.map((asset) => new URL(asset, self.location.href).pathname)
);
const MAX_CACHE_BYTES = 2 * 1024 * 1024;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key.startsWith("a-studio-") && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      );
      await self.clients.claim();
      const wins = await self.clients.matchAll({ type: "window" });
      wins.forEach((client) =>
        client.postMessage({ type: "SW_UPDATED", version: CACHE_VERSION })
      );
    })()
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  // طلبات النطاق الجزئي (تشغيل/تقديم الفيديو) تمر دون تدخل.
  if (request.headers.has("range")) return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.split("/").includes("api")) return;

  const isNavigation = request.mode === "navigate";
  const isKnownAsset = ASSET_PATHS.has(url.pathname);
  if (!isNavigation && !isKnownAsset) return;

  event.respondWith(
    fetch(request)
      .then((response) => {
        const length = Number(response.headers.get("content-length") || 0);
        if (
          response &&
          response.status === 200 &&
          isKnownAsset &&
          length <= MAX_CACHE_BYTES
        ) {
          const copy = response.clone();
          caches
            .open(CACHE_NAME)
            .then((cache) => cache.put(request, copy))
            .catch(() => {});
        }
        return response;
      })
      .catch(async () => {
        const cached = await caches.match(request);
        if (cached) return cached;
        if (isNavigation) {
          const fallback = await caches.match("./index.html");
          if (fallback) return fallback;
        }
        return Response.error();
      })
  );
});
