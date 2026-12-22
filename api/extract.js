export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { url } = req.body || {};
    if (!url || typeof url !== "string") {
      return res.status(400).json({ error: "يرجى إرسال رابط فيديو صحيح." });
    }

    let parsed;
    try {
      parsed = new URL(url.trim());
    } catch {
      return res.status(400).json({ error: "صيغة الرابط غير صالحة." });
    }

    if (!["http:", "https:"].includes(parsed.protocol)) {
      return res.status(400).json({ error: "يجب أن يبدأ الرابط بـ http أو https." });
    }

    const providerUrl = process.env.EXTRACTOR_API_URL;
    const providerKey = process.env.EXTRACTOR_API_KEY;

    if (providerUrl) {
      const upstream = await fetch(providerUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(providerKey ? { Authorization: `Bearer ${providerKey}` } : {})
        },
        body: JSON.stringify({ url: parsed.toString() })
      });

      const payload = await upstream.json().catch(() => ({}));
      if (!upstream.ok) {
        return res.status(upstream.status).json({
          error: payload.error || "تعذر استخراج الفيديو من المزوّد الخارجي."
        });
      }

      return res.status(200).json({
        title: payload.title || "معاينة الفيديو",
        previewUrl: payload.previewUrl || payload.downloadUrl || "",
        downloadUrl: payload.downloadUrl || ""
      });
    }

    return res.status(501).json({
      error: "تم تفعيل /api/extract بنجاح، لكن لم يتم ربط مزوّد الاستخراج (EXTRACTOR_API_URL) بعد."
    });
  } catch {
    return res.status(500).json({ error: "خطأ داخلي في الخادم." });
  }
}
