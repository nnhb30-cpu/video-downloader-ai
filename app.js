
// تبديل عربي/إنجليزي للنصوص الرئيسية
const EN_TEXT = {
  "جودة المنصات":"Platform quality",
  "تسجيل الدخول / حساب جديد":"Sign in / Create account",
  "تسجيل الخروج":"Sign out",
  "مقطعك بجودة تصمد أمام ضغط تيك توك وسناب وإنستغرام":"Video quality that survives TikTok, Snapchat and Instagram compression",
  "ارفع مقطعك، اختر منصتك، ودع A Studio يحسّن الحدة والألوان ويوحّد الصوت ويصدّر 1080×1920 بمعدل بت عالٍ. التحرير المحلي مجاني، والتصيير السحابي بجودة المنصات للمسجلين.":"Upload your clip, pick your platform, and let A Studio enhance sharpness and colors, normalize audio, and export 1080×1920 at high bitrate. Local editing is free; cloud rendering is for signed-in users.",
  "ابدأ مجانًا — اختر مقطعك":"Start free — choose your clip",
  "المجاني وPro":"Free & Pro",
  "1080×1920 لتيك توك وسناب وريلز":"1080×1920 for TikTok, Snapchat & Reels",
  "تحسين حدة وألوان وتقليل ضوضاء":"Sharpness, color & noise enhancement",
  "توحيد صوت بمعيار المنصات":"Platform-standard audio loudness",
  "نسبة تقدم حقيقية":"Real render progress",
  "جلب من رابط":"From a link",
  "الاستوديو المحلي":"Local studio",
  "جلب الفيديو من رابط":"Get video from a link",
  "جلب":"Fetch",
  "استخدم الأداة للمحتوى الذي تملكه أو لديك حق تنزيله، والتزم بشروط المنصة المصدر.":"Use this tool only for content you own or have the right to download, and follow the source platform's terms.",
  "اختيار ملف فيديو من جهازك":"Choose a video file from your device",
  "أسئلة سريعة":"Quick questions",
  "اقرأ شرح A Studio الكامل في مدونة مختبر الأدوات":"Read the full A Studio guide on the Tools Lab blog (Arabic)",
  "المجاني والمدفوع":"Free & Pro",
  "مجاني":"Free",
  "تحرير وتصدير محلي في متصفحك بلا حدود":"Unlimited local editing & export in your browser",
  "تصيير سحابي 720p بعدد يومي محدود":"Limited daily 720p cloud renders",
  "حفظ سحابي حتى 30 مقطعًا لمدة 30 يومًا":"Cloud storage for up to 30 clips for 30 days",
  "Pro — قريبًا":"Pro — coming soon",
  "تصيير سحابي بجودة المنصات 1080×1920 وتحسين أعمق":"1080×1920 platform-quality cloud rendering with deeper enhancement",
  "مقاطع أطول وعدد أكبر وأولوية في المعالجة وحفظ 90 يومًا":"Longer clips, more renders, priority processing, 90-day storage",
  "إعدادات تيك توك وسناب وإنستغرام وتوحيد مستوى الصوت":"TikTok, Snapchat & Instagram presets with audio loudness",
  "المدفوع قيد الإطلاق. سجّل اهتمامك لنعرف الطلب ونبلغك عند الفتح.":"Pro is launching soon. Register your interest and we'll notify you.",
  "أبلغني عند إطلاق Pro":"Notify me when Pro launches",
  "وضع الضيف (محلي)":"Guest mode (local)"
};

Object.assign(EN_TEXT, {
  "MP4 / MOV / WebM — المعالجة تتم محلياً في المتصفح":"MP4 / MOV / WebM — processed locally in your browser",
  "~122 MB/دقيقة — أبطأ":"~122 MB/min — slowest",
  "~20 MB/دقيقة — أسرع شيء":"~20 MB/min — fastest",
  "~39 MB/دقيقة — سريع":"~39 MB/min — fast",
  "~61 MB/دقيقة — موصى به":"~61 MB/min — recommended",
  "أصلي":"Original","أو عبر البريد الإلكتروني":"Or with email",
  "إرسال إلى الاستوديو":"Send to studio","إعادة ضبط":"Reset",
  "إعداد منصة جاهز":"Platform preset","إنستغرام ريلز":"Instagram Reels",
  "إنشاء حساب جديد":"Create account","اختر طريقة تسجيل الدخول للمتابعة":"Choose how to sign in",
  "الأبعاد":"Dimensions","السرعة: 1x":"Speed: 1x","الفلاتر":"Filters","القص الزمني":"Trim",
  "المجاني: تحرير وتصدير محلي بلا حدود وتصيير سحابي محدود حتى 720p. Pro: تصيير سحابي بجودة المنصات 1080 و4K وعدد أكبر وأولوية.":"Free: unlimited local editing and limited 720p cloud renders. Pro: 1080 and 4K platform-quality cloud rendering, more renders and priority.",
  "المقاطع السحابية في حسابك الخاص ولا يصل إليها غيرك، ويمكنك حذفها متى شئت.":"Cloud clips stay private in your account and you can delete them anytime.",
  "بارد":"Cool","بدون":"None","تدوير 90°":"Rotate 90°",
  "تسجيل الدخول إلى A Studio":"Sign in to A Studio","تصدير المقطع":"Export clip",
  "تلقائي":"Auto","تنزيل":"Download","تيك توك":"TikTok","جودة التصدير":"Export quality",
  "حيوي":"Vivid","دافئ":"Warm","دخول":"Sign in","رابط الفيديو":"Video link",
  "رابط خارجي":"External link","سريع":"Fast","سناب شات":"Snapchat","سينمائي":"Cinematic",
  "قلب أفقي":"Flip horizontally","كتم الصوت":"Mute",
  "ما الفرق بين المجاني وPro؟":"What's the difference between Free and Pro?",
  "متابعة باستخدام Google":"Continue with Google","معاينة الفيديو":"Video preview",
  "معاينة القص":"Trim preview","مقارنة قبل التعديل":"Compare before editing",
  "مقاطعي المحفوظة":"My saved clips",
  "هل مقاطعي خاصة؟":"Are my clips private?",
  "هل يرفع A Studio جودة مقطع منخفض الدقة؟":"Can A Studio improve a low-resolution clip?",
  "يحسّن الحدة والألوان ويصدّر بمواصفات المنصة المثالية حتى يصمد أمام ضغطها، لكنه لا يخلق تفاصيل غير موجودة في الأصل. لأفضل نتيجة استخدم أصلًا 1080p أو أعلى.":"It enhances sharpness and colors and exports with ideal platform specs to survive compression, but it cannot create details missing from the original. For best results, start with 1080p or higher.",
  "☁️ تصيير سحابي بجودة المنصات (للمسجلين)":"☁️ Cloud render at platform quality (signed-in)"
});
const langToggleBtn = document.getElementById("lang-toggle-btn");
function applyLanguage(lang) {
  const en = lang === "en";
  document.documentElement.lang = en ? "en" : "ar";
  document.documentElement.dir = en ? "ltr" : "rtl";
  if (langToggleBtn) langToggleBtn.textContent = en ? "العربية" : "English";
  document.querySelectorAll("body *").forEach((el) => {
    if (el.children.length === 0) {
      const t = el.textContent.trim();
      if (en && EN_TEXT[t]) { el.dataset.arText = t; el.textContent = EN_TEXT[t]; }
      else if (!en && el.dataset.arText) { el.textContent = el.dataset.arText; }
    }
  });
  const urlInput = document.getElementById("video-url");
  if (urlInput) urlInput.placeholder = en ? "Paste a video link (TikTok, Instagram, YouTube, or direct link)..." : "الصق رابط الفيديو هنا (تيك توك، إنستغرام، يوتيوب، أو رابط مباشر)...";
  try { localStorage.setItem("a-studio-lang", lang); } catch {}
}

// ترجمة رسائل الحالة الديناميكية عند اختيار الإنجليزية
const EN_PHRASES = [
  ["جارٍ التصيير على الخادم","Rendering on the server"],
  ["جارٍ جلب المصدر","Fetching source"],
  ["جارٍ حفظ الناتج","Saving result"],
  ["جارٍ رفع المصدر إلى حسابك السحابي...","Uploading source to your cloud account..."],
  ["جارٍ الرفع...","Uploading..."],
  ["جارٍ جلب الفيديو بأعلى دقة متوفرة...","Fetching video at the highest available quality..."],
  ["تم التصيير السحابي وحُفظ الناتج في مقاطعك السحابية ✅","Cloud render complete and saved to your cloud clips ✅"],
  ["تعذر التصيير السحابي: ","Cloud render failed: "],
  ["انقطع الاتصال بخادم التصيير قبل الاكتمال؛ أعد المحاولة، وإذا تكرر جرّب مقطعًا أقصر.","Connection to the render server was lost; try again, or use a shorter clip."],
  ["التصيير السحابي للمسجلين فقط؛ سجّل دخولك أولاً أو استخدم التصدير المحلي.","Cloud rendering is for signed-in users; sign in or use local export."],
  ["حمّل فيديو في الاستوديو أولاً (ملف محلي أو من رابط).","Load a video in the studio first (local file or link)."],
  ["سجّل دخولك أولًا حتى نسجل اهتمامك بـPro.","Sign in first so we can register your Pro interest."],
  ["تم تسجيل اهتمامك بـPro ✅ سنبلغك عند الإطلاق.","Your Pro interest is registered ✅ We'll notify you at launch."],
  ["تعذر تسجيل الاهتمام الآن؛ حاول لاحقًا.","Could not register interest now; try later."],
  ["حدث خطأ في الاتصال بالخادم.","Server connection error."],
  ["خطأ غير متوقع","Unexpected error"],
  ["سحابي: ","Cloud: "],["الخطة: ","Plan: "],["مجاني","Free"],
  ["حذف","Delete"],["تنزيل","Download"],["رفع للسحابة","Upload to cloud"],
  ["سحابي (معزول)","Cloud (private)"],["محلي","Local"],["سحابي","Cloud"],
  ["إلغاء التصدير","Cancel export"],["جارٍ العمل","Working"],
  ["✨ تحسين تلقائي خارق (ألوان 4K + حدة + تباين)","✨ Auto enhance (color + sharpness + contrast)"],
  ["يرسل المصدر وتعديلاتك الحالية إلى خادم FFmpeg ويحفظ الناتج في مقاطعك السحابية","Sends your source and edits to the FFmpeg server and saves the result to your cloud clips"]
];
function translateDynamicText(root) {
  if (document.documentElement.lang !== "en") return;
  const walker = document.createTreeWalker(root || document.body, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach((node) => {
    let t = node.nodeValue;
    EN_PHRASES.forEach(([ar, en]) => { if (t.includes(ar)) t = t.split(ar).join(en); });
    if (t !== node.nodeValue) node.nodeValue = t;
  });
}
new MutationObserver(() => translateDynamicText(document.body))
  .observe(document.body, { childList: true, subtree: true, characterData: true });

langToggleBtn?.addEventListener("click", () => {
  applyLanguage(document.documentElement.lang === "en" ? "ar" : "en"); translateDynamicText(document.body);
});
try {
  const savedLang = localStorage.getItem("a-studio-lang");
  if (savedLang === "en" || (!savedLang && !navigator.language?.startsWith("ar"))) applyLanguage("en");
} catch {}

/* ============================================================
   A Studio — app.js النهائي الكامل (التسليم الأخير)
   يدمج: أزرار الجودة الشغالة + الشحذ الحقيقي + تسريع التصدير
        + إصلاح الرفع السحابي + إشعار التحديث + شارة الدقة
   استبدل به محتوى app.js الحالي بالكامل، ثم ارفع CACHE_VERSION
   في sw.js إلى v11 وانشر على Vercel.
   ============================================================ */
const tabDownloader = document.getElementById("tab-downloader");
const tabStudio = document.getElementById("tab-studio");
const panelDownloader = document.getElementById("panel-downloader");
const panelStudio = document.getElementById("panel-studio");
const STORAGE_KEY = "a_studio_prefs_v1";
const DB_NAME = "a_studio_vault_db_v1";
const DB_STORE = "clips";
const MAX_SAVED_CLIPS = 30;
// حدود محافظة حتى لا يستهلك رابط خبيث أو ضخم ذاكرة المتصفح/حصة السحابة.
const MAX_FETCHED_VIDEO_BYTES = 100 * 1024 * 1024;
const MAX_LOCAL_FILE_BYTES = 500 * 1024 * 1024;

function isSafeMediaUrl(value) {
  if (typeof value !== "string" || !value) return false;
  if (value.startsWith("blob:")) return true;
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

function safeFilename(name, fallback = "a-studio-video.mp4") {
  const base = String(name || "")
    .split(/[\\/]/)
    .pop()
    .replace(/[\u0000-\u001f<>:"|?*]/g, "_")
    .trim()
    .slice(0, 120);
  return base || fallback;
}

// يجلب فيديو بحد حجم ونوع محتوى، بدل fetch().blob() بلا حدود.
async function fetchVideoBlob(url, { signal } = {}) {
  if (!isSafeMediaUrl(url) || url.startsWith("blob:")) {
    throw new Error("رابط الفيديو غير آمن");
  }
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error("تعذر جلب ملف الفيديو");
  const type = (res.headers.get("content-type") || "").toLowerCase();
  if (type && !type.startsWith("video/") && !type.includes("octet-stream")) {
    throw new Error("الرابط لا يشير إلى ملف فيديو");
  }
  const declared = Number(res.headers.get("content-length") || 0);
  if (declared > MAX_FETCHED_VIDEO_BYTES) {
    throw new Error("حجم الفيديو أكبر من الحد المسموح للحفظ التلقائي");
  }
  if (!res.body?.getReader) {
    const blob = await res.blob();
    if (blob.size > MAX_FETCHED_VIDEO_BYTES) throw new Error("حجم الفيديو كبير");
    return blob;
  }
  const reader = res.body.getReader();
  const chunks = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > MAX_FETCHED_VIDEO_BYTES) {
      await reader.cancel().catch(() => {});
      throw new Error("حجم الفيديو أكبر من الحد المسموح للحفظ التلقائي");
    }
    chunks.push(value);
  }
  return new Blob(chunks, { type: type || "video/mp4" });
}

// ---------- إعداد Supabase (الوضع الهجين) ----------
const SUPABASE_URL = "https://tzitmvtlldyouhpaeqtp.supabase.co";
const SUPABASE_KEY = "sb_publishable_rl-tQkpACZrnknwuHCiwWg_kF-K2lcD";
const CLIPS_BUCKET = "user-clips";
const supabaseClient = window.supabase?.createClient
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY)
  : null;
let currentUser = null;
let isSignupMode = false;
const authStatusEl = document.getElementById("auth-status");
const openAuthBtn = document.getElementById("open-auth-btn");
const logoutBtn = document.getElementById("logout-btn");
const authModal = document.getElementById("auth-modal");
const authForm = document.getElementById("auth-form");
const authModalTitle = document.getElementById("auth-modal-title");
const authSubmitBtn = document.getElementById("auth-submit-btn");
const authToggleModeBtn = document.getElementById("auth-toggle-mode-btn");
const authCloseBtn = document.getElementById("auth-close-btn");
const authErrorEl = document.getElementById("auth-error");

const proInterestBtn = document.getElementById("pro-interest-btn");
const proInterestStatus = document.getElementById("pro-interest-status");
proInterestBtn?.addEventListener("click", async () => {
  if (!currentUser || !supabaseClient) {
    if (proInterestStatus) proInterestStatus.textContent = "سجّل دخولك أولًا حتى نسجل اهتمامك بـPro.";
    authModal?.showModal();
    return;
  }
  proInterestBtn.disabled = true;
  const { error } = await supabaseClient.from("pro_interest").insert({ user_id: currentUser.id });
  if (!error || error.code === "23505") {
    if (proInterestStatus) proInterestStatus.textContent = "تم تسجيل اهتمامك بـPro ✅ سنبلغك عند الإطلاق.";
  } else {
    if (proInterestStatus) proInterestStatus.textContent = "تعذر تسجيل الاهتمام الآن؛ حاول لاحقًا.";
    proInterestBtn.disabled = false;
  }
});

async function refreshPlanBadge() {
  if (!currentUser || !supabaseClient || !authStatusEl) return;
  try {
    const { data } = await supabaseClient
      .from("profiles").select("plan").eq("user_id", currentUser.id).maybeSingle();
    const plan = data?.plan === "pro" ? "Pro ⭐" : "مجاني";
    authStatusEl.textContent = `سحابي: ${currentUser.email} • الخطة: ${plan}`;
  } catch { /* الخطة اختيارية في العرض */ }
}

function updateAuthUI() {
  if (!authStatusEl) return;
  if (currentUser) {
    authStatusEl.textContent = `سحابي: ${currentUser.email}`;
    refreshPlanBadge();
    openAuthBtn?.classList.add("hidden");
    logoutBtn?.classList.remove("hidden");
  } else {
    authStatusEl.textContent = "وضع الضيف (محلي)";
    openAuthBtn?.classList.remove("hidden");
    logoutBtn?.classList.add("hidden");
  }
}

async function initSupabaseAuth() {
  if (!supabaseClient) {
    updateAuthUI();
    return;
  }
  try {
    const { data } = await supabaseClient.auth.getSession();
    currentUser = data?.session?.user ?? null;
  } catch {
    currentUser = null;
  }
  updateAuthUI();
  supabaseClient.auth.onAuthStateChange(async (_event, session) => {
    currentUser = session?.user ?? null;
    updateAuthUI();
    await loadSavedExports();
  });
}

async function signInWithProvider(provider) {
  if (!supabaseClient) {
    if (authErrorEl) authErrorEl.textContent = "تعذر تحميل مكتبة Supabase.";
    return;
  }
  if (authErrorEl) authErrorEl.textContent = "";
  const providerButtons = document.querySelectorAll("#auth-modal [data-provider]");
  providerButtons.forEach((b) => (b.disabled = true));
  try {
    const { error } = await supabaseClient.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: window.location.origin,
      },
    });
    if (error && authErrorEl) {
      authErrorEl.textContent = error.message;
    }
  } finally {
    providerButtons.forEach((b) => (b.disabled = false));
  }
}

document.querySelectorAll("#auth-modal [data-provider]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const provider = btn.getAttribute("data-provider");
    if (provider) signInWithProvider(provider);
  });
});

openAuthBtn?.addEventListener("click", () => {
  if (authErrorEl) authErrorEl.textContent = "";
  authModal?.showModal();
});
authCloseBtn?.addEventListener("click", () => authModal?.close());
authToggleModeBtn?.addEventListener("click", () => {
  isSignupMode = !isSignupMode;
  if (authModalTitle) {
    authModalTitle.textContent = isSignupMode
      ? "إنشاء حساب في A Studio"
      : "تسجيل الدخول إلى A Studio";
  }
  if (authSubmitBtn) {
    authSubmitBtn.textContent = isSignupMode ? "إنشاء حساب" : "دخول";
  }
  if (authToggleModeBtn) {
    authToggleModeBtn.textContent = isSignupMode
      ? "لدي حساب بالفعل"
      : "إنشاء حساب جديد";
  }
});

authForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!supabaseClient) {
    if (authErrorEl) authErrorEl.textContent = "تعذر تحميل مكتبة Supabase.";
    return;
  }
  if (authErrorEl) authErrorEl.textContent = "";
  const email = document.getElementById("auth-email")?.value?.trim() || "";
  const password = document.getElementById("auth-password")?.value || "";
  const action = isSignupMode
    ? supabaseClient.auth.signUp({ email, password })
    : supabaseClient.auth.signInWithPassword({ email, password });
  const { data, error } = await action;
  if (error) {
    if (authErrorEl) authErrorEl.textContent = error.message;
    return;
  }
  authModal?.close();
  authForm.reset();
  if (isSignupMode && !data?.session && exportStatus) {
    exportStatus.textContent =
      "تم إنشاء الحساب. تحقق من بريدك الإلكتروني لتأكيد الحساب إذا كان التفعيل مفعلاً.";
  }
});

logoutBtn?.addEventListener("click", async () => {
  if (!supabaseClient) return;
  await supabaseClient.auth.signOut();
});

// ---------- IndexedDB لحفظ المقاطع محلياً (للضيوف) ----------
function openClipsDB() {
  return new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) {
      reject(new Error("IndexedDB غير مدعوم"));
      return;
    }
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(DB_STORE)) {
        const store = db.createObjectStore(DB_STORE, { keyPath: "id" });
        store.createIndex("timestamp", "timestamp", { unique: false });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
    req.onblocked = () => reject(new Error("قاعدة المتصفح مشغولة في تبويب آخر"));
  });
}

async function dbPutClip(record) {
  const db = await openClipsDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(DB_STORE, "readwrite");
    tx.objectStore(DB_STORE).put(record);
    tx.oncomplete = () => { db.close(); resolve(); };
    tx.onerror = () => { db.close(); reject(tx.error); };
    tx.onabort = () => { db.close(); reject(tx.error); };
  });
}

async function dbGetAllClips() {
  const db = await openClipsDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(DB_STORE, "readonly");
    const req = tx.objectStore(DB_STORE).getAll();
    req.onsuccess = () => {
      const list = Array.isArray(req.result) ? req.result : [];
      list.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
      db.close();
      resolve(list);
    };
    req.onerror = () => { db.close(); reject(req.error); };
  });
}

async function dbDeleteClip(id) {
  const db = await openClipsDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(DB_STORE, "readwrite");
    tx.objectStore(DB_STORE).delete(id);
    tx.oncomplete = () => { db.close(); resolve(); };
    tx.onerror = () => { db.close(); reject(tx.error); };
    tx.onabort = () => { db.close(); reject(tx.error); };
  });
}

// ---------- دوال التخزين السحابي (Supabase) — مُحصّنة ----------
async function uploadClipToCloud(blob, filename, sourceLabel) {
  if (!currentUser || !supabaseClient) {
    throw new Error("سجّل الدخول أولاً لحفظ المقاطع في السحابة");
  }
  // ✅ فحص الحجم قبل الرفع (حد الخطة المجانية 50MB)
  const sizeMB = blob.size / (1024 * 1024);
  if (sizeMB > 49) {
    throw new Error(
      "الملف كبير (" + sizeMB.toFixed(1) + "MB) — حد Supabase المجاني 50MB. " +
      "اختر جودة «720p متوسط» أو «480p خفيف» ثم صدّر مجدداً."
    );
  }
  const safeName = filename.replace(/[^\w.\-]/g, "_");
  const storagePath = `${currentUser.id}/${Date.now()}-${safeName}`;
  const { error: uploadError } = await supabaseClient.storage
    .from(CLIPS_BUCKET)
    .upload(storagePath, blob, {
      contentType: blob.type || "video/webm",
      upsert: false,
    });
  if (uploadError) {
    // ✅ رسالة الخطأ الحقيقية بدل «فشل» مبهمة
    throw new Error(
      "فشل رفع التخزين: " +
      (uploadError.message || uploadError.error_description ||
        "تحقق من سياسات Storage في لوحة Supabase")
    );
  }
  const { data, error: insertError } = await supabaseClient
    .from("clips")
    .insert({
      user_id: currentUser.id,
      filename,
      source_label: sourceLabel,
      storage_path: storagePath,
    })
    .select()
    .single();
  if (insertError) {
    // لا نترك ملفًا يتيمًا في التخزين إذا فشل تسجيله في الجدول.
    await supabaseClient.storage
      .from(CLIPS_BUCKET)
      .remove([storagePath])
      .catch(() => {});
    throw new Error("فشل تسجيل المقطع في الجدول: " + insertError.message);
  }
  const { data: signed } = await supabaseClient.storage
    .from(CLIPS_BUCKET)
    .createSignedUrl(storagePath, 3600);
  return {
    id: data.id,
    storagePath,
    isCloud: true,
    blob: null,
    url: signed?.signedUrl || "",
    filename: data.filename,
    sourceLabel: data.source_label || sourceLabel,
    timestamp: new Date(data.created_at || Date.now()).getTime(),
  };
}

async function fetchCloudClips() {
  if (!currentUser || !supabaseClient) return [];
  const { data, error } = await supabaseClient
    .from("clips")
    .select("*")
    .eq("user_id", currentUser.id)
    .order("created_at", { ascending: false })
    .limit(MAX_SAVED_CLIPS);
  if (error) throw error;
  return await Promise.all(
    (data || []).map(async (row) => {
      const { data: signed } = await supabaseClient.storage
        .from(CLIPS_BUCKET)
        .createSignedUrl(row.storage_path, 3600);
      return {
        id: row.id,
        storagePath: row.storage_path,
        isCloud: true,
        blob: null,
        url: signed?.signedUrl || "",
        filename: row.filename || "a-studio-video.mp4",
        sourceLabel: row.source_label || "سحابي",
        timestamp: new Date(row.created_at || Date.now()).getTime(),
      };
    })
  );
}

async function deleteCloudClip(item) {
  if (!currentUser || !supabaseClient) return;
  // نحذف سجل الجدول أولًا (مقيدًا بالمستخدم) حتى لا تبقى بطاقة تشير
  // إلى ملف محذوف، ثم نحذف الملف من التخزين.
  const { error } = await supabaseClient
    .from("clips")
    .delete()
    .eq("id", item.id)
    .eq("user_id", currentUser.id);
  if (error) throw error;
  if (item.storagePath) {
    const { error: removeError } = await supabaseClient.storage
      .from(CLIPS_BUCKET)
      .remove([item.storagePath]);
    if (removeError) {
      throw new Error("حُذف السجل لكن تعذر حذف الملف من التخزين: " + removeError.message);
    }
  }
}

async function refreshCloudClipUrl(item) {
  if (!currentUser || !supabaseClient || !item.storagePath) return "";
  const { data, error } = await supabaseClient.storage
    .from(CLIPS_BUCKET)
    .createSignedUrl(item.storagePath, 3600);
  if (error) throw error;
  item.url = data?.signedUrl || "";
  return item.url;
}

function switchTab(target) {
  const isDownloader = target === "downloader";
  tabDownloader?.classList.toggle("active", isDownloader);
  tabStudio?.classList.toggle("active", !isDownloader);
  tabDownloader?.setAttribute("aria-selected", String(isDownloader));
  tabStudio?.setAttribute("aria-selected", String(!isDownloader));
  panelDownloader?.classList.toggle("hidden", !isDownloader);
  panelStudio?.classList.toggle("hidden", isDownloader);
}

tabDownloader?.addEventListener("click", () => switchTab("downloader"));
tabStudio?.addEventListener("click", () => switchTab("studio"));
document.getElementById("hero-studio-btn")?.addEventListener("click", () => {
  switchTab("studio");
  document.getElementById("local-file")?.click();
});

function readLink(text) {
  const found = /https?:\/\/[^\s<>"'،؛]+/i.exec(text)?.[0];
  if (!found) return text.trim();
  try {
    return new URL(found).href.replace(/[.,!)\]»]+$/, "");
  } catch {
    return text.trim();
  }
}

// ---------- جلب الفيديو من الرابط + شارة الدقة الفعلية ----------
const form = document.getElementById("download-form");
const urlInput = document.getElementById("video-url");
const statusEl = document.getElementById("status");
const resultEl = document.getElementById("result");
const titleEl = document.getElementById("video-title");
const previewEl = document.getElementById("video-preview");
const downloadLink = document.getElementById("download-link");
const sendToStudioBtn = document.getElementById("send-to-studio-btn");
let currentExtractedUrl = "";
let extractRequestSeq = 0;
let extractAbortController = null;

// ✅ تعرض الدقة الحقيقية للفيديو المسحوب (تعرف فوراً إذا المنصة ضغطته)
function updateQualityBadge(text) {
  const badge = document.getElementById("video-quality-badge");
  if (!badge) return;
  if (text) {
    badge.textContent = text;
    badge.classList.remove("hidden");
  } else {
    badge.classList.add("hidden");
  }
}

// مستمع واحد لمعاينة الرابط بدل إضافته عند كل إرسال.
previewEl?.addEventListener("loadedmetadata", () => {
  if (previewEl.videoWidth) {
    updateQualityBadge(
      "🎞️ الدقة الفعلية المسحوبة: " + previewEl.videoWidth + "×" + previewEl.videoHeight
    );
  }
});
previewEl?.addEventListener("error", () => {
  if (currentExtractedUrl && statusEl) {
    statusEl.textContent = "تعذر تشغيل المعاينة؛ جرّب زر التنزيل أو رابطًا آخر.";
  }
});

form?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const url = readLink(urlInput.value);
  if (!url) return;
  // تحقق مبكر يطابق تحقق الخادم: HTTPS فقط.
  try {
    if (new URL(url).protocol !== "https:") throw new Error("https only");
  } catch {
    statusEl.textContent = "أدخل رابط HTTPS صالحاً من تيك توك أو إنستغرام أو يوتيوب.";
    return;
  }
  urlInput.value = url;
  const seq = ++extractRequestSeq;
  extractAbortController?.abort();
  extractAbortController = new AbortController();
  const submitBtn = form.querySelector('button[type="submit"]');
  if (submitBtn) submitBtn.disabled = true;
  statusEl.textContent = "جارٍ جلب الفيديو بأعلى دقة متوفرة...";
  resultEl.classList.add("hidden");
  updateQualityBadge("");
  currentExtractedUrl = "";
  previewEl.removeAttribute("src");
  previewEl.load();

  try {
    // مسار نسبي حتى يعمل النشر في مسار فرعي إذا كانت api بجانب الصفحة.
    const res = await fetch("./api/extract", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
      signal: extractAbortController.signal,
    });
    const data = await res.json().catch(() => ({}));
    if (seq !== extractRequestSeq) return; // رد قديم بعد طلب أحدث
    if (!res.ok) {
      statusEl.textContent = data.error || "تعذر جلب الفيديو من الخادم.";
      return;
    }
    const videoUrl = data.url || data.previewUrl || data.downloadUrl || "";
    if (!isSafeMediaUrl(videoUrl) || videoUrl.startsWith("blob:")) {
      statusEl.textContent = "لم يتم العثور على رابط تشغيل آمن (HTTPS).";
      return;
    }
    currentExtractedUrl = videoUrl;
    statusEl.textContent = "";
    titleEl.textContent = data.title || "معاينة الفيديو";
    previewEl.src = videoUrl;
    previewEl.load();
    downloadLink.href = videoUrl;
    downloadLink.rel = "noopener noreferrer";
    const filename = safeFilename(data.filename);
    downloadLink.setAttribute("download", filename);
    resultEl.classList.remove("hidden");
    if (data.quality || data.resolution) {
      updateQualityBadge("🎞️ الدقة من الخادم: " + (data.quality || data.resolution));
    }
    // الحفظ التلقائي محدود الحجم/النوع، والرفع السحابي بتأكيد صريح.
    try {
      const blob = await fetchVideoBlob(videoUrl);
      if (seq !== extractRequestSeq || blob.size === 0) return;
      if (currentUser && supabaseClient) {
        const ok = window.confirm(
          "حفظ هذا المقطع في حسابك السحابي؟ سيُرفع إلى Supabase ويستهلك من حصتك."
        );
        if (!ok) {
          statusEl.textContent = "تم جلب الفيديو دون حفظه سحابياً.";
          return;
        }
      }
      await addToExportsVault(blob, filename, "جلب من رابط");
    } catch (err) {
      if (seq === extractRequestSeq) {
        statusEl.textContent =
          "تم جلب الفيديو للمعاينة والتنزيل، لكن تعذر حفظه تلقائياً: " +
          (err?.message || "خطأ غير متوقع");
      }
    }
  } catch (err) {
    if (err?.name !== "AbortError" && seq === extractRequestSeq) {
      statusEl.textContent = "حدث خطأ في الاتصال بالخادم.";
    }
  } finally {
    if (seq === extractRequestSeq && submitBtn) submitBtn.disabled = false;
  }
});

sendToStudioBtn?.addEventListener("click", () => {
  if (!isSafeMediaUrl(currentExtractedUrl)) return;
  loadIntoStudio(currentExtractedUrl, false, true);
  switchTab("studio");
});

// ---------- خانة مقاطعي (سحابي للمسجلين + محلي للضيوف) ----------
let exportsBox = document.getElementById("my-exports-panel");
let exportsList = document.getElementById("my-exports-list");
let sessionExports = [];
let isSharingExport = false;

function ensureExportsPanel() {
  if (exportsBox || !panelStudio) {
    exportsList = document.getElementById("my-exports-list");
    return;
  }
  exportsBox = document.createElement("section");
  exportsBox.id = "my-exports-panel";
  exportsBox.className = "panel";
  exportsBox.style.marginTop = "16px";
  exportsBox.innerHTML = `
    <div class="panel-head">
      <h2>مقاطعي المحفوظة</h2>
      <span class="source-badge" id="exports-count">0</span>
    </div>
    <div id="my-exports-list" style="display:grid;gap:10px;"></div>
  `;
  panelStudio.insertAdjacentElement("afterend", exportsBox);
  exportsList = document.getElementById("my-exports-list");
}

function revokeExportUrls() {
  sessionExports.forEach((item) => {
    if (item.url?.startsWith("blob:")) {
      try {
        URL.revokeObjectURL(item.url);
      } catch {}
    }
  });
}

async function loadSavedExports() {
  ensureExportsPanel();
  revokeExportUrls();
  if (currentUser && supabaseClient) {
    try {
      sessionExports = await fetchCloudClips();
      renderExportsVault();
      return;
    } catch {
      if (exportStatus) {
        exportStatus.textContent = "تعذر تحميل المقاطع السحابية؛ تم عرض المقاطع المحلية.";
      }
    }
  }
  try {
    const records = await dbGetAllClips();
    sessionExports = records
      .filter((r) => r && r.blob instanceof Blob)
      .map((r) => ({
        id: r.id,
        blob: r.blob,
        url: URL.createObjectURL(r.blob),
        filename: r.filename || "a-studio-video.mp4",
        sourceLabel: r.sourceLabel || "تصدير محلي",
        timestamp: r.timestamp || Date.now(),
        isCloud: false,
      }));
  } catch {
    sessionExports = [];
  }
  renderExportsVault();
}

async function saveBlobToIosGallery(blobOrUrl, filename) {
  if (isSharingExport) return "busy";
  isSharingExport = true;
  try {
    let blob = blobOrUrl;
    if (typeof blobOrUrl === "string") {
      blob = await fetchVideoBlob(blobOrUrl);
    }
    const isWebm = (blob.type || filename).toLowerCase().includes("webm");
    const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
    if (isIos && isWebm && exportStatus) {
      exportStatus.textContent =
        "تنبيه: هذا المقطع بصيغة WebM؛ Safari قد لا يحفظه في الاستوديو بشكل صحيح. استخدم «تنزيل» لحفظه في الملفات.";
    }
    const file = new File([blob], filename, {
      type: blob.type || (isWebm ? "video/webm" : "video/mp4"),
    });
    if (navigator.canShare?.({ files: [file] }) && navigator.share) {
      try {
        await navigator.share({
          files: [file],
          title: filename,
        });
        return "shared";
      } catch (err) {
        if (err?.name === "AbortError") return "cancelled";
      }
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
    return "downloaded";
  } finally {
    setTimeout(() => {
      isSharingExport = false;
    }, 600);
  }
}

async function addToExportsVault(blob, filename, sourceLabel = "تصدير محلي") {
  ensureExportsPanel();
  if (!exportsList) return;
  const cloudCount = sessionExports.filter((x) => x.isCloud).length;
  if (currentUser && supabaseClient && cloudCount >= MAX_SAVED_CLIPS) {
    if (exportStatus) {
      exportStatus.textContent =
        "وصلت مقاطعك السحابية إلى الحد (" + MAX_SAVED_CLIPS + ")؛ حُفظ هذا المقطع محلياً.";
    }
  } else if (currentUser && supabaseClient) {
    try {
      const cloudItem = await uploadClipToCloud(blob, filename, sourceLabel);
      sessionExports.unshift(cloudItem);
      renderExportsVault();
      return;
    } catch (err) {
      if (exportStatus) {
        exportStatus.textContent = `تعذر الرفع السحابي (${err?.message || "خطأ"})؛ تم الحفظ محلياً.`;
      }
    }
  }
  const id = Date.now() + "_" + Math.random().toString(36).substring(2, 7);
  const timestamp = Date.now();
  const url = URL.createObjectURL(blob);
  const item = { id, blob, url, filename, sourceLabel, timestamp, isCloud: false };
  sessionExports.unshift(item);
  try {
    await dbPutClip({ id, blob, filename, sourceLabel, timestamp });
    if (sessionExports.length > MAX_SAVED_CLIPS) {
      const overflow = sessionExports.splice(MAX_SAVED_CLIPS);
      for (const oldItem of overflow) {
        if (oldItem.url?.startsWith("blob:")) {
          try {
            URL.revokeObjectURL(oldItem.url);
          } catch {}
        }
        await dbDeleteClip(oldItem.id).catch(() => {});
      }
    }
  } catch {
    if (exportStatus) {
      exportStatus.textContent =
        "تمت إضافة المقطع للجلسة الحالية، لكن تعذر حفظه في قاعدة المتصفح (قد تكون المساحة ممتلئة).";
    }
  }
  renderExportsVault();
}

async function removeClipFromVault(id) {
  const target = sessionExports.find((x) => x.id === id);
  if (!target) return;
  if (target.isCloud && currentUser && supabaseClient) {
    try {
      await deleteCloudClip(target);
    } catch (err) {
      if (exportStatus) {
        exportStatus.textContent = `تعذر حذف المقطع من السحابة: ${err?.message || "خطأ"}`;
      }
      return;
    }
  } else {
    if (target.url?.startsWith("blob:")) {
      try {
        URL.revokeObjectURL(target.url);
      } catch {}
    }
    await dbDeleteClip(id).catch(() => {});
  }
  sessionExports = sessionExports.filter((x) => x.id !== id);
  renderExportsVault();
}

function renderExportsVault() {
  ensureExportsPanel();
  if (!exportsList) return;
  exportsList.innerHTML = "";
  const countEl = document.getElementById("exports-count");
  if (countEl) countEl.textContent = String(sessionExports.length);
  sessionExports.forEach((item) => {
    const card = document.createElement("div");
    card.style.cssText =
      "display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;padding:12px;border-radius:14px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.09);";
    const info = document.createElement("div");
    info.style.cssText = "display:flex;gap:12px;align-items:center;min-width:200px;flex:1;";
    const vid = document.createElement("video");
    if (isSafeMediaUrl(item.url)) vid.src = item.url;
    vid.controls = true;
    vid.playsInline = true;
    vid.style.cssText = "width:92px;height:140px;object-fit:cover;border-radius:10px;background:#000;";
    const badgeText = item.isCloud ? "سحابي (معزول)" : "محلي";
    const meta = document.createElement("div");
    // textContent فقط: اسم الملف ووصف المصدر قد يأتيان من قاعدة البيانات.
    const nameEl = document.createElement("div");
    nameEl.style.fontWeight = "700";
    nameEl.textContent = item.filename || "a-studio-video.mp4";
    const subEl = document.createElement("div");
    subEl.style.cssText = "font-size:0.82rem;color:#a6b0bf;margin-top:4px;";
    subEl.textContent =
      (item.sourceLabel || "") + " • " + badgeText +
      (item.isCloud && !item.url ? " • رابط التشغيل غير متاح، حدّثه" : "");
    meta.append(nameEl, subEl);
    info.append(vid, meta);
    const actions = document.createElement("div");
    actions.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;";
    const saveBtn = document.createElement("button");
    saveBtn.type = "button";
    saveBtn.className = "btn-primary";
    saveBtn.textContent = "حفظ في الاستوديو";
    saveBtn.addEventListener("click", async () => {
      const target = item.blob || item.url;
      if (!item.blob && !isSafeMediaUrl(item.url)) {
        if (exportStatus) exportStatus.textContent = "رابط التشغيل غير متاح؛ حدّثه أولاً.";
        return;
      }
      const res = await saveBlobToIosGallery(target, item.filename);
      if (exportStatus) {
        if (res === "busy") return;
        exportStatus.textContent =
          res === "shared"
            ? "تم فتح قائمة المشاركة؛ اختر «حفظ الفيديو» لإضافته للاستوديو."
            : res === "cancelled"
              ? "تم إغلاق نافذة الحفظ؛ المقطع لا يزال محفوظاً في الخانة."
              : "تم بدء تنزيل الملف على جهازك.";
      }
    });
    if (!item.isCloud && item.blob && currentUser && supabaseClient) {
      const syncBtn = document.createElement("button");
      syncBtn.type = "button";
      syncBtn.className = "btn-ghost";
      syncBtn.textContent = "رفع للسحابة";
      syncBtn.addEventListener("click", async () => {
        syncBtn.disabled = true;
        syncBtn.textContent = "جارٍ الرفع...";
        try {
          await uploadClipToCloud(item.blob, item.filename, item.sourceLabel);
          await dbDeleteClip(item.id).catch(() => {});
          await loadSavedExports();
          if (exportStatus) exportStatus.textContent = "تمت مزامنة المقطع إلى السحابة.";
        } catch (err) {
          syncBtn.disabled = false;
          syncBtn.textContent = "رفع للسحابة";
          if (exportStatus) {
            exportStatus.textContent = `فشل الرفع السحابي: ${err?.message || "خطأ"}`;
          }
        }
      });
      actions.append(syncBtn);
    }
    if (item.isCloud && item.storagePath) {
      const refreshBtn = document.createElement("button");
      refreshBtn.type = "button";
      refreshBtn.className = "btn-ghost";
      refreshBtn.textContent = "تحديث رابط التشغيل";
      refreshBtn.addEventListener("click", async () => {
        refreshBtn.disabled = true;
        try {
          await refreshCloudClipUrl(item);
          renderExportsVault();
        } catch (err) {
          refreshBtn.disabled = false;
          if (exportStatus) {
            exportStatus.textContent = "تعذر تحديث رابط التشغيل: " + (err?.message || "خطأ");
          }
        }
      });
      actions.append(refreshBtn);
    }
    const dlLink = document.createElement("a");
    if (isSafeMediaUrl(item.url)) {
      dlLink.href = item.url;
      dlLink.rel = "noopener noreferrer";
    } else {
      dlLink.setAttribute("aria-disabled", "true");
    }
    dlLink.download = safeFilename(item.filename);
    dlLink.className = "btn-ghost";
    dlLink.textContent = "تنزيل";
    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "btn-ghost";
    delBtn.textContent = "حذف";
    delBtn.style.cssText = "border-color:rgba(255,90,90,0.45);color:#ff9e9e;";
    delBtn.addEventListener("click", () => {
      removeClipFromVault(item.id);
    });
    actions.append(saveBtn, dlLink, delBtn);
    card.append(info, actions);
    exportsList.appendChild(card);
  });
}

// ---------- الاستوديو المحلي ----------
const localFileInput = document.getElementById("local-file");
const sourceBadge = document.getElementById("source-badge");
const studioWorkspace = document.getElementById("studio-workspace");
const previewShell = document.getElementById("preview-shell");
const localPreview = document.getElementById("local-preview");
const autoEnhanceBtn = document.getElementById("auto-enhance-btn");
const rotateBtn = document.getElementById("rotate-btn");
const flipBtn = document.getElementById("flip-btn");
const muteBtn = document.getElementById("mute-btn");
const speedBtn = document.getElementById("speed-btn");
const trimStartInput = document.getElementById("trim-start");
const trimEndInput = document.getElementById("trim-end");
const previewTrimBtn = document.getElementById("preview-trim-btn");
const compareBtn = document.getElementById("compare-btn");
const exportBtn = document.getElementById("export-btn");
const exportStatus = document.getElementById("export-status");
const resetBtn = document.getElementById("reset-btn");

// ✅ فلاتر Crystal 4K — تباين وتشبع سينمائي حقيقي
const FILTERS = {
  none: "none",
  auto: "contrast(1.18) saturate(1.22) brightness(1.04)",
  cinema: "contrast(1.25) saturate(1.15) brightness(1.02) sepia(0.06)",
  vivid: "contrast(1.20) saturate(1.45) brightness(1.06)",
  warm: "contrast(1.14) saturate(1.18) brightness(1.15) sepia(0.12)",
  cool: "contrast(1.12) saturate(1.05) brightness(1.02) hue-rotate(-12deg)",
};

// ---------- ✅ الشحذ الحقيقي (Unsharp Mask) — يغيّر الجودة فعلياً ----------
function ensureSharpenSvg() {
  if (document.getElementById("hq-sharpen")) return;
  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("width", "0");
  svg.setAttribute("height", "0");
  svg.style.position = "absolute";
  svg.innerHTML =
    '<defs>' +
    '<filter id="hq-sharpen">' +
    '<feConvolveMatrix order="3" preserveAlpha="true" kernelMatrix="0 -0.5 0  -0.5 3 -0.5  0 -0.5 0"/>' +
    '</filter>' +
    '<filter id="hq-sharpen-strong">' +
    '<feConvolveMatrix order="3" preserveAlpha="true" kernelMatrix="0 -0.9 0  -0.9 4.6 -0.9  0 -0.9 0"/>' +
    '</filter>' +
    '</defs>';
  document.body.appendChild(svg);
}

function isSharpenSupported() {
  try {
    const c = document.createElement("canvas").getContext("2d");
    c.filter = "url(#hq-sharpen)";
    return c.filter !== "none" && c.filter !== "";
  } catch {
    return false;
  }
}

let SHARPEN_OK = false;

// يبني سلسلة الفلتر: ألوان + شحذ حقيقي معاً
function buildFilterString(filterKey) {
  const color =
    FILTERS[filterKey] && FILTERS[filterKey] !== "none" ? FILTERS[filterKey] + " " : "";
  const sharpen = SHARPEN_OK ? "url(#hq-sharpen-strong)" : "";
  return (color + sharpen).trim() || "none";
}

let rotation = 0;
let flipped = false;
const speeds = [0.5, 1, 1.5, 2];
let speedIndex = 1;
let activeFilter = "none";
let activeRatio = "original";
let panX = 0;
let isComparing = false;
let trimActive = false;
let activeObjectUrl = null;
let isExporting = false;
let loadedFromExtractor = false;
let currentSourceFile = null;
let cloudRenderBtn = null;
let isCloudRendering = false;
const WORKER_URL = "https://a-studio-worker.onrender.com";
const WORKER_MAX_INPUT_BYTES = 35 * 1024 * 1024;
let panSlider = document.getElementById("pan-x-slider");
let panValueLabel = document.getElementById("pan-x-value");
let progressWrap = document.getElementById("export-progress-wrap");
let progressBar = document.getElementById("export-progress-bar");
let cancelExportBtn = document.getElementById("cancel-export-btn");
let quickTrimRow = document.getElementById("quick-trim-row");
let cancelCurrentExport = null;

// ---------- ✅ درجات الجودة — مفاتيحها مطابقة لأزرار index.html ----------
const EXPORT_QUALITY_PRESETS = {
  "4k-ultra": {
    label: "4K ألترا 💎", maxSide: 3840, targetW: 3840, targetH: 2160, fps: 60,
    videoBitsPerSecond: 16_000_000, audioBitsPerSecond: 192_000,
    speedNote: "أبطأ — أقصى نقاء سينمائي",
  },
  "1080-high": {
    label: "1080p عالي ✨", maxSide: 1920, targetW: 1920, targetH: 1080, fps: 60,
    videoBitsPerSecond: 8_000_000, audioBitsPerSecond: 160_000,
    speedNote: "موصى به — توازن مثالي",
  },
  "720-med": {
    label: "720p متوسط ⚡", maxSide: 1280, targetW: 1280, targetH: 720, fps: 30,
    videoBitsPerSecond: 5_000_000, audioBitsPerSecond: 128_000,
    speedNote: "سريع — حجم معقول",
  },
  "480-light": {
    label: "480p خفيف 🪶", maxSide: 854, targetW: 854, targetH: 480, fps: 30,
    videoBitsPerSecond: 2_500_000, audioBitsPerSecond: 96_000,
    speedNote: "أسرع شيء — حجم صغير",
  },
};
let activeExportQuality = "1080-high";

// ✅ ربط أزرار الجودة الموجودة في index.html
function syncQualityButtons() {
  document.querySelectorAll("#quality-chips-row .chip[data-quality]").forEach((c) => {
    const on = c.dataset.quality === activeExportQuality;
    c.classList.toggle("active", on);
    c.setAttribute("aria-pressed", String(on));
  });
}

function bindQualityChips() {
  document.querySelectorAll("#quality-chips-row .chip[data-quality]").forEach((chip) => {
    if (chip.dataset.bound === "1") return; // منع تكرار المستمعين
    chip.dataset.bound = "1";
    chip.addEventListener("click", () => {
      const key = chip.dataset.quality;
      const tier = EXPORT_QUALITY_PRESETS[key];
      if (!tier) return;
      activeExportQuality = key;
      syncQualityButtons();
      savePrefs();
      if (exportStatus) {
        exportStatus.textContent = "الجودة المختارة: " + tier.label + " — " + tier.speedNote;
      }
    });
  });
  syncQualityButtons();
}

function ensureExtraControls() {
  if (!studioWorkspace) return;
  ensureExportsPanel();
  if (!quickTrimRow && previewTrimBtn?.parentElement) {
    quickTrimRow = document.createElement("div");
    quickTrimRow.id = "quick-trim-row";
    quickTrimRow.style.cssText =
      "display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;align-items:center;";
    const hint = document.createElement("span");
    hint.textContent = "اختصار مدة التصدير:";
    hint.style.cssText = "font-size:0.82rem;color:#a6b0bf;";
    quickTrimRow.appendChild(hint);
    [5, 10, 15].forEach((sec) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip";
      btn.textContent = `${sec} ث`;
      btn.addEventListener("click", () => {
        const dur = Number(localPreview?.duration || 0);
        const start = Math.max(0, parseFloat(trimStartInput?.value || "0") || 0);
        const targetEnd = dur ? Math.min(dur, start + sec) : start + sec;
        if (trimEndInput) trimEndInput.value = targetEnd.toFixed(1);
      });
      quickTrimRow.appendChild(btn);
    });
    previewTrimBtn.parentElement.insertAdjacentElement("afterend", quickTrimRow);
  }
  if (!panSlider) {
    const row = document.createElement("div");
    row.id = "pan-x-row";
    row.style.cssText =
      "display:flex;align-items:center;gap:10px;margin:10px 0;padding:8px 10px;border-radius:10px;background:rgba(255,255,255,0.05);";
    const label = document.createElement("label");
    label.htmlFor = "pan-x-slider";
    label.textContent = "تحريك القص الأفقي:";
    label.style.cssText = "font-size:0.9rem;white-space:nowrap;";
    panSlider = document.createElement("input");
    panSlider.type = "range";
    panSlider.id = "pan-x-slider";
    panSlider.min = "-100";
    panSlider.max = "100";
    panSlider.step = "1";
    panSlider.value = String(panX);
    panSlider.style.cssText = "flex:1;cursor:pointer;";
    panValueLabel = document.createElement("span");
    panValueLabel.id = "pan-x-value";
    panValueLabel.textContent = "وسط (0%)";
    panValueLabel.style.cssText = "font-size:0.85rem;min-width:86px;text-align:center;";
    row.append(label, panSlider, panValueLabel);
    const anchor = exportBtn?.parentElement || studioWorkspace;
    anchor.insertBefore(row, exportBtn || null);
  }
  if (panSlider && panSlider.dataset.bound !== "1") {
    panSlider.dataset.bound = "1";
    panSlider.addEventListener("input", () => {
      panX = Math.max(-100, Math.min(100, Number(panSlider.value) || 0));
      updatePanLabel();
      applyVisuals();
      savePrefs();
    });
  }
  if (!cancelExportBtn && exportBtn?.parentElement) {
    cancelExportBtn = document.createElement("button");
    cancelExportBtn.type = "button";
    cancelExportBtn.id = "cancel-export-btn";
    cancelExportBtn.className = "btn-ghost hidden";
    cancelExportBtn.textContent = "إلغاء التصدير";
    cancelExportBtn.style.cssText =
      "border-color:rgba(255,90,90,0.55);color:#ff9e9e;";
    exportBtn.insertAdjacentElement("afterend", cancelExportBtn);
    cancelExportBtn.addEventListener("click", () => {
      cancelCurrentExport?.();
    });
  }
  if (!cloudRenderBtn && exportBtn?.parentElement) {
    cloudRenderBtn = document.createElement("button");
    cloudRenderBtn.type = "button";
    cloudRenderBtn.id = "cloud-render-btn";
    cloudRenderBtn.className = "btn-ghost";
    cloudRenderBtn.textContent = "☁️ تصيير سحابي بجودة المنصات (للمسجلين)";
    cloudRenderBtn.title = "يرسل المصدر وتعديلاتك الحالية إلى خادم FFmpeg ويحفظ الناتج في مقاطعك السحابية";
    exportBtn.insertAdjacentElement("afterend", cloudRenderBtn);
    cloudRenderBtn.addEventListener("click", cloudRender);
  }
  if (!progressWrap && exportStatus) {
    progressWrap = document.createElement("div");
    progressWrap.id = "export-progress-wrap";
    progressWrap.style.cssText =
      "display:none;width:100%;height:8px;border-radius:999px;background:rgba(255,255,255,0.14);overflow:hidden;margin-top:8px;";
    progressBar = document.createElement("div");
    progressBar.id = "export-progress-bar";
    progressBar.style.cssText =
      "width:0%;height:100%;background:#f5b700;transition:width 120ms linear;";
    progressWrap.appendChild(progressBar);
    exportStatus.insertAdjacentElement("afterend", progressWrap);
  }
}

function updatePanLabel() {
  if (!panValueLabel) return;
  if (panX === 0) panValueLabel.textContent = "وسط (0%)";
  else if (panX < 0) panValueLabel.textContent = `يسار (${panX}%)`;
  else panValueLabel.textContent = `يمين (+${panX}%)`;
}

function setExportProgress(percent, text = "") {
  if (exportStatus && text) exportStatus.textContent = text;
  if (!progressWrap || !progressBar) return;
  if (percent === null) {
    progressWrap.style.display = "none";
    progressBar.style.width = "0%";
    return;
  }
  const clamped = Math.max(0, Math.min(100, percent));
  progressWrap.style.display = "block";
  progressBar.style.width = `${clamped.toFixed(0)}%`;
}

// ✅ يحفظ اختيار الجودة مع باقي التفضيلات
function savePrefs() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        activeFilter,
        activeRatio,
        speedIndex,
        panX,
        activeExportQuality,
        muted: Boolean(localPreview?.muted),
      })
    );
  } catch {}
}

function loadPrefs() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const prefs = JSON.parse(raw);
    if (prefs.activeFilter && FILTERS[prefs.activeFilter]) activeFilter = prefs.activeFilter;
    if (["original", "9/16", "1/1", "16/9"].includes(prefs.activeRatio)) activeRatio = prefs.activeRatio;
    if (typeof prefs.speedIndex === "number" && speeds[prefs.speedIndex]) speedIndex = prefs.speedIndex;
    if (typeof prefs.panX === "number") panX = Math.max(-100, Math.min(100, prefs.panX));
    if (prefs.activeExportQuality && EXPORT_QUALITY_PRESETS[prefs.activeExportQuality]) {
      activeExportQuality = prefs.activeExportQuality;
    }
    if (localPreview && typeof prefs.muted === "boolean") localPreview.muted = prefs.muted;
  } catch {}
}

function syncChipStates() {
  const showRatio = isComparing ? "original" : activeRatio;
  const showFilter = isComparing ? "none" : activeFilter;
  document.querySelectorAll("#ratio-chips .chip").forEach((c) => {
    const on = c.dataset.ratio === showRatio;
    c.classList.toggle("active", on);
    c.setAttribute("aria-pressed", String(on));
  });
  document.querySelectorAll("#filter-chips .chip").forEach((c) => {
    const on = c.dataset.filter === showFilter;
    c.classList.toggle("active", on);
    c.setAttribute("aria-pressed", String(on));
  });
  if (autoEnhanceBtn) {
    const autoOn = !isComparing && activeFilter === "auto" && activeRatio === "9/16";
    autoEnhanceBtn.classList.toggle("is-active", autoOn);
    autoEnhanceBtn.textContent = autoOn
      ? "تم تفعيل تحسين ألترا كريستال (9:16)"
      : "✨ تحسين تلقائي خارق (ألوان 4K + حدة + تباين)";
  }
  if (panSlider) panSlider.value = String(panX);
  updatePanLabel();
  if (speedBtn) speedBtn.textContent = `السرعة: ${speeds[speedIndex]}x`;
  if (muteBtn && localPreview) {
    muteBtn.textContent = localPreview.muted ? "تفعيل الصوت" : "كتم الصوت";
  }
  syncQualityButtons();
}

function applyVisuals() {
  if (!localPreview) return;
  if (isComparing) {
    localPreview.style.transform = "none";
    localPreview.style.filter = "none";
    localPreview.style.objectFit = "contain";
    localPreview.style.objectPosition = "50% 50%";
    if (previewShell) previewShell.style.aspectRatio = "auto";
    syncChipStates();
    return;
  }
  const scaleX = flipped ? -1 : 1;
  const posX = 50 - panX * 0.5;
  localPreview.style.transform = `rotate(${rotation}deg) scaleX(${scaleX})`;
  // ✅ ألوان + شحذ حقيقي في المعاينة
  localPreview.style.filter = buildFilterString(activeFilter);
  localPreview.style.objectFit = activeRatio === "original" ? "contain" : "cover";
  localPreview.style.objectPosition = `${posX}% 50%`;
  if (previewShell) {
    const rot90 = rotation % 180 !== 0;
    if (activeRatio === "original") {
      const vw = localPreview.videoWidth;
      const vh = localPreview.videoHeight;
      previewShell.style.aspectRatio =
        rot90 && vw && vh ? `${vh} / ${vw}` : "auto";
    } else if (rot90) {
      const [a, b] = activeRatio.split("/");
      previewShell.style.aspectRatio = `${b} / ${a}`;
    } else {
      previewShell.style.aspectRatio = activeRatio;
    }
  }
  syncChipStates();
}

function resetEdits() {
  rotation = 0;
  flipped = false;
  speedIndex = 1;
  activeFilter = "none";
  activeRatio = "original";
  panX = 0;
  isComparing = false;
  trimActive = false;
  if (localPreview) {
    localPreview.playbackRate = 1;
    localPreview.muted = false;
  }
  if (speedBtn) speedBtn.textContent = "السرعة: 1x";
  if (muteBtn) muteBtn.textContent = "كتم الصوت";
  if (compareBtn) compareBtn.textContent = "مقارنة قبل التعديل";
  setExportProgress(null, "");
  savePrefs();
  applyVisuals();
}

function loadIntoStudio(src, isObjectUrl = false, fromExtractor = false, sourceFile = null) {
  currentSourceFile = sourceFile;
  if (!localPreview) return;
  ensureExtraControls();
  loadPrefs();
  if (activeObjectUrl) {
    URL.revokeObjectURL(activeObjectUrl);
    activeObjectUrl = null;
  }
  if (isObjectUrl) activeObjectUrl = src;
  loadedFromExtractor = Boolean(fromExtractor && !isObjectUrl);
  sourceBadge?.classList.toggle("hidden", !loadedFromExtractor);
  localPreview.pause();
  localPreview.removeAttribute("src");
  localPreview.removeAttribute("crossOrigin");
  localPreview.src = src;
  localPreview.load();
  localPreview.playbackRate = speeds[speedIndex];
  setExportProgress(null, "");
  applyVisuals();
  studioWorkspace?.classList.remove("hidden");
}

localPreview?.addEventListener("loadedmetadata", () => {
  const dur = Number(localPreview.duration || 0);
  const info = document.getElementById("source-info");
  if (info && localPreview.videoWidth) {
    const w = localPreview.videoWidth, h = localPreview.videoHeight;
    const low = Math.min(w, h) < 720;
    info.textContent = `المصدر: ${w}×${h} • ${dur ? dur.toFixed(1) : "?"} ثانية` +
      (low ? " — دقة المصدر منخفضة؛ التحسين سيرفع الحدة والمظهر لكنه لا يخلق تفاصيل غير موجودة. لأفضل نتيجة استخدم أصلًا 1080p أو أعلى." : " — دقة جيدة للتصيير بجودة المنصات.");
  }
  if (trimStartInput) trimStartInput.value = "0";
  if (trimEndInput) {
    trimEndInput.value = dur ? dur.toFixed(1) : "0";
    trimEndInput.max = dur ? dur.toFixed(1) : "0";
  }
});

localPreview?.addEventListener("timeupdate", () => {
  if (!trimActive) return;
  const start = parseFloat(trimStartInput?.value || "0") || 0;
  const end = parseFloat(trimEndInput?.value || "0") || localPreview.duration;
  if (end > start && localPreview.currentTime >= end) {
    localPreview.pause();
    localPreview.currentTime = start;
    trimActive = false;
  }
});

localPreview?.addEventListener("error", () => {
  if (localPreview.getAttribute("src") && exportStatus) {
    exportStatus.textContent = "تعذر تشغيل هذا الفيديو في المتصفح؛ جرّب MP4 أو WebM.";
  }
});

localFileInput?.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  e.target.value = "";
  if (!file) return;
  const looksVideo =
    (file.type && file.type.startsWith("video/")) ||
    /\.(mp4|mov|webm|m4v)$/i.test(file.name || "");
  if (!looksVideo) {
    if (exportStatus) exportStatus.textContent = "اختر ملف فيديو (MP4 / MOV / WebM).";
    studioWorkspace?.classList.remove("hidden");
    return;
  }
  if (file.size > MAX_LOCAL_FILE_BYTES) {
    if (exportStatus) {
      exportStatus.textContent =
        "الملف أكبر من " + Math.round(MAX_LOCAL_FILE_BYTES / 1024 / 1024) +
        "MB؛ قصّه أو خفّض جودته أولاً حتى لا ينهار المتصفح.";
    }
    studioWorkspace?.classList.remove("hidden");
    return;
  }
  loadIntoStudio(URL.createObjectURL(file), true, false, file);
});

autoEnhanceBtn?.addEventListener("click", () => {
  isComparing = false;
  activeFilter = "auto";
  activeRatio = "9/16";
  if (compareBtn) compareBtn.textContent = "مقارنة قبل التعديل";
  savePrefs();
  applyVisuals();
});

rotateBtn?.addEventListener("click", () => {
  rotation = (rotation + 90) % 360;
  applyVisuals();
});

flipBtn?.addEventListener("click", () => {
  flipped = !flipped;
  applyVisuals();
});

muteBtn?.addEventListener("click", () => {
  if (!localPreview) return;
  localPreview.muted = !localPreview.muted;
  muteBtn.textContent = localPreview.muted ? "تفعيل الصوت" : "كتم الصوت";
  savePrefs();
});

speedBtn?.addEventListener("click", () => {
  if (!localPreview) return;
  speedIndex = (speedIndex + 1) % speeds.length;
  const s = speeds[speedIndex];
  localPreview.playbackRate = s;
  speedBtn.textContent = `السرعة: ${s}x`;
  savePrefs();
});

document.querySelectorAll("#ratio-chips .chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    isComparing = false;
    if (compareBtn) compareBtn.textContent = "مقارنة قبل التعديل";
    activeRatio = chip.dataset.ratio || "original";
    document.querySelectorAll("#platform-chips .chip").forEach((c) => { c.classList.remove("active"); c.setAttribute("aria-pressed", "false"); });
    savePrefs();
    applyVisuals();
  });
});

document.querySelectorAll("#filter-chips .chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    isComparing = false;
    if (compareBtn) compareBtn.textContent = "مقارنة قبل التعديل";
    activeFilter = chip.dataset.filter || "none";
    savePrefs();
    applyVisuals();
  });
});

document.querySelectorAll("#platform-chips .chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    isComparing = false;
    if (compareBtn) compareBtn.textContent = "مقارنة قبل التعديل";
    activeRatio = "9/16";
    activeFilter = "auto";
    activeExportQuality = "1080-high";
    document.querySelectorAll("#platform-chips .chip").forEach((c) => {
      const on = c === chip;
      c.classList.toggle("active", on);
      c.setAttribute("aria-pressed", String(on));
    });
    syncQualityButtons();
    savePrefs();
    applyVisuals();
    const names = { tiktok: "تيك توك", snapchat: "سناب شات", instagram: "إنستغرام ريلز" };
    if (exportStatus) {
      exportStatus.textContent = `إعداد ${names[chip.dataset.platform] || "المنصة"} جاهز: 9:16 • 1080p عالي • تحسين تلقائي. اضغط التصيير السحابي بجودة المنصات.`;
    }
  });
});

previewTrimBtn?.addEventListener("click", () => {
  if (!localPreview) return;
  const duration = Number(localPreview.duration || 0);
  const start = Math.max(0, parseFloat(trimStartInput?.value || "0") || 0);
  const rawEnd = parseFloat(trimEndInput?.value || "0") || 0;
  const end = rawEnd > 0 ? rawEnd : duration;
  if ((duration && start >= duration) || end <= start) {
    if (exportStatus) {
      exportStatus.textContent = "تحقق من القص: البداية قبل النهاية وداخل مدة الفيديو.";
    }
    return;
  }
  trimActive = true;
  localPreview.currentTime = start;
  localPreview.play().catch(() => {});
});

compareBtn?.addEventListener("click", () => {
  isComparing = !isComparing;
  compareBtn.textContent = isComparing ? "العودة بعد التعديل" : "مقارنة قبل التعديل";
  applyVisuals();
});

resetBtn?.addEventListener("click", resetEdits);

// ---------- التصيير السحابي عبر a-studio-worker (Render) ----------
async function cloudRender() {
  if (isCloudRendering || isExporting) return;
  if (!currentUser || !supabaseClient) {
    if (exportStatus) exportStatus.textContent = "التصيير السحابي للمسجلين فقط؛ سجّل دخولك أولاً أو استخدم التصدير المحلي.";
    return;
  }
  const useExtractorUrl = loadedFromExtractor && isSafeMediaUrl(currentExtractedUrl);
  if (!useExtractorUrl && !currentSourceFile) {
    if (exportStatus) exportStatus.textContent = "حمّل فيديو في الاستوديو أولاً (ملف محلي أو من رابط).";
    return;
  }
  if (!useExtractorUrl && currentSourceFile.size > WORKER_MAX_INPUT_BYTES) {
    if (exportStatus) exportStatus.textContent = "الملف أكبر من 35MB، وهو حد إدخال الخادم؛ قصّه أو استخدم التصدير المحلي.";
    return;
  }
  const cloudCount = sessionExports.filter((i) => i.isCloud).length;
  if (cloudCount >= MAX_SAVED_CLIPS) {
    if (exportStatus) exportStatus.textContent = "وصلت مقاطعك السحابية إلى الحد (" + MAX_SAVED_CLIPS + ")؛ احذف مقطعاً أولاً.";
    return;
  }
  isCloudRendering = true;
  if (cloudRenderBtn) cloudRenderBtn.disabled = true;
  let uploadedSourcePath = "";
  try {
    const { data: sessionData } = await supabaseClient.auth.getSession();
    const token = sessionData?.session?.access_token;
    if (!token) throw new Error("انتهت الجلسة؛ سجّل دخولك من جديد.");
    let storagePath = "";
    if (!useExtractorUrl) {
      setExportProgress(10, "جارٍ رفع المصدر إلى حسابك السحابي...");
      uploadedSourcePath = `${currentUser.id}/source-${Date.now()}-${safeFilename(currentSourceFile.name)}`;
      const { error: upErr } = await supabaseClient.storage
        .from("user-clips")
        .upload(uploadedSourcePath, currentSourceFile, {
          contentType: currentSourceFile.type || "video/mp4",
          upsert: false,
        });
      if (upErr) throw new Error("تعذر رفع المصدر: " + (upErr.message || "خطأ"));
      storagePath = uploadedSourcePath;
    }
    const duration = Number(localPreview?.duration || 0);
    const trimStart = Math.max(0, parseFloat(trimStartInput?.value || "0") || 0);
    let trimEnd = parseFloat(trimEndInput?.value || "0") || 0;
    if (duration && trimEnd >= duration) trimEnd = 0; // حتى النهاية
    if (trimEnd > 0 && trimEnd <= trimStart) throw new Error("تحقق من القص: البداية قبل النهاية.");
    setExportProgress(30, "جارٍ التصيير على الخادم... قد يستغرق أول طلب دقيقة لإيقاظ الخادم المجاني.");
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 9 * 60 * 1000);
    let res;
    try {
      res = await fetch(WORKER_URL + "/api/render", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "text/event-stream",
          Authorization: "Bearer " + token,
        },
        body: JSON.stringify({
          ...(useExtractorUrl ? { sourceUrl: currentExtractedUrl } : { storagePath }),
          trimStart,
          trimEnd,
          speed: speeds[speedIndex],
          muted: Boolean(localPreview?.muted),
          flipped,
          panX,
          rotation,
          ratio: activeRatio,
          filter: activeFilter,
          quality: activeExportQuality,
          filename: "a-studio-cloud.mp4",
        }),
        signal: controller.signal,
      });
    } finally {
      clearTimeout(timeout);
    }
    let data = {};
    const ctype = res.headers.get("content-type") || "";
    if (ctype.includes("text/event-stream") && res.body) {
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buf = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        buf += decoder.decode(value, { stream: true });
        let idx;
        while ((idx = buf.indexOf("\n\n")) >= 0) {
          const chunk = buf.slice(0, idx); buf = buf.slice(idx + 2);
          const line = chunk.split("\n").find((l) => l.startsWith("data:"));
          if (!line) continue;
          let ev; try { ev = JSON.parse(line.slice(5).trim()); } catch { continue; }
          if (ev.type === "progress") {
            const stages = { downloading: "جارٍ جلب المصدر", rendering: "جارٍ التصيير على الخادم", saving: "جارٍ حفظ الناتج" };
            setExportProgress(ev.percent, `${stages[ev.stage] || "جارٍ العمل"}... ${ev.percent}%`);
          } else if (ev.type === "done") {
            data = ev;
          } else if (ev.type === "error") {
            throw new Error(ev.error || "فشل التصيير السحابي.");
          }
        }
      }
    } else {
      data = await res.json().catch(() => ({}));
    }
    if (!data.clip) {
      throw new Error(data.error || "انقطع الاتصال بخادم التصيير قبل الاكتمال؛ أعد المحاولة، وإذا تكرر جرّب مقطعًا أقصر.");
    }
    setExportProgress(100, "تم التصيير السحابي وحُفظ الناتج في مقاطعك السحابية ✅");
    await loadSavedExports();
  } catch (err) {
    const msg = err?.name === "AbortError"
      ? "انتهت مهلة التصيير؛ جرّب مقطعاً أقصر أو أعد المحاولة."
      : (err?.message || "خطأ غير متوقع");
    setExportProgress(null, "تعذر التصيير السحابي: " + msg);
  } finally {
    if (uploadedSourcePath) {
      // المصدر المؤقت لا يُحتسب مقطعاً؛ حذفه يحرر الحصة.
      supabaseClient.storage.from("user-clips").remove([uploadedSourcePath]).catch(() => {});
    }
    isCloudRendering = false;
    if (cloudRenderBtn) cloudRenderBtn.disabled = false;
  }
}

// ---------- التصدير المحلي (Canvas + MediaRecorder بجودة فائقة) ----------
function getCanvasSize(vw, vh, ratio, quality = activeExportQuality) {
  const preset = EXPORT_QUALITY_PRESETS[quality] || EXPORT_QUALITY_PRESETS["1080-high"];
  const srcW = vw || 1920;
  const srcH = vh || 1080;
  // الجودة تعني أبعاد إطار 16:9 الهدف (مثلًا 720p = 1280×720)،
  // وتُقلب للأبعاد العمودية. لا نكبّر فوق دقة المصدر.
  let targetW = preset.targetW;
  let targetH = preset.targetH;
  if (ratio === "9/16") {
    targetW = preset.targetH;
    targetH = preset.targetW;
  } else if (ratio === "1/1") {
    targetW = targetH = preset.targetH;
  }
  let w;
  let h;
  if (ratio === "original") {
    const scale = Math.min(1, targetW / srcW, targetH / srcH);
    // للمصدر العمودي نسمح بقلب صندوق الهدف حتى لا يُصغّر بلا داعٍ.
    const swappedScale = Math.min(1, targetH / srcW, targetW / srcH);
    const use = srcH > srcW ? Math.max(scale, swappedScale) : scale;
    w = Math.round(srcW * use);
    h = Math.round(srcH * use);
  } else {
    const ratioValue = targetW / targetH;
    // أكبر إطار بالنسبة المطلوبة داخل المصدر، ثم حد الجودة.
    let cropW = srcW;
    let cropH = Math.round(srcW / ratioValue);
    if (cropH > srcH) {
      cropH = srcH;
      cropW = Math.round(srcH * ratioValue);
    }
    const scale = Math.min(1, targetW / cropW, targetH / cropH);
    w = Math.round(cropW * scale);
    h = Math.round(cropH * scale);
  }
  w = Math.max(2, w % 2 === 0 ? w : w - 1);
  h = Math.max(2, h % 2 === 0 ? h : h - 1);
  return { w, h };
}

function getSupportedMimeType() {
  const candidates = [
    "video/mp4;codecs=avc1.640028,mp4a.40.2",
    "video/mp4;codecs=avc1.42E01E,mp4a.40.2",
    "video/mp4;codecs=h264,aac",
    "video/mp4",
    "video/webm;codecs=vp9,opus",
    "video/webm;codecs=vp8,opus",
    "video/webm",
  ];
  return candidates.find((t) => window.MediaRecorder?.isTypeSupported?.(t)) || "";
}

// ✅ دالة التسجيل المحصنة — لا تسقط أبداً إلى ضغط المتصفح الضعيف
function createRecorder(stream, preferredMimeType, videoBitsPerSecond = 35_000_000, audioBitsPerSecond = 320_000) {
  const mime = preferredMimeType || "video/webm;codecs=vp9,opus";
  try {
    const recorder = new MediaRecorder(stream, {
      mimeType: mime,
      videoBitsPerSecond: videoBitsPerSecond,
      audioBitsPerSecond: audioBitsPerSecond,
    });
    return { recorder, mimeType: recorder.mimeType || mime };
  } catch (e1) {
    console.warn("تراجع لخيار آمن مع الحفاظ على البت ريت:", e1);
  }
  try {
    const recorder = new MediaRecorder(stream, {
      videoBitsPerSecond: videoBitsPerSecond,
      audioBitsPerSecond: Math.min(audioBitsPerSecond, 192_000),
    });
    return { recorder, mimeType: recorder.mimeType || "video/webm" };
  } catch (e2) {
    const recorder = new MediaRecorder(stream);
    return { recorder, mimeType: recorder.mimeType || "video/webm" };
  }
}

exportBtn?.addEventListener("click", async () => {
  if (isExporting || !localPreview?.src) return;
  ensureExtraControls();
  if (loadedFromExtractor) {
    if (exportStatus) {
      exportStatus.textContent =
        "هذا الرابط الخارجي لا يسمح بالتصدير المباشر (CORS). حمّل الفيديو أولاً ثم ارفعه عبر «اختيار ملف».";
    }
    return;
  }
  if (!("MediaRecorder" in window)) {
    if (exportStatus) exportStatus.textContent = "متصفحك لا يدعم التصدير المباشر عبر MediaRecorder.";
    return;
  }
  const vw = localPreview.videoWidth;
  const vh = localPreview.videoHeight;
  if (!vw || !vh) {
    if (exportStatus) exportStatus.textContent = "انتظر حتى يكتمل تحميل الفيديو ثم أعد المحاولة.";
    return;
  }

  const duration = Number(localPreview.duration || 0);
  const start = Math.max(0, parseFloat(trimStartInput?.value || "0") || 0);
  const rawEnd = parseFloat(trimEndInput?.value || "0") || 0;
  const end = rawEnd > 0 ? rawEnd : duration;
  if (!duration || start >= duration || end <= start || end > duration + 0.05) {
    if (exportStatus) {
      exportStatus.textContent =
        "تحقق من القص الزمني: البداية قبل النهاية، وكلاهما داخل مدة الفيديو (" +
        duration.toFixed(1) + " ث).";
    }
    return;
  }
  const span = end - start;

  const preset = EXPORT_QUALITY_PRESETS[activeExportQuality] || EXPORT_QUALITY_PRESETS["1080-high"];
  const rot90Export = rotation % 180 !== 0;
  const { w, h } = getCanvasSize(
    rot90Export ? vh : vw,
    rot90Export ? vw : vh,
    activeRatio,
    activeExportQuality
  );
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  // ✅ سياق متسارع متجاوز لمزامنة الشاشة البطيئة
  const ctx = canvas.getContext("2d", { alpha: false, desynchronized: true });

  if (!ctx || typeof canvas.captureStream !== "function") {
    if (exportStatus) exportStatus.textContent = "متصفحك لا يدعم التقاط إطارات Canvas للتصدير.";
    return;
  }

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  const canvasStream = canvas.captureStream(preset.fps || 60);

  let audioTracks = [];
  let capturedStream = null;
  let audioWarning = "";
  if (!localPreview.muted && typeof localPreview.captureStream === "function") {
    try {
      capturedStream = localPreview.captureStream();
      audioTracks = capturedStream.getAudioTracks();
      if (audioTracks.length === 0) {
        audioWarning = " (تنبيه: خرج الملف بدون صوت بسبب قيود captureStream في المتصفح)";
      }
    } catch {
      audioTracks = [];
      audioWarning = " (تنبيه: تعذر التقاط مسار الصوت في المتصفح)";
    }
  }

  const combinedStream = new MediaStream([
    ...canvasStream.getVideoTracks(),
    ...audioTracks,
  ]);

  let recorder;
  let usedMimeType = "";
  try {
    const created = createRecorder(
      combinedStream,
      getSupportedMimeType(),
      preset.videoBitsPerSecond,
      preset.audioBitsPerSecond
    );
    recorder = created.recorder;
    usedMimeType = created.mimeType;
  } catch {
    if (exportStatus) {
      exportStatus.textContent =
        "تعذر تصدير هذا الرابط مباشرة بسبب قيود CORS. نزّل الفيديو ثم ارفعه في الاستوديو المحلي.";
    }
    return;
  }

  const chunks = [];
  let finalized = false;
  let cancelledByUser = false;
  let rafId = null;

  function stopTracks() {
    canvasStream.getTracks().forEach((t) => t.stop());
    capturedStream?.getTracks().forEach((t) => t.stop());
  }

  async function finishExport(errorMsg = "") {
    if (finalized) return;
    finalized = true;
    if (rafId) cancelAnimationFrame(rafId);
    stopTracks();
    isExporting = false;
    cancelCurrentExport = null;
    if (exportBtn) exportBtn.disabled = false;
    cancelExportBtn?.classList.add("hidden");

    if (cancelledByUser) {
      setExportProgress(null, "تم إلغاء التصدير المحلي ولم يتم تنزيل الملف.");
      return;
    }

    const blob = new Blob(chunks, { type: usedMimeType || "video/webm" });
    if (errorMsg || blob.size === 0) {
      setExportProgress(
        null,
        errorMsg ||
          "خرج الملف فارغاً (0 بايت)؛ غالباً بسبب قيود CORS على الرابط الخارجي. نزّل الفيديو ثم ارفعه في الاستوديو المحلي."
      );
      return;
    }

    const ext = usedMimeType.includes("mp4") ? "mp4" : "webm";
    const sizeMB = (blob.size / (1024 * 1024)).toFixed(1);
    const filename = `a-studio-${activeExportQuality}.${ext}`;
    await addToExportsVault(blob, filename, `تصدير ${preset.label} (${sizeMB}MB)`);
    const destText = currentUser ? "السحابة ومقاطعي المحفوظة" : "خانة «مقاطعي المحفوظة»";
    setExportProgress(
      100,
      `تم التصدير بجودة ${preset.label} — حجم الملف ${sizeMB}MB — أُضيف إلى ${destText}.${audioWarning}`
    );
    setTimeout(() => {
      if (!isExporting && progressWrap && progressBar) {
        progressWrap.style.display = "none";
        progressBar.style.width = "0%";
      }
    }, 1600);
  }

  cancelCurrentExport = () => {
    if (!isExporting || finalized) return;
    cancelledByUser = true;
    localPreview.pause();
    if (recorder.state !== "inactive") {
      try {
        recorder.stop();
      } catch {
        finishExport("تم إلغاء التصدير المحلي.");
      }
    } else {
      finishExport("تم إلغاء التصدير المحلي.");
    }
  };

  recorder.ondataavailable = (ev) => {
    if (ev.data && ev.data.size > 0) chunks.push(ev.data);
  };
  recorder.onerror = () => finishExport("حدث خطأ أثناء التسجيل المحلي؛ جرّب رفع ملف فيديو من جهازك مباشرة.");
  recorder.onstop = () => finishExport();

  isExporting = true;
  isComparing = false;
  trimActive = false;
  applyVisuals();

  if (exportBtn) exportBtn.disabled = true;
  cancelExportBtn?.classList.remove("hidden");

  const longNote = span > 60 ? " (مقطع طويل — يمكنك الإلغاء بأي وقت)" : "";
  setExportProgress(
    0,
    `جارٍ التصدير بجودة ${preset.label} (0%) — متبقي ~${(span / (speeds[speedIndex] || 1)).toFixed(1)} ث${longNote}`
  );

  function drawFrame() {
    ctx.save();
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, w, h);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    // ✅ ألوان + شحذ حقيقي في إطار التصدير
    ctx.filter = buildFilterString(activeFilter);
    ctx.translate(w / 2, h / 2);
    ctx.rotate((rotation * Math.PI) / 180);
    ctx.scale(flipped ? -1 : 1, 1);

    const rot90 = rotation % 180 !== 0;
    const targetW = rot90 ? h : w;
    const targetH = rot90 ? w : h;
    const scale =
      activeRatio === "original"
        ? Math.min(targetW / vw, targetH / vh)
        : Math.max(targetW / vw, targetH / vh);
    const dw = vw * scale;
    const dh = vh * scale;

    const maxShiftX = Math.max(0, (dw - targetW) / 2);
    const shiftX = (panX / 100) * maxShiftX;

    ctx.drawImage(localPreview, -dw / 2 - shiftX, -dh / 2, dw, dh);
    ctx.restore();
  }

  // ✅ حلقة الرسم السريعة: ترسم فقط عند وصول إطار جديد من كرت الشاشة
  function loop() {
    if (!isExporting || finalized) return;
    try {
      drawFrame();
    } catch {
      localPreview.pause();
      if (recorder.state !== "inactive") recorder.stop();
      finishExport("تعذر قراءة إطارات الفيديو للـ Canvas بسبب قيود CORS. نزّل الفيديو ثم ارفعه محلياً.");
      return;
    }

    const elapsed = Math.max(0, Math.min(span, localPreview.currentTime - start));
    const pct = (elapsed / span) * 100;
    const rem = Math.max(0, (end - localPreview.currentTime) / (speeds[speedIndex] || 1));
    setExportProgress(
      pct,
      `جارٍ الرندر بجودة ${preset.label} (${pct.toFixed(0)}%) — متبقي ~${rem.toFixed(1)} ث`
    );

    if (localPreview.currentTime >= end || localPreview.ended) {
      localPreview.pause();
      if (recorder.state !== "inactive") recorder.stop();
      return;
    }

    if (typeof localPreview.requestVideoFrameCallback === "function") {
      rafId = localPreview.requestVideoFrameCallback(loop);
    } else {
      rafId = requestAnimationFrame(loop);
    }
  }

  try {
    if (Math.abs(localPreview.currentTime - start) > 0.05) {
      localPreview.currentTime = start;
      await new Promise((resolve) => {
        const onSeeked = () => {
          clearTimeout(timer);
          resolve();
        };
        const timer = setTimeout(resolve, 1500);
        localPreview.addEventListener("seeked", onSeeked, { once: true });
      });
    }
    localPreview.playbackRate = speeds[speedIndex];
    recorder.start(100);
    await localPreview.play();
    loop();
  } catch {
    if (recorder.state !== "inactive") recorder.stop();
    finishExport("تعذر التصدير المباشر من رابط خارجي. نزّل الفيديو أولاً ثم ارفعه في الاستوديو المحلي.");
  }
});

// ---------- الإقلاع: جهّز الشحذ + اربط الأزرار + حمّل الحساب ----------
window.addEventListener("DOMContentLoaded", async () => {
  ensureSharpenSvg();
  SHARPEN_OK = isSharpenSupported();
  bindQualityChips();
  await initSupabaseAuth();
  await loadSavedExports();
});

// ---------- Service Worker + إشعار التحديث التلقائي ----------
if ("serviceWorker" in navigator) {
  const hadController = Boolean(navigator.serviceWorker.controller);
  navigator.serviceWorker.register("./sw.js").catch(() => {});

  // ✅ تنبيه ذهبي يظهر عند كل نسخة جديدة تنشرها
  navigator.serviceWorker.addEventListener("message", (event) => {
    if (hadController && event.data && event.data.type === "SW_UPDATED") {
      const note = document.createElement("div");
      note.style.cssText =
        "position:fixed;bottom:18px;left:50%;transform:translateX(-50%);" +
        "background:linear-gradient(135deg,#f5b700,#ffca28);color:#14171c;" +
        "font-weight:800;padding:12px 20px;border-radius:14px;z-index:9999;" +
        "box-shadow:0 10px 30px rgba(0,0,0,.45);font-size:.9rem;text-align:center;";
      note.textContent =
        "✨ تم تحديث A Studio (" + event.data.version + ") — أعد تحميل الصفحة لاستلام الجديد";
      document.body.appendChild(note);
      setTimeout(() => note.remove(), 7000);
    }
  });
}
