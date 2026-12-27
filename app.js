/**
 * SaveGuard Official Website — Single Config Block
 * Update ONLY these values when you publish a new GitHub Release!
 */
const SAVEGUARD_CONFIG = {
  APP_VERSION: "1.0.0",
  GITHUB_REPO: "MojammelHossain-bot/SaveGuard-App",
  APK_DOWNLOAD_URL: "https://github.com/MojammelHossain-bot/SaveGuard-App/releases/download/apk-latest/SaveGuard.apk",
  CONTACT_EMAIL: "support@saveguard.app"
};

const I18N = {
  bn: {
    nav_features: "ফিচার",
    nav_how: "যেভাবে কাজ করে",
    nav_faq: "প্রশ্নোত্তর",
    nav_privacy: "প্রাইভেসি",
    nav_terms: "ব্যবহারের শর্তাবলি",
    nav_download: "ডাউনলোড",
    hero_badge: "বাংলাদেশে তৈরি • সম্পূর্ণ ফ্রি Android অ্যাপ",
    hero_title: 'নিরাপদ ইন্টারনেট,<br />রিলস-মুক্ত মন,<br /><span class="accent">নামাজে অটো সাইলেন্ট।</span>',
    hero_sub: "SaveGuard আপনার দরকারি অ্যাপগুলো রেখেই YouTube Shorts, Reels, অশ্লীল ও জুয়ার সাইট ব্লক করে এবং GPS ও হানাফি ওয়াক্ত ধরে নামাজের সময় ফোন নিজেই সাইলেন্ট করে দেয়।",
    cta_download: "APK ডাউনলোড করুন",
    cta_explore: "সব ফিচার দেখুন",
    trust_1: "✓ অফলাইন-ফার্স্ট",
    trust_2: "✓ Android 8.0+",
    trust_3: "✓ কোনো স্পাইওয়্যার নেই",
    trust_4: "✓ বাংলা • English • العربية",
    mock_protected: "সুরক্ষা চালু আছে",
    mock_salat_title: "পরবর্তী নামাজ (Hanafi)",
    mock_salat_sub: "Dhaka • ৩০ দিনের সূচি অফলাইনে সেভ",
    mock_blocked: "আজ ব্লক",
    mock_domains: "ডোমেইন",
    mock_guards: "গার্ড",
    strip_1: "নেট ধীর না করেই শুধু DNS ফিল্টার",
    strip_2: "অশ্লীল ও জুয়ার ডোমেইন লিস্ট",
    strip_3: "অফলাইন নামাজের সূচি ক্যাশ",
    strip_4: "১২টি প্রিমিয়াম স্মুথ অ্যানিমেশন",
    feat_eyebrow: "শক্তিশালী সুরক্ষা স্তর",
    feat_title: "এক অ্যাপেই নিরাপদ ফোন ও শান্তির জীবন",
    feat_sub: "কোনো রুট বা জটিল সেটআপ ছাড়াই পরিবারের সবাই ব্যবহার করতে পারবেন।",
    f1_title: "DNS ও Safe Internet শিল্ড",
    f1_desc: "Cloudflare Family (1.1.1.3) ও 0.0.0.0 ব্লক রেসপন্সে অশ্লীল, জুয়া, ম্যালওয়্যার ও ফিশিং সাইট খোলার আগেই আটকায়। SafeSearch ও YouTube Restricted Mode সহ।",
    f2_title: "Shorts, Reels ও TikTok ব্লকার",
    f2_desc: "YouTube বা Facebook ডিলিট না করেই শুধু আসক্তি সৃষ্টিকারী Shorts, Reels, TikTok/Lite, WhatsApp Status ও Telegram Search বন্ধ রাখুন।",
    f3_title: "স্মার্ট নামাজ অটো-সাইলেন্ট",
    f3_desc: "GPS বা বাংলাদেশের ৮ বিভাগীয় শহর অনুযায়ী Aladhan API ও Hanafi আসর ওয়াক্ত। Priority DND, Total Silent বা Vibrate মোড এবং ৫/১০/১৫ মি. প্রি-রিমাইন্ডার।",
    f4_title: "ব্রাউজার URL ও DoH বাইপাস গার্ড",
    f4_desc: "Chrome, Firefox, Brave, Edge-এ ঝুঁকিপূর্ণ সার্চ শব্দ (xnxx, porn ইত্যাদি) শনাক্ত করে ব্লক করে এবং DoH বাইপাস বন্ধ রাখে।",
    f5_title: "Safe Ridmik কিবোর্ড + AI",
    f5_desc: "অভ্র ফোনেটিক, জাতীয়, প্রভাত ও আরবি কিবোর্ডের সাথে বাংলা/ইংরেজি/আরবি অশ্লীল শব্দ ফিল্টার ও ইনলাইন ক্যালকুলেটর।",
    f6_title: "Anti-Uninstall ও Parent Lock",
    f6_desc: "PBKDF2 PIN লক, ওয়েট-টাইম কুলডাউন, Device Admin ও Private DNS লক — যাতে কেউ সহজে সুরক্ষা বন্ধ বা আনইনস্টল করতে না পারে।",
    how_eyebrow: "মাত্র ২ মিনিটে সেটআপ",
    how_title: "কীভাবে ব্যবহার করবেন?",
    s1_title: "APK ডাউনলোড ও ইনস্টল",
    s1_desc: "নিচের বাটন থেকে সর্বশেষ SaveGuard APK ডাউনলোড করে আপনার Android (8.0+) ফোনে ইনস্টল করুন।",
    s2_title: "পারমিশন চালু করুন",
    s2_desc: "অ্যাপের গাইড অনুযায়ী Local VPN, Accessibility ও Do Not Disturb পারমিশন দিন (সবকিছু লোকালে কাজ করে)।",
    s3_title: "সুরক্ষা ও নামাজ সেট করুন",
    s3_desc: "Sync 100K+ চাপুন, GPS লোকেশন দিন এবং নিশ্চিন্তে নিরাপদ ডিজিটাল জীবন শুরু করুন।",
    faq_title: "সাধারণ প্রশ্নোত্তর",
    q1: "SaveGuard ব্যবহার করলে কি ইন্টারনেট ধীর হয়ে যাবে?",
    a1: "না। SaveGuard পুরো ইন্টারনেট (0.0.0.0/0) VPN দিয়ে ঘোরায় না—শুধু ডোমেইন নাম চেক করতে ডামি DNS IP (10.0.0.2/32) রাউট করে। তাই স্পিড স্বাভাবিক থাকে।",
    q2: "আমার ব্যক্তিগত মেসেজ বা পাসওয়ার্ড কি সার্ভারে যায়?",
    a2: "একেবারেই না। সব ব্লকিং, অ্যাপ লগ ও নামাজের সময় আপনার ফোনেই (লোকালে) থাকে। Cloud Sync ঐচ্ছিক এবং তাতেও কোনো PIN বা API key আপলোড হয় না।",
    q3: "ইন্টারনেট না থাকলেও কি নামাজের সময় সাইলেন্ট হবে?",
    a3: "হ্যাঁ। একবার Aladhan API থেকে মাসের সূচি লোড হলে পুরো ৩০ দিনের ডেটা SQLite-এ সেভ থাকে। আর ইন্টারনেট না থাকলে বিল্ট-ইন অফলাইন হিসাব কাজ করে।",
    q4: "বাংলাদেশের জন্য কি হানাফি আসর ওয়াক্ত দেওয়া আছে?",
    a4: "হ্যাঁ। ডিফল্ট হিসেবে Karachi মেথড (method=1) ও হানাফি মাজহাব (school=1) সেট করা আছে। চাইলে সেটিংস থেকে শাফেয়িও বেছে নেওয়া যাবে।",
    dl_title: "আজই আপনার ফোনকে নিরাপদ করুন",
    dl_sub: "সম্পূর্ণ ফ্রি • নিয়মিত আপডেট • ডেভেলপার: মোজাম্মেল হোসেন (বাংলাদেশ)",
    dl_btn: "সর্বশেষ APK ডাউনলোড করুন",
    dl_note: 'Android 8.0 বা তার উপরের সব ফোনে চলবে • ইনস্টল করার সময় "Unknown apps" অনুমতি দিতে হতে পারে।'
  },
  en: {
    nav_features: "Features",
    nav_how: "How It Works",
    nav_faq: "FAQ",
    nav_privacy: "Privacy",
    nav_terms: "Terms of Use",
    nav_download: "Download",
    hero_badge: "Made in Bangladesh • Free Android App",
    hero_title: 'Safe Internet,<br />Zero Reels Addiction,<br /><span class="accent">Auto-Silent on Salah.</span>',
    hero_sub: "Keep your essential apps while SaveGuard blocks YouTube Shorts, Reels, adult & gambling sites, and automatically silences your phone using GPS & Hanafi prayer times.",
    cta_download: "Download APK",
    cta_explore: "Explore Features",
    trust_1: "✓ Offline-First",
    trust_2: "✓ Android 8.0+",
    trust_3: "✓ Zero Spyware",
    trust_4: "✓ বাংলা • English • العربية",
    mock_protected: "Protection Active",
    mock_salat_title: "Next Prayer (Hanafi)",
    mock_salat_sub: "Dhaka • 30-day offline cache",
    mock_blocked: "Blocked",
    mock_domains: "Domains",
    mock_guards: "Guards",
    strip_1: "DNS-only route keeps internet fast",
    strip_2: "Adult & gambling domain lists",
    strip_3: "Offline monthly prayer cache",
    strip_4: "12 flagship micro-interactions",
    feat_eyebrow: "Multi-Layer Protection",
    feat_title: "One App for a Safer Phone & Focused Life",
    feat_sub: "No root or complicated setup required — built for individuals and families.",
    f1_title: "DNS & Safe Internet Shield",
    f1_desc: "Cloudflare Family (1.1.1.3) and instant 0.0.0.0 blocking stop adult, gambling, malware & phishing domains before they load, with SafeSearch & Kid-Safe YouTube.",
    f2_title: "Shorts, Reels & TikTok Blocker",
    f2_desc: "Block addictive YouTube Shorts, Facebook/Instagram Reels, TikTok/Lite, WhatsApp Status & Telegram Search without deleting your useful apps.",
    f3_title: "Smart Salat Auto-Silence",
    f3_desc: "GPS or Bangladesh's 8 divisions powered by Aladhan API & Hanafi Asr. Choose Priority DND, Total Silent, or Vibrate Only + 5/10/15m pre-reminders.",
    f4_title: "Browser URL & DoH Bypass Guard",
    f4_desc: "Detects explicit search terms in Chrome, Firefox, Brave & Edge and blocks common DoH bypass endpoints so filtering stays consistent.",
    f5_title: "Safe Ridmik Keyboard + AI",
    f5_desc: "Avro Phonetic, National, Provat & Arabic layouts with built-in profanity filtering and inline calculator.",
    f6_title: "Anti-Uninstall & Parent Lock",
    f6_desc: "PBKDF2 PIN lock, wait-time cooldown, Device Admin & Private DNS Lock to stop impulsive bypassing or unauthorized uninstalls.",
    how_eyebrow: "Ready in 2 Minutes",
    how_title: "How It Works",
    s1_title: "Download & Install APK",
    s1_desc: "Tap the button below to grab the latest SaveGuard APK and install it on Android 8.0+.",
    s2_title: "Grant Permissions",
    s2_desc: "Follow the guided setup to enable Local VPN, Accessibility, and Do Not Disturb (all filtering runs locally on your phone).",
    s3_title: "Sync & Stay Protected",
    s3_desc: "Tap Sync 100K+, set your GPS location for Salah auto-silence, and enjoy a calmer, safer phone.",
    faq_title: "Frequently Asked Questions",
    q1: "Does SaveGuard slow down my mobile data or Wi-Fi?",
    a1: "No. SaveGuard routes only a dummy DNS IP (10.0.0.2/32) instead of all internet traffic (0.0.0.0/0), keeping browsing fast.",
    q2: "Are my personal messages or passwords uploaded anywhere?",
    a2: "Never. Blocking, logs, and prayer caches stay locally on your device. Cloud Sync is optional and never uploads PIN hashes or API keys.",
    q3: "Does Salat Auto-Silence work offline?",
    a3: "Yes. Monthly Aladhan schedules are cached in SQLite on-device, with a built-in offline astronomical calculator as backup.",
    q4: "Is Hanafi Asr supported for Bangladesh?",
    a4: "Yes. Karachi method (method=1) and Hanafi Asr (school=1) are the defaults, and you can switch to Shafi'i anytime.",
    dl_title: "Take Back Control of Your Phone",
    dl_sub: "100% Free • Active Updates • Developer: Mojammel Hossain (Bangladesh)",
    dl_btn: "Download Latest APK",
    dl_note: "Works on Android 8.0+ • You may need to allow 'Install unknown apps' once."
  }
};

function applyLanguage(lang) {
  const dict = I18N[lang] || I18N.bn;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.innerHTML = dict[key];
  });
  const toggleBtn = document.getElementById("langToggle");
  if (toggleBtn) toggleBtn.textContent = lang === "bn" ? "EN" : "বাংলা";
  localStorage.setItem("sg_site_lang", lang);
}

function applyDownloadLinks(url, version) {
  document.querySelectorAll(".js-download-link").forEach((a) => {
    a.setAttribute("href", url);
    if (url.startsWith("http")) {
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener noreferrer");
    }
  });
  const ghBtn = document.getElementById("githubRepoBtn");
  if (ghBtn && SAVEGUARD_CONFIG.GITHUB_REPO) {
    ghBtn.href = `https://github.com/${SAVEGUARD_CONFIG.GITHUB_REPO}/releases`;
  } else if (ghBtn) {
    ghBtn.href = url;
  }
  const v1 = document.getElementById("appVersionChip");
  const v2 = document.getElementById("dlVersionLabel");
  if (v1) v1.textContent = `v${version}`;
  if (v2) v2.textContent = `v${version}`;
}

async function fetchLatestGitHubRelease() {
  if (!SAVEGUARD_CONFIG.GITHUB_REPO) return;
  try {
    const res = await fetch(`https://api.github.com/repos/${SAVEGUARD_CONFIG.GITHUB_REPO}/releases/latest`, {
      headers: { Accept: "application/vnd.github+json" }
    });
    if (!res.ok) return;
    const data = await res.json();
    const version = (data.tag_name || SAVEGUARD_CONFIG.APP_VERSION).replace(/^v/i, "");
    const apkAsset = (data.assets || []).find((a) => typeof a.name === "string" && a.name.toLowerCase().endsWith(".apk"));
    const downloadUrl = apkAsset ? apkAsset.browser_download_url : (data.html_url || SAVEGUARD_CONFIG.APK_DOWNLOAD_URL);
    applyDownloadLinks(downloadUrl, version);
  } catch (_) {
    // Offline or rate-limited — keep default config link silently.
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Language setup
  let currentLang = localStorage.getItem("sg_site_lang") || "bn";
  applyLanguage(currentLang);
  document.getElementById("langToggle")?.addEventListener("click", () => {
    currentLang = currentLang === "bn" ? "en" : "bn";
    applyLanguage(currentLang);
  });

  // Mobile nav menu
  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("navLinks");
  menuBtn?.addEventListener("click", () => navLinks?.classList.toggle("open"));
  navLinks?.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => navLinks.classList.remove("open"))
  );

  // Download links + optional live GitHub Releases lookup
  applyDownloadLinks(SAVEGUARD_CONFIG.APK_DOWNLOAD_URL, SAVEGUARD_CONFIG.APP_VERSION);
  fetchLatestGitHubRelease();

  // Scroll reveal
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, idx) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add("visible"), idx * 45);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
});
