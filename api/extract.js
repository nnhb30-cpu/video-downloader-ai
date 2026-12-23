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

  const apiUrl = (process.env.EXTRACTOR_API_URL || "").trim();
  const apiHost = (process.env.RAPIDAPI_HOST || "").trim();
  const apiKey = (process.env.RAPIDAPI_KEY || "").trim();

  if (!apiUrl || !apiHost || !apiKey) {
    return res.status(500).json({ error: "إعدادات مزوّد الاستخراج غير مكتملة." });
  }

  let endpoint;
  try {
    endpoint = new URL(apiUrl);
    endpoint.searchParams.set("url", targetUrl);
  } catch {
    return res.status(500).json({ error: "رابط المزوّد غير صالح." });
  }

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
        error: data?.message || data?.error || `رفض المزوّد الطلب (${upstream.status}).`,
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
