export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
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

  const targetUrl = typeof rawBody.url === "string" ? rawBody.url.trim() : "";
  if (!targetUrl) {
    return res.status(400).json({ error: "الرابط مطلوب." });
  }

  const DEFAULT_API_URL =
    "https://download-all-in-one-pro.p.rapidapi.com/v1/social/autolink";
  const DEFAULT_API_HOST = "download-all-in-one-pro.p.rapidapi.com";

  const rawApiUrl = (process.env.EXTRACTOR_API_URL || "")
    .trim()
    .replace(/^["']|["']$/g, "");
  const apiHost =
    (process.env.RAPIDAPI_HOST || "").trim().replace(/^["']|["']$/g, "") ||
    DEFAULT_API_HOST;
  const apiKey = (process.env.RAPIDAPI_KEY || "")
    .trim()
    .replace(/^["']|["']$/g, "");

  if (!apiKey) {
    return res.status(500).json({ error: "مفتاح RAPIDAPI_KEY غير مضبوط." });
  }

  let endpoint;
  try {
    endpoint = new URL(rawApiUrl || DEFAULT_API_URL);
  } catch {
    endpoint = new URL(DEFAULT_API_URL);
  }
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
        if (typeof item === "string") candidates.push(item);
        else {
          if (item.url) candidates.push(item.url);
          if (item.download_url) candidates.push(item.download_url);
        }
      }
    };

    pushList(data?.medias);
    pushList(data?.data?.medias);
    pushList(data?.formats);
    pushList(data?.links);

    for (const key of [
      "no_watermark_url",
      "play",
      "hdplay",
      "download_url",
      "video_url",
      "url",
    ]) {
      if (typeof data?.[key] === "string") candidates.push(data[key]);
      if (typeof data?.data?.[key] === "string") candidates.push(data.data[key]);
    }

    return (
      candidates.find(
        (u) => typeof u === "string" && /^https?:\/\//i.test(u) && !isPageUrl(u)
      ) || null
    );
  };

  try {
    const upstream = await fetch(endpoint.toString(), {
      method: "GET",
      headers: {
        Accept: "application/json",
        "x-rapidapi-host": apiHost,
        "x-rapidapi-key": apiKey,
      },
    });

    const text = await upstream.text();
    let data = null;
    try {
      data = JSON.parse(text);
    } catch {
      data = null;
    }

    if (!upstream.ok) {
      return res.status(upstream.status).json({
        error:
          data?.message ||
          data?.error ||
          `رفض المزوّد الطلب (${upstream.status}).`,
      });
    }

    const mediaUrl = pickVideoUrl(data);
    if (!mediaUrl) {
      return res.status(502).json({
        error: "المزوّد لم يرجع رابط ملف فيديو مباشر لهذا الرابط.",
      });
    }

    return res.status(200).json({
      url: mediaUrl,
      title: data?.title || data?.data?.title || "معاينة الفيديو",
      filename: "video.mp4",
    });
  } catch (err) {
    console.error("extract error:", err);
    return res.status(502).json({ error: "تعذّر الاتصال بمزوّد الاستخراج." });
  }
}
