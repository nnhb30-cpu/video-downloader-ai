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

function updateAuthUI() {
  if (!authStatusEl) return;
  if (currentUser) {
    authStatusEl.textContent = `سحابي: ${currentUser.email}`;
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
  });
}

async function dbPutClip(record) {
  const db = await openClipsDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(DB_STORE, "readwrite");
    tx.objectStore(DB_STORE).put(record);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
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
      resolve(list);
    };
    req.onerror = () => reject(req.error);
  });
}

async function dbDeleteClip(id) {
  const db = await openClipsDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(DB_STORE, "readwrite");
    tx.objectStore(DB_STORE).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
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
    .order("created_at", { ascending: false })
    .limit(MAX_SAVED_CLIPS);
  if (error) throw error;
  return await Promise.all(
    (data || []).map(async (row) => {
      // ✅ رابط موقّع صالح 7 أيام بدل ساعة — الفيديوهات لم تعد تنكسر
      const { data: signed } = await supabaseClient.storage
        .from(CLIPS_BUCKET)
        .createSignedUrl(row.storage_path, 604800);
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
  if (item.storagePath) {
    await supabaseClient.storage.from(CLIPS_BUCKET).remove([item.storagePath]);
  }
  const { error } = await supabaseClient.from("clips").delete().eq("id", item.id);
  if (error) throw error;
}

function switchTab(target) {
  const isDownloader = target === "downloader";
  tabDownloader?.classList.toggle("active", isDownloader);
  tabStudio?.classList.toggle("active", !isDownloader);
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

form?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const url = readLink(urlInput.value);
  if (!url) return;
  urlInput.value = url;
  statusEl.textContent = "جارٍ جلب الفيديو بأعلى دقة متوفرة...";
  resultEl.classList.add("hidden");
  updateQualityBadge("");
  previewEl.removeAttribute("src");
  previewEl.load();

  // عند اكتمال تحميل المعاينة: اقرأ الدقة الفعلية من الفيديو نفسه
  previewEl.addEventListener(
    "loadedmetadata",
    () => {
      if (previewEl.videoWidth) {
        updateQualityBadge(
          "🎞️ الدقة الفعلية المسحوبة: " + previewEl.videoWidth + "×" + previewEl.videoHeight
        );
      }
    },
    { once: true }
  );

  try {
    const res = await fetch("/api/extract", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      statusEl.textContent = data.error || "تعذر جلب الفيديو من الخادم.";
      return;
    }
    const videoUrl = data.url || data.previewUrl || data.downloadUrl || "";
    if (!videoUrl) {
      statusEl.textContent = "لم يتم العثور على رابط تشغيل صالح.";
      return;
    }
    currentExtractedUrl = videoUrl;
    statusEl.textContent = "";
    titleEl.textContent = data.title || "معاينة الفيديو";
    previewEl.src = videoUrl;
    previewEl.load();
    downloadLink.href = videoUrl;
    const filename = data.filename || "a-studio-video.mp4";
    downloadLink.setAttribute("download", filename);
    resultEl.classList.remove("hidden");
    // إذا الخادم أرسل معلومات الدقة، اعرضها فوراً
    if (data.quality || data.resolution) {
      updateQualityBadge("🎞️ الدقة من الخادم: " + (data.quality || data.resolution));
    }
    try {
      const blobRes = await fetch(videoUrl);
      if (blobRes.ok) {
        const blob = await blobRes.blob();
        if (blob.size > 0) await addToExportsVault(blob, filename, "جلب من رابط");
      }
    } catch {}
  } catch {
    statusEl.textContent = "حدث خطأ في الاتصال بالخادم.";
  }
});

sendToStudioBtn?.addEventListener("click", () => {
  if (!currentExtractedUrl) return;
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
  let cloudItems = [];
  let localItems = [];
  // ✅ الإصلاح: لم نعد نرجع مبكراً بعد السحابة — كان يخفي المقاطع المحلية
  //    بعد كل تحديث! الآن نجلب السحابة والمحلي معاً وندمجهما.
  if (currentUser && supabaseClient) {
    try {
      cloudItems = await fetchCloudClips();
    } catch {
      if (exportStatus) {
        exportStatus.textContent = "تعذر تحميل المقاطع السحابية؛ تم عرض المقاطع المحلية.";
      }
    }
  }
  try {
    const records = await dbGetAllClips();
    localItems = records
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
    localItems = [];
  }
  const seen = new Set();
  sessionExports = [...cloudItems, ...localItems]
    .filter((item) => {
      if (seen.has(item.id)) return false; // منع التكرار
      seen.add(item.id);
      return true;
    })
    .sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0))
    .slice(0, MAX_SAVED_CLIPS);
  renderExportsVault();
}

async function saveBlobToIosGallery(blobOrUrl, filename) {
  if (isSharingExport) return "busy";
  isSharingExport = true;
  try {
    let blob = blobOrUrl;
    if (typeof blobOrUrl === "string") {
      const res = await fetch(blobOrUrl);
      blob = await res.blob();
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
  if (currentUser && supabaseClient) {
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
    vid.src = item.url;
    vid.controls = true;
    vid.playsInline = true;
    vid.style.cssText = "width:92px;height:140px;object-fit:cover;border-radius:10px;background:#000;";
    const badgeText = item.isCloud ? "سحابي (معزول)" : "محلي";
    const meta = document.createElement("div");
    meta.innerHTML = `
      <div style="font-weight:700;">${item.filename}</div>
      <div style="font-size:0.82rem;color:#a6b0bf;margin-top:4px;">${item.sourceLabel} • ${badgeText}</div>
    `;
    info.append(vid, meta);
    const actions = document.createElement("div");
    actions.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;";
    const saveBtn = document.createElement("button");
    saveBtn.type = "button";
    saveBtn.className = "btn-primary";
    saveBtn.textContent = "حفظ في الاستوديو";
    saveBtn.addEventListener("click", async () => {
      const target = item.blob || item.url;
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
    const dlLink = document.createElement("a");
    dlLink.href = item.url;
    dlLink.download = item.filename;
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
  cool: "contrast(1.16) saturate(1.10) brightness(1.02) hue-rotate(190deg)",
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
// ✅ وضع تعبئة المقاسات المختلفة: blur = ضبابية خلفية (الإطار كامل بدون قص)
let cropMode = "blur";
let panX = 0;
let isComparing = false;
let trimActive = false;
let activeObjectUrl = null;
let isExporting = false;
let loadedFromExtractor = false;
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
    label: "4K ألترا 💎", maxSide: 3840, fps: 60,
    videoBitsPerSecond: 35_000_000, audioBitsPerSecond: 320_000,
    speedNote: "أبطأ — أقصى نقاء سينمائي",
  },
  "1080-high": {
    label: "1080p عالي ✨", maxSide: 1920, fps: 60,
    videoBitsPerSecond: 20_000_000, audioBitsPerSecond: 256_000,
    speedNote: "موصى به — توازن مثالي",
  },
  "720-med": {
    label: "720p متوسط ⚡", maxSide: 1280, fps: 30,
    videoBitsPerSecond: 8_000_000, audioBitsPerSecond: 192_000,
    speedNote: "سريع — حجم معقول",
  },
  "480-light": {
    label: "480p خفيف 🪶", maxSide: 854, fps: 30,
    videoBitsPerSecond: 3_500_000, audioBitsPerSecond: 128_000,
    speedNote: "أسرع شيء — حجم صغير",
  },
};
let activeExportQuality = "1080-high";

// ✅ ربط أزرار الجودة الموجودة في index.html
function syncQualityButtons() {
  document.querySelectorAll("#quality-chips-row .chip[data-quality]").forEach((c) => {
    c.classList.toggle("active", c.dataset.quality === activeExportQuality);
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
  // ✅ صف أزرار «وضع التعبئة» — يظهر فوق زر التصدير دائماً
  if (!document.getElementById("crop-mode-row")) {
    const row = document.createElement("div");
    row.id = "crop-mode-row";
    row.style.cssText =
      "display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:12px 0;padding:8px 10px;border-radius:12px;background:rgba(255,255,255,0.05);";
    const lbl = document.createElement("span");
    lbl.textContent = "وضع التعبئة:";
    lbl.style.cssText = "font-size:0.85rem;color:#a6b0bf;white-space:nowrap;";
    row.appendChild(lbl);
    [
      { id: "blur", label: "ضبابي (كامل بدون قص) 🖼️" },
      { id: "crop", label: "قص كامل" },
      { id: "fit", label: "كامل بدون قص" },
    ].forEach((m) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "chip";
      chip.dataset.cropMode = m.id;
      chip.textContent = m.label;
      chip.addEventListener("click", () => {
        cropMode = m.id;
        syncCropChips();
        savePrefs();
        applyVisuals();
      });
      row.appendChild(chip);
    });
    (exportBtn?.parentElement || studioWorkspace)?.insertBefore(row, exportBtn || null);
    syncCropChips();
  }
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
  panSlider?.addEventListener("input", () => {
    panX = Math.max(-100, Math.min(100, Number(panSlider.value) || 0));
    updatePanLabel();
    applyVisuals();
    savePrefs();
  });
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

function syncCropChips() {
  document.querySelectorAll("#crop-mode-row .chip").forEach((c) => {
    c.classList.toggle("active", c.dataset.cropMode === cropMode);
  });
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
        cropMode,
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
    if (["blur", "crop", "fit"].includes(prefs.cropMode)) cropMode = prefs.cropMode;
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
    c.classList.toggle("active", c.dataset.ratio === showRatio);
  });
  document.querySelectorAll("#filter-chips .chip").forEach((c) => {
    c.classList.toggle("active", c.dataset.filter === showFilter);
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
  syncCropChips();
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
  // ✅ المعاينة تطابق التصدير: في وضع القص فقط نعرض مقصوصاً، وفي الضبابي/الكامل نعرض الإطار كاملاً
  localPreview.style.objectFit =
    activeRatio === "original" || cropMode !== "crop" ? "contain" : "cover";
  localPreview.style.objectPosition = `${posX}% 50%`;
  if (previewShell) {
    previewShell.style.aspectRatio = activeRatio === "original" ? "auto" : activeRatio;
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

function loadIntoStudio(src, isObjectUrl = false, fromExtractor = false) {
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

localFileInput?.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  loadIntoStudio(URL.createObjectURL(file), true, false);
  e.target.value = "";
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

previewTrimBtn?.addEventListener("click", () => {
  if (!localPreview) return;
  const start = Math.max(0, parseFloat(trimStartInput?.value || "0") || 0);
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

// ---------- التصدير المحلي (Canvas + MediaRecorder بجودة فائقة) ----------
function getCanvasSize(vw, vh, ratio, quality = activeExportQuality) {
  const preset = EXPORT_QUALITY_PRESETS[quality] || EXPORT_QUALITY_PRESETS["1080-high"];
  const srcW = vw || 1920;
  const srcH = vh || 1080;
  let w = srcW;
  let h = srcH;
  if (ratio === "9/16") {
    // ✅ سقف ارتفاع 2560 للـ 4K (منصات الريلز بحد أقصى ~2560) بدل 3840 الضخمة
    h = Math.min(preset.maxSide, quality === "4k-ultra" ? 2560 : 1920);
    w = Math.round((h * 9) / 16);
  } else if (ratio === "1/1") {
    w = h = Math.min(preset.maxSide, quality === "4k-ultra" ? 2160 : 1440);
  } else if (ratio === "16/9") {
    w = Math.min(preset.maxSide, quality === "4k-ultra" ? 3840 : 1920);
    h = Math.round((w * 9) / 16);
  } else {
    // ✅ المقاس الأصلي: لا نكبّر أبداً فوق أبعاد المصدر (التكبير يقلل الجودة فعلياً)
    const maxDim = Math.max(srcW, srcH);
    if (maxDim > preset.maxSide) {
      const scale = preset.maxSide / maxDim;
      w = Math.round(srcW * scale);
      h = Math.round(srcH * scale);
    }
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
  const rawEnd = parseFloat(trimEndInput?.value || "0") || duration;
  const end = duration ? Math.min(duration, Math.max(start + 0.2, rawEnd)) : Math.max(start + 0.2, rawEnd);
  const span = Math.max(0.2, end - start);

  const preset = EXPORT_QUALITY_PRESETS[activeExportQuality] || EXPORT_QUALITY_PRESETS["1080-high"];
  const { w, h } = getCanvasSize(vw, vh, activeRatio, activeExportQuality);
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
    `جارٍ التصدير بجودة ${preset.label} (0%) — متبقي ~${span.toFixed(1)} ث${longNote}`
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

    // ✅ وضع التعبئة الضبابية: خلفية ضبابية بنفس الفيديو + الإطار الكامل بدون قص أي تفاصيل
    if (activeRatio !== "original" && cropMode === "blur") {
      const bgScale = Math.max(targetW / vw, targetH / vh);
      ctx.filter = "blur(28px) brightness(0.6) saturate(1.1)";
      ctx.drawImage(localPreview, -vw * bgScale / 2, -vh * bgScale / 2, vw * bgScale, vh * bgScale);
      ctx.filter = buildFilterString(activeFilter); // أعد فلتر الوجهة الحقيقي
    }

    // ✅ الوضع الافتراضي الجديد: «احتواء كامل» بدل القص — لا تفصيل يضيع أبداً
    const scale =
      activeRatio === "original" || cropMode !== "crop"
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
    const rem = Math.max(0, end - localPreview.currentTime);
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
  navigator.serviceWorker.register("./sw.js").catch(() => {});

  // ✅ تنبيه ذهبي يظهر عند كل نسخة جديدة تنشرها
  navigator.serviceWorker.addEventListener("message", (event) => {
    if (event.data && event.data.type === "SW_UPDATED") {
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
