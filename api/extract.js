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
        if (typeof item === "string") {
          candidates.push({ url: item, score: 1, label: "auto" });
          continue;
        }

        const u = item.url || item.download_url;
        if (!u) continue;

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
      .filter(
        (c) =>
          typeof c.url === "string" &&
          /^https?:\/\//i.test(c.url) &&
          !isPageUrl(c.url)
      )
      .sort((a, b) => b.score - a.score);

    return valid[0] || null;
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

    const picked = pickVideoUrl(data);
    if (!picked?.url) {
      return res.status(502).json({
        error: "المزوّد لم يرجع رابط ملف فيديو مباشر لهذا الرابط.",
      });
    }

    return res.status(200).json({
      url: picked.url,
      quality: picked.label,
      title: data?.title || data?.data?.title || "معاينة الفيديو",
      filename: "video.mp4",
    });
  } catch (err) {
    console.error("extract error:", err);
    return res.status(502).json({ error: "تعذّر الاتصال بمزوّد الاستخراج." });
  }
}
