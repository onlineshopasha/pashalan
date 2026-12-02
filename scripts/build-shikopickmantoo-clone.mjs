import fs from 'fs';
import path from 'path';

const realLogoB64 = fs
  .readFileSync(path.resolve('public/images/real-ig/shikopickmantoo.jpg'))
  .toString('base64');
const realLogoDataUri = `data:image/jpeg;base64,${realLogoB64}`;

// 1. Generate Horizontal Header Logo SVG with real @shikopickmantoo logo embedded
const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 160" width="580" height="160">
  <defs>
    <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#B45309" />
      <stop offset="50%" stop-color="#D97706" />
      <stop offset="100%" stop-color="#92400E" />
    </linearGradient>
    <clipPath id="circleClip">
      <rect x="430" y="14" width="132" height="132" rx="28" />
    </clipPath>
  </defs>
  <rect width="580" height="160" rx="24" fill="#FFFFFF" />
  <rect x="428" y="12" width="136" height="136" rx="30" fill="none" stroke="url(#goldGrad)" stroke-width="4" />
  <image href="${realLogoDataUri}" x="430" y="14" width="132" height="132" preserveAspectRatio="xMidYMid slice" clip-path="url(#circleClip)" />
  <text x="410" y="64" text-anchor="end" direction="rtl" font-family="Tahoma, Arial, sans-serif" font-size="36" font-weight="900" fill="#111827">مزون شیک و پیک مانتو</text>
  <text x="410" y="102" text-anchor="end" font-family="Arial, sans-serif" font-size="20" font-weight="800" letter-spacing="1.5" fill="#B45309">SHIKO PICK MANTO · @shikopickmantoo</text>
  <rect x="145" y="116" width="265" height="30" rx="15" fill="#FDF2F8" stroke="#FBCFE8" stroke-width="1.5" />
  <text x="277" y="136" text-anchor="middle" direction="rtl" font-family="Tahoma, Arial, sans-serif" font-size="15" font-weight="800" fill="#9D174D">پشتیبانی و سفارش: ۰۹۰۳۱۶۴۳۷۸۰</text>
</svg>`;

// 2. Generate Hero Banner SVG (2170x725) replacing the Benico Black Friday banner
const heroBannerSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2170 725" width="2170" height="725">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1F1218" />
      <stop offset="50%" stop-color="#4A0E2E" />
      <stop offset="100%" stop-color="#1A0912" />
    </linearGradient>
    <linearGradient id="goldText" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#FDE68A" />
      <stop offset="50%" stop-color="#F59E0B" />
      <stop offset="100%" stop-color="#FDE68A" />
    </linearGradient>
    <clipPath id="heroLogoClip">
      <rect x="170" y="132" width="460" height="460" rx="64" />
    </clipPath>
  </defs>
  <rect width="2170" height="725" rx="28" fill="url(#bgGrad)" />
  <circle cx="1950" cy="120" r="360" fill="#BE185D" opacity="0.18" />
  <circle cx="380" cy="600" r="420" fill="#D97706" opacity="0.14" />
  <rect x="164" y="126" width="472" height="472" rx="68" fill="none" stroke="url(#goldText)" stroke-width="8" />
  <image href="${realLogoDataUri}" x="170" y="132" width="460" height="460" preserveAspectRatio="xMidYMid slice" clip-path="url(#heroLogoClip)" />
  <rect x="1480" y="110" width="510" height="58" rx="29" fill="#BE185D" stroke="#F472B6" stroke-width="2" />
  <text x="1735" y="148" text-anchor="middle" direction="rtl" font-family="Tahoma, Arial, sans-serif" font-size="27" font-weight="900" fill="#FFFFFF">✨ وب‌سایت رسمی مزون شیک و پیک مانتو</text>
  <text x="1990" y="275" text-anchor="end" direction="rtl" font-family="Tahoma, Arial, sans-serif" font-size="76" font-weight="900" fill="url(#goldText)">مزون شیک و پیک مانتو</text>
  <text x="1990" y="365" text-anchor="end" direction="rtl" font-family="Tahoma, Arial, sans-serif" font-size="44" font-weight="800" fill="#FCE7F3">برای شیک بودن کم هزینه کنید · ۷ سال سابقه فروش تک و عمده</text>
  <text x="1990" y="445" text-anchor="end" direction="rtl" font-family="Tahoma, Arial, sans-serif" font-size="34" font-weight="700" fill="#E2E8F0">جدیدترین کالکشن مانتو کتی، ترنچ‌کت، پالتو، بارانی و ست مجلسی زنانه</text>
  <rect x="1420" y="505" width="570" height="92" rx="26" fill="#2563EB" stroke="#93C5FD" stroke-width="3" />
  <text x="1705" y="563" text-anchor="middle" direction="rtl" font-family="Tahoma, Arial, sans-serif" font-size="36" font-weight="900" fill="#FFFFFF">خرید ۴ قسطه بدون سود از اسنپ‌پی</text>
  <rect x="820" y="505" width="560" height="92" rx="26" fill="#059669" stroke="#6EE7B7" stroke-width="3" />
  <text x="1100" y="563" text-anchor="middle" direction="rtl" font-family="Tahoma, Arial, sans-serif" font-size="34" font-weight="900" fill="#FFFFFF">پشتیبانی و واتساپ: ۰۹۰۳۱۶۴۳۷۸۰</text>
</svg>`;

// 3. Generate Social Banner SVG (1792x592) replacing the Bale channel banner
const socialBannerSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1792 592" width="1792" height="592">
  <defs>
    <linearGradient id="igGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#831843" />
      <stop offset="50%" stop-color="#BE185D" />
      <stop offset="100%" stop-color="#1E1B4B" />
    </linearGradient>
    <clipPath id="socLogoClip">
      <rect x="120" y="96" width="400" height="400" rx="56" />
    </clipPath>
  </defs>
  <rect width="1792" height="592" rx="36" fill="url(#igGrad)" />
  <rect x="116" y="92" width="408" height="408" rx="60" fill="none" stroke="#FDE68A" stroke-width="6" />
  <image href="${realLogoDataUri}" x="120" y="96" width="400" height="400" preserveAspectRatio="xMidYMid slice" clip-path="url(#socLogoClip)" />
  <text x="1660" y="185" text-anchor="end" direction="rtl" font-family="Tahoma, Arial, sans-serif" font-size="56" font-weight="900" fill="#FFFFFF">پیج اینستاگرام و واتساپ مزون شیک و پیک مانتو</text>
  <text x="1660" y="275" text-anchor="end" direction="rtl" font-family="Tahoma, Arial, sans-serif" font-size="36" font-weight="800" fill="#FDE68A">ثبت سفارش تک و عمده · ارسال فوری به سراسر کشور با پست و تیپاکس</text>
  <rect x="1120" y="345" width="540" height="90" rx="24" fill="#FFFFFF" />
  <text x="1390" y="403" text-anchor="middle" font-family="Arial, sans-serif" font-size="36" font-weight="900" fill="#BE185D">Instagram: @shikopickmantoo</text>
  <rect x="580" y="345" width="510" height="90" rx="24" fill="#10B981" />
  <text x="835" y="403" text-anchor="middle" direction="rtl" font-family="Tahoma, Arial, sans-serif" font-size="36" font-weight="900" fill="#FFFFFF">واتساپ: ۰۹۰۳۱۶۴۳۷۸۰</text>
</svg>`;

fs.mkdirSync(path.resolve('public/live-clones'), { recursive: true });
fs.writeFileSync(path.resolve('public/live-clones/shikopick-logo.svg'), logoSvg, 'utf8');
fs.writeFileSync(path.resolve('public/live-clones/shikopick-hero-banner.svg'), heroBannerSvg, 'utf8');
fs.writeFileSync(path.resolve('public/live-clones/shikopick-social-banner.svg'), socialBannerSvg, 'utf8');

async function buildClone() {
  console.log('Fetching live HTML from https://benicocollection.com/ ...');
  const res = await fetch('https://benicocollection.com/', {
    headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
  });
  let html = await res.text();

  // 1. Remove injected hidden spam blocks if present
  html = html.replace(
    /<div\s+style="position:\s*absolute;left:\s*-[0-9]+px[\s\S]*?<\/div>/gi,
    ''
  );
  html = html.replace(
    /<div\s+style="display:\s*none;?">\s*<p>[\s\S]*?<\/p>\s*<\/div>/gi,
    ''
  );

  // 2. Enforce strict noindex, nofollow, noarchive (NO <base> tag so /live-clones/... resolves to our own server!)
  html = html.replace(
    /<meta\s+name=['"]robots['"][^>]*>/gi,
    '<meta name="robots" content="noindex, nofollow, noarchive" />\n<meta name="googlebot" content="noindex, nofollow, noarchive" />'
  );
  // Convert any protocol-relative //benicocollection.com URLs to https://benicocollection.com
  html = html.replace(/(['"(])\/\/benicocollection\.com/gi, '$1https://benicocollection.com');

  // Remove cross-origin font preloads that cause CORS warnings since we load them same-origin
  html = html.replace(/<link[^>]+data-rocket-preload[^>]+as=["']font["'][^>]*>/gi, '');

  // 3. Hoist all <link rel="stylesheet"> tags from <body> into <head> to eliminate top-of-page FOUC / layout jump!
  const bodyStartIdx = html.indexOf('<body');
  if (bodyStartIdx !== -1) {
    const headPart = html.slice(0, bodyStartIdx);
    let bodyPart = html.slice(bodyStartIdx);
    const bodyStylesheets = [];
    bodyPart = bodyPart.replace(
      /<link\b[^>]*rel=['"]stylesheet['"][^>]*>/gi,
      (linkMatch) => {
        bodyStylesheets.push(linkMatch);
        return '';
      }
    );
    html =
      headPart.replace('</head>', `${bodyStylesheets.join('\n')}\n</head>`) + bodyPart;
    console.log(`Hoisted ${bodyStylesheets.length} body stylesheets into <head> to prevent top-of-page jump.`);
  }

  // 4. Convert WoodMart lazy.svg images to direct eager loading so all 70+ real product photos load immediately
  html = html.replace(/<img\b[^>]*>/gi, (imgTag) => {
    const dataSrcMatch = imgTag.match(/\bdata-src=["']([^"']+)["']/i);
    const dataSrcsetMatch = imgTag.match(/\bdata-srcset=["']([^"']+)["']/i);
    let updated = imgTag;
    if (dataSrcMatch && dataSrcMatch[1]) {
      updated = updated.replace(
        /\bsrc=["']https?:\/\/benicocollection\.com\/wp-content\/themes\/woodmart\/images\/lazy\.svg["']/i,
        `src="${dataSrcMatch[1]}"`
      );
    }
    if (dataSrcsetMatch && dataSrcsetMatch[1]) {
      updated = updated.replace(/\bsrcset=["']["']/i, `srcset="${dataSrcsetMatch[1]}"`);
    }
    return updated;
  });

  // 5. Replace Header & Mobile Logo URLs with @shikopickmantoo's custom horizontal SVG logo
  html = html.replace(
    /https?:\/\/benicocollection\.com\/wp-content\/uploads\/2022\/10\/LOGO2-1-e1666645189788[^\s"'<>]*/gi,
    '/live-clones/shikopick-logo.svg'
  );

  // 6. Replace Hero Black Friday Banner with @shikopickmantoo's custom hero banner
  html = html.replace(
    /https?:\/\/benicocollection\.com\/wp-content\/uploads\/2026\/11\/IMG_0664[^\s"'<>]*/gi,
    '/live-clones/shikopick-hero-banner.svg'
  );

  // 7. Replace Bale Social Channel Banner with @shikopickmantoo's Instagram & WhatsApp banner
  html = html.replace(
    /https?:\/\/benicocollection\.com\/wp-content\/uploads\/2026\/05\/5bd2f431-bf8e-4afd-ad68-81b83a1ebe9b\.png/gi,
    '/live-clones/shikopick-social-banner.svg'
  );

  // 8. Replace Favicon / App Icons with @shikopickmantoo's real Instagram logo
  html = html.replace(
    /https?:\/\/benicocollection\.com\/wp-content\/uploads\/2022\/10\/cropped-IMG_20221013_012747_824_11zon\.webp[^\s"'<>]*/gi,
    '/images/real-ig/shikopickmantoo.jpg'
  );

  // 9. Fix unconfigured header top-bar & delivery button texts
  html = html.replace(/منوی نادرستی انتخاب شده است/g, 'مزون شیک و پیک مانتو · ۷ سال سابقه فروش آنلاین');
  html = html.replace(/\(686\)\s*492-1044/g, '۰۹۰۳-۱۶۴۳۷۸۰');
  html = html.replace(
    /مدت زمان ارسال برای تمامی سفارشات 10 روز کاری/g,
    'ارسال فوری با پست و تیپاکس | پشتیبانی: ۰۹۰۳۱۶۴۳۷۸۰'
  );

  // Disable WoodMart sticky-header scroll-slide class that causes top header jump on scroll/load
  html = html.replace(
    /whb-sticky-shadow whb-scroll-slide whb-sticky-real whb-hide-on-scroll/g,
    'whb-sticky-shadow'
  );

  // 10. Replace Footer Story & Address with @shikopickmantoo's real bio & address
  html = html.replace(
    /مزون بنیکو کالکشن در سال 1397[\s\S]*?تاسیس شده است\./g,
    'مزون شیک و پیک مانتو (@shikopickmantoo) با ۷ سال سابقه درخشان در تولید و فروش آنلاین (تک و عمده) انواع مانتو کتی، پالتو، ترنچ‌کت، شومیز و ست مجلسی زنانه فعالیت می‌کند. شعار ما: برای شیک بودن کم هزینه کنید.'
  );
  html = html.replace(
    /تهران، میدان هروی، خیابان موسوی\s*،\s*مرکز خرید تجاری هدیش مال، طبقه اول، واحد 183، فروشگاه بنیکو/g,
    'تهران — دفتر فروش و ارسال مستقیم تولیدی مزون شیک و پیک مانتو (ارسال فوری با پست پیشتاز و تیپاکس به سراسر ایران)'
  );

  // 11. Replace all phone numbers & tel links with @shikopickmantoo's real phone (09031643780)
  const phonePatterns = [
    /0938-4934905/g,
    /09384934905/g,
    /0933-5507754/g,
    /09335507754/g,
    /021-91313857/g,
    /02191313857/g,
    /\+989192052939/g,
    /09145652665/g,
    /\(686\)%20492-1044/g,
  ];
  for (const pat of phonePatterns) {
    html = html.replace(pat, '0903-1643780');
  }
  html = html.replace(/tel:0903-1643780/g, 'tel:+989031643780');

  // 12. Replace Instagram & Social Links with @shikopickmantoo
  html = html.replace(
    /https?:\/\/(www\.)?instagram\.com\/benico_collection\/?/gi,
    'https://www.instagram.com/shikopickmantoo/'
  );

  // 13. Replace all Persian brand text mentions of بنیکو with مزون شیک و پیک مانتو
  html = html.replace(/بلک فرایدی مزون بنیکو/g, 'کالکشن ویژه مزون شیک و پیک مانتو');
  html = html.replace(/جشنواره بلک فرایدی مزون بنیکو/g, 'کالکشن جدید مزون شیک و پیک مانتو');
  html = html.replace(/مزون بنیکو کالکشن/g, 'مزون شیک و پیک مانتو');
  html = html.replace(/بنیکو کالکشن/g, 'مزون شیک و پیک مانتو');
  html = html.replace(/مجموعه بنیکو/g, 'مزون شیک و پیک مانتو');
  html = html.replace(/فروشگاه بنیکو/g, 'مزون شیک و پیک مانتو');
  html = html.replace(/مزون بنیکو/g, 'مزون شیک و پیک مانتو');
  html = html.replace(/درباره بنیکو/g, 'درباره مزون شیک و پیک مانتو');
  html = html.replace(/کالکشن سفید بنیکو/g, 'کالکشن سفید شیک و پیک');
  html = html.replace(/کالکشن مشکی بنیکو/g, 'کالکشن مشکی شیک و پیک');
  html = html.replace(/پالتو Nude بنیکو/g, 'پالتو Nude شیک و پیک');
  html = html.replace(/بنیکو/g, 'مزون شیک و پیک مانتو');

  // 14. Inject Same-Origin @font-face override + Layout Stability CSS + Interactive Product Quick-View
  const injectedHeadStyle = `
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css" />
<style id="pashalan-same-origin-fonts">
  @font-face {
    font-weight: normal;
    font-style: normal;
    font-family: "woodmart-font";
    src: url("/live-clones/fonts/woodmart-font-2-400.woff2") format("woff2");
    font-display: block;
  }
  @font-face {
    font-family: "yekanbakh";
    src: url("/live-clones/fonts/YekanBakhFaNum-Regular.woff") format("woff");
    font-weight: normal;
    font-style: normal;
    font-display: swap;
  }
  @font-face {
    font-family: "Iconly";
    src: url("/live-clones/fonts/Iconly-light.woff") format("woff");
    font-weight: normal;
    font-style: normal;
    font-display: block;
  }
  /* Stabilize top header and hero banner so there is ZERO jump on load */
  .whb-header {
    position: relative !important;
    min-height: 110px;
    background: #ffffff;
  }
  .whb-clone {
    display: none !important;
  }
  .whb-main-header img[src*="shikopick-logo.svg"] {
    max-height: 64px !important;
    width: auto !important;
    display: block !important;
  }
  img[src*="shikopick-hero-banner.svg"] {
    width: 100% !important;
    height: auto !important;
    aspect-ratio: 2170 / 725 !important;
    display: block !important;
    border-radius: 20px !important;
    object-fit: cover !important;
  }
  img[src*="shikopick-social-banner.svg"] {
    width: 100% !important;
    height: auto !important;
    aspect-ratio: 1792 / 592 !important;
    display: block !important;
    border-radius: 20px !important;
  }
  /* Hide empty negative-gap sections above hero banner */
  .elementor-element-ed6bde4,
  .elementor-element-57b9a6b {
    display: none !important;
  }
</style>
`;

  html = html.replace('</head>', `${injectedHeadStyle}\n</head>`);

  const injectedBodyScript = `
<!-- Interactive Product Quick-View Modal & Owner Activation Badge -->
<div id="spm-quick-modal" dir="rtl" style="display:none;position:fixed;inset:0;z-index:999999;background:rgba(15,23,42,0.75);backdrop-filter:blur(4px);align-items:center;justify-content:center;padding:16px;font-family:'yekanbakh',Tahoma,sans-serif;">
  <div style="background:#fff;border-radius:24px;max-width:680px;width:100%;overflow:hidden;box-shadow:0 25px 50px -12px rgba(0,0,0,0.45);border:1px solid #e2e8f0;">
    <div style="display:flex;align-items:center;justify-content:space-between;padding:16px 20px;border-bottom:1px solid #f1f5f9;background:#fdf2f8;">
      <div style="display:flex;align-items:center;gap:10px;">
        <img src="/images/real-ig/shikopickmantoo.jpg" alt="مزون شیک و پیک مانتو" style="width:38px;height:38px;border-radius:10px;object-fit:cover;border:2px solid #be185d;" />
        <div>
          <div style="font-size:14px;font-weight:900;color:#111827;">مزون شیک و پیک مانتو (@shikopickmantoo)</div>
          <div style="font-size:11px;font-weight:700;color:#be185d;">انتخاب سایز و خرید آنلاین (نقدی یا ۴ قسطه اسنپ‌پی)</div>
        </div>
      </div>
      <button type="button" onclick="document.getElementById('spm-quick-modal').style.display='none'" style="width:34px;height:34px;border-radius:10px;border:none;background:#fff;color:#334155;font-size:18px;font-weight:900;cursor:pointer;">✕</button>
    </div>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:20px;padding:20px;align-items:center;">
      <div style="text-align:center;">
        <img id="spm-modal-img" src="/images/real-ig/shikopickmantoo.jpg" alt="" style="width:100%;max-height:340px;object-fit:cover;border-radius:18px;border:1px solid #e2e8f0;" />
      </div>
      <div style="display:flex;flex-direction:column;gap:12px;">
        <div id="spm-modal-title" style="font-size:18px;font-weight:900;color:#0f172a;line-height:1.4;">مانتو و پوشاک زنانه شیک و پیک</div>
        <div id="spm-modal-price" style="font-size:20px;font-weight:900;color:#be185d;">۱,۸۹۰,۰۰۰ تومان</div>
        <div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:12px;padding:10px 12px;font-size:12px;font-weight:800;color:#1e3a8a;">
          💳 امکان خرید ۴ قسطه بدون سود با اسنپ‌پی
        </div>
        <div>
          <div style="font-size:12px;font-weight:800;color:#334155;margin-bottom:6px;">انتخاب سایز مورد نظر:</div>
          <div id="spm-size-chips" style="display:flex;flex-wrap:wrap;gap:6px;">
            <button type="button" onclick="window.selectSpmSize(this)" style="padding:7px 12px;border-radius:10px;border:2px solid #be185d;background:#be185d;color:#fff;font-size:12px;font-weight:800;cursor:pointer;">سایز ۱ (۳۶-۳۸)</button>
            <button type="button" onclick="window.selectSpmSize(this)" style="padding:7px 12px;border-radius:10px;border:1px solid #cbd5e1;background:#f8fafc;color:#334155;font-size:12px;font-weight:800;cursor:pointer;">سایز ۲ (۴۰-۴۲)</button>
            <button type="button" onclick="window.selectSpmSize(this)" style="padding:7px 12px;border-radius:10px;border:1px solid #cbd5e1;background:#f8fafc;color:#334155;font-size:12px;font-weight:800;cursor:pointer;">سایز ۳ (۴۴-۴۶)</button>
            <button type="button" onclick="window.selectSpmSize(this)" style="padding:7px 12px;border-radius:10px;border:1px solid #cbd5e1;background:#f8fafc;color:#334155;font-size:12px;font-weight:800;cursor:pointer;">فری‌سایز</button>
          </div>
        </div>
        <div id="spm-order-feedback" style="display:none;background:#ecfdf5;border:1px solid #6ee7b7;color:#065f46;padding:10px;border-radius:12px;font-size:12px;font-weight:800;text-align:center;">
          ✓ محصول با سایز انتخابی به سبد خرید شما اضافه شد!
        </div>
        <div style="display:grid;grid-template-columns:1fr;gap:8px;margin-top:4px;">
          <button type="button" onclick="document.getElementById('spm-order-feedback').style.display='block'" style="padding:12px;border-radius:14px;border:none;background:#be185d;color:#fff;font-size:14px;font-weight:900;cursor:pointer;box-shadow:0 6px 16px rgba(190,24,93,0.3);">
            🛒 افزودن به سبد خرید و پرداخت آنلاین
          </button>
          <a id="spm-wa-link" href="https://wa.me/989031643780" target="_blank" rel="noopener noreferrer" style="padding:11px;border-radius:14px;background:#059669;color:#fff;font-size:13px;font-weight:900;text-align:center;text-decoration:none;display:block;">
            💬 ثبت سفارش مستقیم در واتساپ مزون (۰۹۰۳۱۶۴۳۷۸۰)
          </a>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- Subtle Collapsible Owner Floating Badge (Bottom-Left) -->
<div id="spm-owner-pill" dir="rtl" style="position:fixed;bottom:16px;left:16px;z-index:999990;max-width:370px;background:rgba(15,23,42,0.96);color:#fff;border:1px solid rgba(52,211,153,0.45);border-radius:20px;padding:14px 16px;box-shadow:0 20px 40px rgba(0,0,0,0.45);font-family:'yekanbakh',Tahoma,sans-serif;">
  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;">
    <span style="font-size:12px;font-weight:900;color:#6ee7b7;">✨ پیش‌نمایش اختصاصی مزون شیک و پیک مانتو</span>
    <button type="button" onclick="document.getElementById('spm-owner-pill').style.display='none'" style="background:rgba(255,255,255,0.12);border:none;color:#cbd5e1;width:24px;height:24px;border-radius:8px;cursor:pointer;font-size:12px;">✕</button>
  </div>
  <div style="font-size:11.5px;line-height:1.65;color:#e2e8f0;margin-bottom:10px;">
    این وب‌سایت فروشگاهی با لوگو و شماره واقعی پیج <strong style="color:#f472b6;" dir="ltr">@shikopickmantoo</strong> آماده شده و در ۴۸ ساعت روی دامنه رسمی <strong style="color:#fcd34d;" dir="ltr">shikopickmanto.ir</strong> با اینماد و اسنپ‌پی فعال می‌شود.
  </div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
    <a href="tel:+989197254078" style="background:#10b981;color:#022c22;text-align:center;padding:8px 10px;border-radius:12px;font-size:11.5px;font-weight:900;text-decoration:none;">📞 فعال‌سازی: ۰۹۱۹۷۲۵۴۰۷۸</a>
    <a href="https://pashalan.ir/" target="_top" style="background:rgba(255,255,255,0.12);color:#fff;text-align:center;padding:8px 10px;border-radius:12px;font-size:11.5px;font-weight:800;text-decoration:none;">سایت پاشالان</a>
  </div>
</div>

<script>
  window.selectSpmSize = function(btn) {
    var parent = document.getElementById('spm-size-chips');
    if (!parent) return;
    var btns = parent.querySelectorAll('button');
    btns.forEach(function(b) {
      b.style.background = '#f8fafc';
      b.style.color = '#334155';
      b.style.border = '1px solid #cbd5e1';
    });
    btn.style.background = '#be185d';
    btn.style.color = '#fff';
    btn.style.border = '2px solid #be185d';
  };

  // Convert any remaining lazy images on load/scroll
  function fixLazyImages() {
    document.querySelectorAll('img[data-src]').forEach(function(img) {
      var ds = img.getAttribute('data-src');
      if (ds && (img.src.indexOf('lazy.svg') !== -1 || !img.src)) {
        img.src = ds;
      }
      var dss = img.getAttribute('data-srcset');
      if (dss && !img.srcset) {
        img.srcset = dss;
      }
    });
  }
  fixLazyImages();
  window.addEventListener('DOMContentLoaded', fixLazyImages);
  setTimeout(fixLazyImages, 600);

  // Intercept clicks on benicocollection.com links so the visitor stays on their rebranded store and sees the product quick-view modal!
  document.addEventListener('click', function(e) {
    var a = e.target.closest('a');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (href.indexOf('instagram.com') !== -1 || href.indexOf('wa.me') !== -1 || href.indexOf('tel:') === 0 || href.indexOf('pashalan.ir') !== -1) {
      return;
    }
    if (href.indexOf('benicocollection.com') !== -1 || href.indexOf('/product/') !== -1 || href.indexOf('/product-category/') !== -1 || href.indexOf('?add-to-cart=') !== -1) {
      e.preventDefault();
      e.stopPropagation();
      var card = a.closest('.wd-product, .product-grid-item, .product, .elementor-widget-wrap');
      var imgEl = (card && card.querySelector('img')) || a.querySelector('img');
      var titleEl = (card && card.querySelector('.wd-entities-title, h3, h2, .product-title')) || a;
      var priceEl = card && card.querySelector('.price, .woocommerce-Price-amount');

      var imgSrc = (imgEl && (imgEl.getAttribute('data-src') || imgEl.currentSrc || imgEl.src)) || '/images/real-ig/shikopickmantoo.jpg';
      var titleTxt = (titleEl && titleEl.innerText && titleEl.innerText.trim()) || (imgEl && imgEl.getAttribute('alt')) || 'مانتو و پوشاک مزون شیک و پیک';
      var priceTxt = (priceEl && priceEl.innerText && priceEl.innerText.replace(/\\s+/g, ' ').trim()) || '۱,۶۹۰,۰۰۰ تومان';

      document.getElementById('spm-modal-img').src = imgSrc;
      document.getElementById('spm-modal-title').innerText = titleTxt;
      document.getElementById('spm-modal-price').innerText = priceTxt;
      document.getElementById('spm-order-feedback').style.display = 'none';
      document.getElementById('spm-wa-link').href = 'https://wa.me/989031643780?text=' + encodeURIComponent('سلام مزون شیک و پیک مانتو، برای سفارش «' + titleTxt + '» از سایت پیام می‌دم.');
      document.getElementById('spm-quick-modal').style.display = 'flex';
    }
  }, true);
</script>
`;

  html = html.replace('</body>', `${injectedBodyScript}\n</body>`);

  const outPath = path.resolve('public/live-clones/shikopickmantoo.html');
  fs.writeFileSync(outPath, html, 'utf8');
  console.log('Saved rebranded real live store to:', outPath, 'size:', html.length, 'bytes');
}

buildClone().catch((err) => {
  console.error(err);
  process.exit(1);
});
