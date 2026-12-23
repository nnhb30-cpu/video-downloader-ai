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

    const mediaUrl =
      data?.url ||
      data?.download_url ||
      data?.medias?.[0]?.url ||
      data?.data?.url ||
      null;

    if (!mediaUrl) {
      return res.status(502).json({ error: "لم يرجع المزوّد رابط فيديو صالح." });
    }

    return res.status(200).json({ url: mediaUrl, filename: "video.mp4" });
  } catch (err) {
    console.error("extract error:", err);
    return res.status(502).json({ error: "تعذّر الاتصال بمزوّد الاستخراج." });
  }
}
