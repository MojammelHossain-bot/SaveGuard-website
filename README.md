# SaveGuard Official Website

সম্পূর্ণ রেসপন্সিভ, ফাস্ট ও ফ্রি-হোস্টিং-রেডি ওয়েবসাইট (**GitHub Pages / Netlify / Vercel / Cloudflare Pages / cPanel**)।

## ফাইলগুলো
- `index.html` — মেইন ল্যান্ডিং পেজ (বাংলা ↔ English সুইচসহ)
- `privacy.html` — Google Play Store-রেডি প্রাইভেসি পলিসি
- `terms.html` — ব্যবহারের শর্তাবলি
- `style.css` — মডার্ন ডার্ক এমেরাল্ড ডিজাইন (মোবাইল + ডেস্কটপ রেসপন্সিভ)
- `app.js` — ভাষা সুইচ, অ্যানিমেশন ও **GitHub Releases অটো APK লিংক**

## ডাউনলোড লিংক বদলানোর নিয়ম (১ মিনিটে)
`app.js` খুলে একদম উপরে এই ২টি লাইন আপনার আসল GitHub রিপোজিটরি অনুযায়ী বদলে দিন:

```js
const SAVEGUARD_CONFIG = {
  APP_VERSION: "1.0.0",
  GITHUB_REPO: "আপনার-username/আপনার-repo",
  APK_DOWNLOAD_URL: "https://github.com/আপনার-username/আপনার-repo/releases/latest",
  CONTACT_EMAIL: "support@saveguard.app"
};
```

`privacy.html`-এর নিচে আপনার আসল ইমেইলটি বসিয়ে দেবেন।
