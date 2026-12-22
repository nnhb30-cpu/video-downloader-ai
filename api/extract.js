export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { url } = req.body || {};
  if (!url || typeof url !== "string") {
    return res.status(400).json({ error: "الرابط مطلوب." });
  }

  const apiUrl = process.env.EXTRACTOR_API_URL;
  const apiKey = process.env.RAPIDAPI_KEY;
  const apiHost =
    process.env.RAPIDAPI_HOST || "download-all-in-one-pro.p.rapidapi.com";

  if (!apiUrl || !apiKey) {
    return res
      .status(501)
      .json({ error: "إعدادات مزوّد الاستخراج غير مكتملة في الخادم." });
  }

  try {
    const endpoint = new URL(apiUrl);
    endpoint.searchParams.set("url", url);

    const upstream = await fetch(endpoint.toString(), {
      method: "GET",
      headers: {
        "X-RapidAPI-Key": apiKey,
        "X-RapidAPI-Host": apiHost,
      },
    });

    const payload = await upstream.json().catch(() => ({}));

    if (!upstream.ok || payload.error === true) {
      return res.status(upstream.ok ? 422 : upstream.status).json({
        error: payload.message || "تعذر استخراج الفيديو من المزوّد.",
      });
    }

    const medias = Array.isArray(payload.medias) ? payload.medias : [];

    // ترتيب الأولوية: HD بدون علامة مائية -> بدون علامة مائية -> أي فيديو -> صوت
    const preferredMedia =
      medias.find((m) => m.type === "video" && m.quality === "hd_no_watermark") ||
      medias.find((m) => m.type === "video" && m.quality === "no_watermark") ||
      medias.find((m) => m.type === "video") ||
      medias.find((m) => m.type === "audio");

    const downloadUrl =
      preferredMedia?.url ||
      payload.downloadUrl ||
      payload.url ||
      "";

    if (!downloadUrl) {
      return res
        .status(422)
        .json({ error: "لم يتم العثور على رابط تحميل مباشر في الاستجابة." });
    }

    return res.status(200).json({
      title: payload.title || "معاينة الفيديو",
      source: payload.source || "",
      previewUrl: payload.thumbnail || downloadUrl,
      downloadUrl,
      medias: medias.map((m) => ({
        url: m.url,
        quality: m.quality,
        extension: m.extension,
        type: m.type,
        width: m.width,
        height: m.height,
        data_size: m.data_size,
      })),
    });
  } catch {
    return res
      .status(500)
      .json({ error: "حدث خطأ أثناء الاتصال بمزوّد الاستخراج." });
  }
}
