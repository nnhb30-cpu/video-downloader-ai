// واجهة استخراج رابط فيديو مباشر عبر RapidAPI.
//
// ملاحظات أمنية:
// - لا تُقبل إلا روابط HTTPS لمنصات مذكورة في الواجهة (تيك توك، إنستغرام،
//   يوتيوب) أو روابط ملفات فيديو مباشرة، حتى لا تتحول الواجهة إلى خدمة
//   استخراج مفتوحة تستهلك حصة RapidAPI.
// - تحديد المعدل هنا داخل ذاكرة العملية فقط: على منصات serverless قد توجد
//   عدة نسخ، فهو تخفيف للإساءة لا حماية كاملة. الحماية الأقوى (مصادقة أو
//   Rate Limit على مستوى النشر/CDN) قرار نشر يبقى لصاحب المشروع.
// - مفتاح RapidAPI لا يُرسل إلا إلى مضيف *.p.rapidapi.com مطابق لـ
//   RAPIDAPI_HOST، حتى لا يسرّبه خطأ في EXTRACTOR_API_URL لخادم آخر.

const DEFAULT_API_URL =
  "https://download-all-in-one-pro.p.rapidapi.com/v1/social/autolink";
const DEFAULT_API_HOST = "download-all-in-one-pro.p.rapidapi.com";

const MAX_URL_LENGTH = 2048;
const UPSTREAM_TIMEOUT_MS = 15_000;
const MAX_UPSTREAM_BYTES = 1024 * 1024; // رد JSON من المزوّد، لا ملف فيديو
const RATE_LIMIT_MAX = 10; // طلبات لكل عنوان خلال النافذة
const RATE_LIMIT_WINDOW_MS = 60_000;

const PLATFORM_HOSTS = [
  "tiktok.com",
  "instagram.com",
  "youtube.com",
  "youtu.be",
];
const DIRECT_VIDEO_EXTENSIONS = [".mp4", ".webm", ".mov", ".m4v"];

// خريطة بسيطة داخل الذاكرة: مفتاح العنوان -> قائمة أزمنة الطلبات.
const rateLimitBuckets = new Map();

function clientKey(req) {
  const forwarded = req.headers?.["x-forwarded-for"];
  const firstForwarded = Array.isArray(forwarded)
    ? forwarded[0]
    : String(forwarded || "").split(",")[0];
  return (
    firstForwarded.trim() ||
    req.headers?.["x-real-ip"] ||
    req.socket?.remoteAddress ||
    "unknown"
  );
}

function isRateLimited(req, now = Date.now()) {
  const key = clientKey(req);
  const recent = (rateLimitBuckets.get(key) || []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );
  if (recent.length >= RATE_LIMIT_MAX) {
    rateLimitBuckets.set(key, recent);
    return true;
  }
  recent.push(now);
  rateLimitBuckets.set(key, recent);
  // تنظيف انتهازي حتى لا تنمو الخريطة بلا حد في عملية طويلة العمر.
  if (rateLimitBuckets.size > 5000) {
    for (const [k, times] of rateLimitBuckets) {
      if (!times.some((t) => now - t < RATE_LIMIT_WINDOW_MS)) {
        rateLimitBuckets.delete(k);
      }
    }
  }
  return false;
}

function isPrivateOrLocalHost(hostname) {
  const host = hostname.toLowerCase();
  if (host === "localhost" || host.endsWith(".local")) return true;
  // عناوين IPv4/IPv6 حرفية: لا حاجة لها في رابط منصة أو ملف مباشر.
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) return true;
  if (host.includes(":")) return true;
  return false;
}

// يرجع URL مُتحققًا منه أو null.
function validateTargetUrl(raw) {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > MAX_URL_LENGTH) return null;
  let parsed;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }
  if (parsed.protocol !== "https:") return null;
  if (parsed.username || parsed.password) return null;
  const host = parsed.hostname.toLowerCase();
  if (!host || isPrivateOrLocalHost(host)) return null;

  const isPlatform = PLATFORM_HOSTS.some(
    (base) => host === base || host.endsWith("." + base)
  );
  const isDirectVideo = DIRECT_VIDEO_EXTENSIONS.some((ext) =>
    parsed.pathname.toLowerCase().endsWith(ext)
  );
  if (!isPlatform && !isDirectVideo) return null;
  return parsed;
}

function cleanEnv(value) {
  return (value || "").trim().replace(/^["']|["']$/g, "");
}

// يبني نقطة نهاية المزوّد بعد التحقق أن المفتاح لن يذهب لغير RapidAPI.
function resolveEndpoint() {
  const apiHost = cleanEnv(process.env.RAPIDAPI_HOST) || DEFAULT_API_HOST;
  if (!/^[a-z0-9-]+\.p\.rapidapi\.com$/i.test(apiHost)) return null;
  const rawApiUrl = cleanEnv(process.env.EXTRACTOR_API_URL);
  let endpoint;
  try {
    endpoint = new URL(rawApiUrl || DEFAULT_API_URL);
  } catch {
    return null;
  }
  if (endpoint.protocol !== "https:") return null;
  if (endpoint.hostname.toLowerCase() !== apiHost.toLowerCase()) return null;
  return { endpoint, apiHost };
}

async function readBodyWithLimit(response, maxBytes) {
  if (!response.body?.getReader) {
    const text = await response.text();
    if (new TextEncoder().encode(text).length > maxBytes) {
      throw new Error("upstream response too large");
    }
    return text;
  }
  const reader = response.body.getReader();
  const chunks = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > maxBytes) {
      await reader.cancel().catch(() => {});
      throw new Error("upstream response too large");
    }
    chunks.push(value);
  }
  const merged = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(merged);
}

export default async function handler(req, res) {
  res.setHeader?.("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader?.("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  if (isRateLimited(req)) {
    return res
      .status(429)
      .json({ error: "طلبات كثيرة في وقت قصير؛ انتظر دقيقة ثم حاول مجدداً." });
  }

  const rawBody =
    typeof req.body === "string"
      ? (() => {
          try {
            return JSON.parse(req.body);
          } catch {
            return {};
          }
        })()
      : req.body || {};

  const target = validateTargetUrl(rawBody.url);
  if (!target) {
    return res.status(400).json({
      error:
        "أدخل رابط HTTPS صالحاً من تيك توك أو إنستغرام أو يوتيوب، أو رابط ملف فيديو مباشر.",
    });
  }
  const targetUrl = target.href;

  const apiKey = cleanEnv(process.env.RAPIDAPI_KEY);
  if (!apiKey) {
    console.error("extract: RAPIDAPI_KEY is not configured");
    return res.status(500).json({ error: "خدمة الاستخراج غير مضبوطة على الخادم." });
  }

  const resolved = resolveEndpoint();
  if (!resolved) {
    console.error("extract: extractor endpoint/host configuration is invalid");
    return res.status(500).json({ error: "خدمة الاستخراج غير مضبوطة على الخادم." });
  }
  const { endpoint, apiHost } = resolved;
  endpoint.searchParams.set("url", targetUrl);

  const isPageUrl = (u) => {
    try {
      const parsed = new URL(u);
      const host = parsed.hostname.replace(/^www\./, "").toLowerCase();
      if (u === targetUrl) return true;
      if (["tiktok.com", "vm.tiktok.com", "vt.tiktok.com"].includes(host)) {
        return !parsed.pathname.includes("/video/") || !u.includes("mime_type");
      }
      return false;
    } catch {
      return true;
    }
  };

  const pickVideoUrl = (data) => {
    const candidates = [];

    const pushList = (arr) => {
      if (!Array.isArray(arr)) return;
      for (const item of arr) {
        if (!item) continue;
        if (typeof item === "string") {
          candidates.push({ url: item, score: 1, label: "auto" });
          continue;
        }

        const u = item.url || item.download_url;
        if (typeof u !== "string") continue;

        const quality = String(
          item.quality || item.resolution || item.note || ""
        ).toLowerCase();
        const typeStr = String(item.type || item.mime || "").toLowerCase();
        const isVideo = typeStr.includes("video") || u.includes(".mp4");

        let score = isVideo ? 5 : 1;
        if (
          quality.includes("hd") ||
          quality.includes("1080") ||
          quality.includes("720")
        ) {
          score += 10;
        }
        if (quality.includes("no_watermark") || quality.includes("nowm")) {
          score += 6;
        }
        if (quality.includes("watermark") && !quality.includes("no")) {
          score -= 4;
        }

        candidates.push({
          url: u,
          score,
          label: item.quality || item.resolution || (isVideo ? "HD/MP4" : "auto"),
        });
      }
    };

    pushList(data?.medias);
    pushList(data?.data?.medias);
    pushList(data?.formats);
    pushList(data?.links);

    const keyWeights = {
      hdplay: 20,
      no_watermark_url: 16,
      play: 10,
      download_url: 9,
      video_url: 8,
      url: 4,
    };

    for (const [key, weight] of Object.entries(keyWeights)) {
      if (typeof data?.[key] === "string") {
        candidates.push({ url: data[key], score: weight, label: key });
      }
      if (typeof data?.data?.[key] === "string") {
        candidates.push({ url: data.data[key], score: weight, label: key });
      }
    }

    const valid = candidates
      .filter((c) => {
        if (typeof c.url !== "string" || c.url.length > 4096) return false;
        try {
          const parsed = new URL(c.url);
          // رابط الملف المباشر يجب أن يكون HTTPS؛ روابط http تُرفض.
          if (parsed.protocol !== "https:") return false;
          if (isPrivateOrLocalHost(parsed.hostname)) return false;
        } catch {
          return false;
        }
        return !isPageUrl(c.url);
      })
      .sort((a, b) => b.score - a.score);

    return valid[0] || null;
  };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);
  try {
    const upstream = await fetch(endpoint.toString(), {
      method: "GET",
      headers: {
        Accept: "application/json",
        "x-rapidapi-host": apiHost,
        "x-rapidapi-key": apiKey,
      },
      signal: controller.signal,
      redirect: "error",
    });

    const text = await readBodyWithLimit(upstream, MAX_UPSTREAM_BYTES);
    let data = null;
    try {
      data = JSON.parse(text);
    } catch {
      data = null;
    }

    if (!upstream.ok) {
      // لا نمرر رسالة المزوّد للعميل؛ قد تكشف تفاصيل حساب أو حصة.
      console.error("extract: upstream rejected request", upstream.status);
      if (upstream.status === 429) {
        return res
          .status(429)
          .json({ error: "خدمة الاستخراج مشغولة حالياً؛ حاول بعد قليل." });
      }
      return res
        .status(502)
        .json({ error: "تعذّر جلب الفيديو من هذا الرابط حالياً." });
    }

    const picked = pickVideoUrl(data);
    if (!picked?.url) {
      return res.status(502).json({
        error: "المزوّد لم يرجع رابط ملف فيديو مباشر لهذا الرابط.",
      });
    }

    const rawTitle = data?.title || data?.data?.title;
    const title =
      typeof rawTitle === "string" && rawTitle.trim()
        ? rawTitle.trim().slice(0, 200)
        : "معاينة الفيديو";
    const label =
      typeof picked.label === "string" ? picked.label.slice(0, 60) : "auto";

    return res.status(200).json({
      url: picked.url,
      quality: label,
      title,
      filename: "video.mp4",
    });
  } catch (err) {
    console.error(
      "extract error:",
      err?.name === "AbortError" ? "upstream timeout" : "upstream request failed"
    );
    return res.status(502).json({ error: "تعذّر الاتصال بمزوّد الاستخراج." });
  } finally {
    clearTimeout(timer);
  }
}
