import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const playwright = require('/usr/local/share/bun-global/node_modules/playwright-core');

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'public', 'videos', 'highlights');
fs.mkdirSync(OUT_DIR, { recursive: true });

const WIDTH = 1080;
const HEIGHT = 1920;

function startAssetServer() {
  const pubDir = path.join(ROOT, 'public');
  const mime = {
    '.woff2': 'font/woff2',
    '.svg': 'image/svg+xml',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
  };
  const server = http.createServer((req, res) => {
    const cleanUrl = (req.url || '/').split('?')[0];
    const filePath = path.join(pubDir, cleanUrl.replace(/^\/+/, ''));
    if (!filePath.startsWith(pubDir) || !fs.existsSync(filePath)) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': mime[ext] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
  });
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${port}` });
    });
  });
}

function baseCss(baseUrl) {
  return `
  @font-face {
    font-family: 'Vazirmatn';
    src: url('${baseUrl}/fonts/Vazirmatn-var.woff2') format('woff2');
    font-weight: 100 900;
    font-style: normal;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; -webkit-font-smoothing: antialiased; }
  html, body {
    width: ${WIDTH}px;
    height: ${HEIGHT}px;
    overflow: hidden;
    background: #060b18;
    font-family: 'Vazirmatn', system-ui, sans-serif;
    color: #fff;
    direction: rtl;
  }
  .canvas {
    position: relative;
    width: ${WIDTH}px;
    height: ${HEIGHT}px;
    overflow: hidden;
    background: radial-gradient(circle at 20% 15%, rgba(29, 78, 216, 0.34), transparent 55%),
                radial-gradient(circle at 80% 85%, rgba(5, 150, 105, 0.28), transparent 55%),
                #060b18;
  }
  .grid {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(148,163,184,0.06) 1px, transparent 1px),
      linear-gradient(90deg, rgba(148,163,184,0.06) 1px, transparent 1px);
    background-size: 64px 64px;
  }
  .topbar {
    position: absolute;
    top: 86px;
    left: 72px;
    right: 72px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    z-index: 10;
  }
  .brand-pill {
    display: flex;
    align-items: center;
    gap: 16px;
    background: rgba(15, 23, 42, 0.78);
    border: 1.5px solid rgba(255,255,255,0.16);
    padding: 12px 24px;
    border-radius: 999px;
  }
  .brand-pill img { width: 46px; height: 46px; border-radius: 12px; }
  .brand-pill .bn { font-size: 28px; font-weight: 900; }
  .brand-pill .bu { font-size: 23px; font-weight: 700; color: #34d399; direction: ltr; }
  .tag-pill {
    padding: 12px 24px;
    border-radius: 999px;
    font-size: 24px;
    font-weight: 800;
  }
  .story-body {
    position: relative;
    z-index: 5;
    height: 100%;
    padding: 215px 76px 260px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .headline {
    font-size: 74px;
    font-weight: 900;
    line-height: 1.24;
    letter-spacing: -0.02em;
  }
  .grad-gold {
    background: linear-gradient(135deg, #fde68a, #fbbf24, #f59e0b);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  .grad-em {
    background: linear-gradient(135deg, #6ee7b7, #34d399, #38bdf8);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  .sticker-zone {
    border: 2px dashed rgba(251, 191, 36, 0.55);
    background: rgba(15, 23, 42, 0.72);
    border-radius: 30px;
    padding: 26px 32px;
    text-align: center;
  }
  .sticker-zone strong {
    display: block;
    font-size: 36px;
    font-weight: 900;
    color: #fde68a;
  }
  .sticker-zone span {
    display: block;
    font-size: 25px;
    font-weight: 700;
    color: #cbd5e1;
    margin-top: 6px;
  }
  `;
}

function buildCoverHtml(baseUrl, { accent1, accent2, iconSvg, label, sub }) {
  return `<!doctype html><html lang="fa" dir="rtl"><head><meta charset="UTF-8"/><style>
  ${baseCss(baseUrl)}
  .cover-wrap {
    position: relative;
    z-index: 5;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .circle-ring {
    width: 780px;
    height: 780px;
    border-radius: 9999px;
    padding: 18px;
    background: linear-gradient(135deg, ${accent1}, ${accent2});
    box-shadow: 0 36px 110px rgba(0,0,0,0.65), 0 0 110px ${accent1}55;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .circle-inner {
    width: 100%;
    height: 100%;
    border-radius: 9999px;
    background: radial-gradient(circle at 30% 25%, #162344, #070d1d 72%);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 32px;
    border: 3px solid rgba(255,255,255,0.12);
  }
  .icon-box {
    width: 240px;
    height: 240px;
    border-radius: 64px;
    background: linear-gradient(145deg, ${accent1}33, ${accent2}22);
    border: 3px solid ${accent1}88;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .cover-label {
    font-size: 76px;
    font-weight: 900;
    color: #ffffff;
    letter-spacing: -0.02em;
  }
  .cover-sub {
    font-size: 34px;
    font-weight: 700;
    color: #94a3b8;
  }
  </style></head><body><div class="canvas"><div class="grid"></div>
    <div class="cover-wrap">
      <div class="circle-ring">
        <div class="circle-inner">
          <div class="icon-box">${iconSvg}</div>
          <div class="cover-label">${label}</div>
          <div class="cover-sub">${sub}</div>
        </div>
      </div>
    </div>
  </div></body></html>`;
}

function buildStory1Demos(baseUrl) {
  return `<!doctype html><html lang="fa" dir="rtl"><head><meta charset="UTF-8"/><style>
  ${baseCss(baseUrl)}
  .demo-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 24px;
    margin: 26px 0;
  }
  .d-card {
    border-radius: 30px;
    overflow: hidden;
    background: #0f172a;
    border: 2px solid rgba(148,163,184,0.25);
    box-shadow: 0 22px 50px rgba(0,0,0,0.45);
  }
  .d-card img {
    width: 100%;
    height: 310px;
    object-fit: cover;
    display: block;
  }
  .d-cap {
    padding: 20px 22px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .d-cap b { font-size: 28px; font-weight: 900; color: #fff; }
  .d-cap span { font-size: 21px; font-weight: 800; color: #34d399; }
  .sub-note {
    font-size: 31px;
    font-weight: 700;
    color: #cbd5e1;
    line-height: 1.5;
    margin-top: 14px;
  }
  </style></head><body><div class="canvas"><div class="grid"></div>
    <div class="topbar">
      <div class="brand-pill"><img src="${baseUrl}/icon.svg"/><span class="bn">پاشالان</span><span class="bu">pashalan.ir</span></div>
      <div class="tag-pill" style="background:rgba(16,185,129,0.18);border:1.5px solid rgba(52,211,153,0.45);color:#6ee7b7;">نمونه‌کارهای زنده</div>
    </div>
    <div class="story-body">
      <div>
        <h1 class="headline">بیش از <span class="grad-em">۱۴۰ طرح زنده</span><br/>برای هر صنف و شغلی!</h1>
        <p class="sub-note">قبل از سفارش، اسم و لوگوی برند خودت رو رایگان روی سایت ببین و تست کن 👇</p>
      </div>
      <div class="demo-grid">
        <div class="d-card"><img src="${baseUrl}/images/ig-demos/ig-demo-06.jpg"/><div class="d-cap"><b>طلا و جواهر</b><span>نرخ لحظه‌ای</span></div></div>
        <div class="d-card"><img src="${baseUrl}/images/ig-demos/ig-demo-01.jpg"/><div class="d-cap"><b>پوشاک و مزون</b><span>جدول سایز</span></div></div>
        <div class="d-card"><img src="${baseUrl}/images/ig-demos/ig-demo-05.jpg"/><div class="d-cap"><b>عطر و ادکلن</b><span>شاپرک + اینماد</span></div></div>
        <div class="d-card"><img src="${baseUrl}/images/ig-demos/ig-demo-03.jpg"/><div class="d-cap"><b>آرایشی و پوست</b><span>باشگاه مشتری</span></div></div>
      </div>
      <div class="sticker-zone">
        <strong>🌐 pashalan.ir/templates</strong>
        <span>روی لینک بالا بزن یا کلمه «سایت» رو همینجا ریپلای کن</span>
      </div>
    </div>
  </div></body></html>`;
}

function buildStory2Pricing(baseUrl) {
  return `<!doctype html><html lang="fa" dir="rtl"><head><meta charset="UTF-8"/><style>
  ${baseCss(baseUrl)}
  .compare {
    background: rgba(30,41,59,0.72);
    border: 2px solid rgba(244,63,94,0.45);
    border-radius: 28px;
    padding: 24px 34px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .compare .lbl { font-size: 30px; font-weight: 700; color: #cbd5e1; }
  .compare .old { font-size: 38px; font-weight: 900; color: #fda4af; text-decoration: line-through; text-decoration-thickness: 5px; text-decoration-color: #f43f5e; }
  .hero-box {
    background: linear-gradient(145deg, rgba(15,23,42,0.96), rgba(29,78,216,0.38));
    border: 3px solid #fbbf24;
    border-radius: 40px;
    padding: 40px 36px;
    text-align: center;
    box-shadow: 0 28px 80px rgba(0,0,0,0.55), 0 0 70px rgba(251,191,36,0.22);
  }
  .badge { display: inline-block; background: linear-gradient(90deg,#f59e0b,#fbbf24); color: #0f172a; font-size: 27px; font-weight: 900; padding: 10px 28px; border-radius: 999px; margin-bottom: 18px; }
  .price { font-size: 98px; font-weight: 900; line-height: 1.05; }
  .unit { font-size: 36px; font-weight: 800; color: #fde68a; margin-top: 8px; }
  .starter { margin-top: 20px; display: inline-block; background: rgba(15,23,42,0.78); border: 1.5px solid rgba(56,189,248,0.45); border-radius: 18px; padding: 10px 24px; font-size: 27px; font-weight: 800; color: #7dd3fc; }
  .perks { display: flex; flex-direction: column; gap: 18px; }
  .perk { display: flex; align-items: center; gap: 20px; background: rgba(6,78,59,0.42); border: 1.5px solid rgba(52,211,153,0.52); border-radius: 26px; padding: 22px 28px; }
  .chk { width: 52px; height: 52px; border-radius: 16px; background: #10b981; color: #022c22; font-size: 32px; font-weight: 900; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
  .pt { font-size: 32px; font-weight: 900; flex: 1; }
  .free { background: #fbbf24; color: #0f172a; font-size: 24px; font-weight: 900; padding: 8px 20px; border-radius: 999px; }
  </style></head><body><div class="canvas"><div class="grid"></div>
    <div class="topbar">
      <div class="brand-pill"><img src="${baseUrl}/icon.svg"/><span class="bn">پاشالان</span><span class="bu">pashalan.ir</span></div>
      <div class="tag-pill" style="background:rgba(251,191,36,0.18);border:1.5px solid rgba(251,191,36,0.55);color:#fde68a;">🔥 آفر و تعرفه ویژه</div>
    </div>
    <div class="story-body">
      <h1 class="headline">قیمت <span class="grad-gold">شفاف و رقابتی</span><br/>بدون یک ریال هزینه پنهان!</h1>
      <div class="compare"><span class="lbl">تعرفه معمول بازار:</span><span class="old">۴۵ تا ۸۰ میلیون تومان</span></div>
      <div class="hero-box">
        <div class="badge">پکیج ویژه کامل پاشالان</div>
        <div class="price grad-gold">فقط ۲۰ میلیون</div>
        <div class="unit">تومان — تحویل کامل ۴۸ تا ۷۲ ساعته</div>
        <div class="starter">طرح‌های آماده شروع از فقط ۸ میلیون تومان!</div>
      </div>
      <div class="perks">
        <div class="perk"><div class="chk">✓</div><div class="pt">دامنه بین‌المللی .com به نام خودت</div><div class="free">رایگان</div></div>
        <div class="perk"><div class="chk">✓</div><div class="pt">هاست ابری پرسرعت + SSL امن</div><div class="free">رایگان</div></div>
        <div class="perk"><div class="chk">✓</div><div class="pt">۴ افزونه حیاتی فروش و سئو</div><div class="free">۰ تومان</div></div>
      </div>
      <div class="sticker-zone">
        <strong>💬 برای مشاوره رایگان کلمه «تعرفه» رو ریپلای کن</strong>
        <span>سفارش مستقیم در pashalan.ir</span>
      </div>
    </div>
  </div></body></html>`;
}

function buildStory3Services(baseUrl) {
  const items = [
    ['💳', 'درگاه بله و شاپرک', 'پرداخت مستقیم و امن به حساب بانکی خودت'],
    ['🛍️', 'اقساطی اسنپ‌پی', 'فروش ۴ قسطه بدون ضامن؛ جهش ۲ برابری فروش'],
    ['🔍', 'اتصال ترب و سئو گوگل', 'جذب مشتری رایگان روزانه از سرچ گوگل'],
    ['🛡️', 'اینماد و ورود OTP', 'اعتماد ۱۰۰٪ مشتری سرد + ورود سریع پیامکی'],
    ['📦', 'پست پیشتاز و تیپاکس', 'محاسبه خودکار کرایه ارسال سراسر ایران'],
    ['⚡', 'تحویل ۴۸ تا ۷۲ ساعته', 'پنل مدیریت فارسی ساده روی موبایل + پشتیبانی'],
  ];
  return `<!doctype html><html lang="fa" dir="rtl"><head><meta charset="UTF-8"/><style>
  ${baseCss(baseUrl)}
  .s-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 22px; }
  .s-card {
    background: linear-gradient(155deg, rgba(15,23,42,0.92), rgba(30,41,59,0.74));
    border: 1.5px solid rgba(148,163,184,0.28);
    border-radius: 30px;
    padding: 30px 26px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .s-em { font-size: 46px; }
  .s-t { font-size: 31px; font-weight: 900; color: #fff; }
  .s-d { font-size: 23px; font-weight: 600; color: #cbd5e1; line-height: 1.45; }
  </style></head><body><div class="canvas"><div class="grid"></div>
    <div class="topbar">
      <div class="brand-pill"><img src="${baseUrl}/icon.svg"/><span class="bn">پاشالان</span><span class="bu">pashalan.ir</span></div>
      <div class="tag-pill" style="background:rgba(56,189,248,0.18);border:1.5px solid rgba(56,189,248,0.5);color:#7dd3fc;">🚀 امکانات و خدمات</div>
    </div>
    <div class="story-body">
      <h1 class="headline">همه ابزارهای <span class="grad-em">فروش حرفه‌ای</span><br/>آماده روی سایت تو!</h1>
      <div class="s-grid">
        ${items.map(([em, t, d]) => `<div class="s-card"><div class="s-em">${em}</div><div class="s-t">${t}</div><div class="s-d">${d}</div></div>`).join('')}
      </div>
      <div class="sticker-zone">
        <strong>✨ فروش ۲۴ ساعته حتی وقتی خوابی!</strong>
        <span>مشاهده کامل امکانات و افزونه‌ها در pashalan.ir/tools</span>
      </div>
    </div>
  </div></body></html>`;
}

function buildStory4Order(baseUrl) {
  const steps = [
    ['۱', 'تست رایگان اسم برندت', 'وارد pashalan.ir شو و از بین ۱۴۰ طرح زنده، اسم و لوگوت رو رایگان روی سایت تست کن.'],
    ['۲', 'انتخاب پکیج و امکانات', 'طرح آماده (شروع از ۸ میلیون) یا پکیج کامل ۲۰ میلیونی با دامنه .com و هاست رایگان رو انتخاب کن.'],
    ['۳', 'تحویل ۴۸ تا ۷۲ ساعته', 'سایت کامل با درگاه پرداخت، سئو گوگل و آموزش مدیریت موبایلی تحویلت می‌شه!'],
  ];
  return `<!doctype html><html lang="fa" dir="rtl"><head><meta charset="UTF-8"/><style>
  ${baseCss(baseUrl)}
  .steps { display: flex; flex-direction: column; gap: 26px; }
  .step {
    display: flex;
    align-items: flex-start;
    gap: 26px;
    background: linear-gradient(145deg, rgba(15,23,42,0.94), rgba(30,41,59,0.72));
    border: 2px solid rgba(52,211,153,0.38);
    border-radius: 34px;
    padding: 34px 32px;
  }
  .num {
    width: 82px;
    height: 82px;
    border-radius: 24px;
    background: linear-gradient(135deg, #2563eb, #10b981);
    font-size: 44px;
    font-weight: 900;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    box-shadow: 0 14px 32px rgba(16,185,129,0.35);
  }
  .st-t { font-size: 36px; font-weight: 900; color: #fff; margin-bottom: 10px; }
  .st-d { font-size: 26px; font-weight: 600; color: #cbd5e1; line-height: 1.5; }
  </style></head><body><div class="canvas"><div class="grid"></div>
    <div class="topbar">
      <div class="brand-pill"><img src="${baseUrl}/icon.svg"/><span class="bn">پاشالان</span><span class="bu">pashalan.ir</span></div>
      <div class="tag-pill" style="background:rgba(16,185,129,0.18);border:1.5px solid rgba(52,211,153,0.5);color:#6ee7b7;">✅ مراحل سفارش</div>
    </div>
    <div class="story-body">
      <h1 class="headline">فقط در <span class="grad-em">۳ قدم ساده</span><br/>صاحب سایت خودت شو!</h1>
      <div class="steps">
        ${steps.map(([n, t, d]) => `<div class="step"><div class="num">${n}</div><div><div class="st-t">${t}</div><div class="st-d">${d}</div></div></div>`).join('')}
      </div>
      <div class="sticker-zone">
        <strong>👇 همین الان کلمه «سایت» رو ریپلای کن</strong>
        <span>یا مستقیم وارد pashalan.ir شو و سفارشت رو ثبت کن</span>
      </div>
    </div>
  </div></body></html>`;
}

async function main() {
  const { server, baseUrl } = await startAssetServer();
  const browser = await playwright.chromium.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
  });
  const context = await browser.newContext({ viewport: { width: WIDTH, height: HEIGHT }, deviceScaleFactor: 1 });
  const page = await context.newPage();

  const assets = [
    {
      name: 'cover-1-demos.jpg',
      html: buildCoverHtml(baseUrl, {
        accent1: '#38bdf8',
        accent2: '#10b981',
        label: 'نمونه‌کارها',
        sub: '+۱۴۰ طرح زنده',
        iconSvg: `<svg width="130" height="130" viewBox="0 0 24 24" fill="none" stroke="#6ee7b7" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="3"/><path d="M8 21h8M12 17v4"/><path d="M7 9h4M7 12h10"/></svg>`,
      }),
    },
    { name: 'story-1-demos.jpg', html: buildStory1Demos(baseUrl) },
    {
      name: 'cover-2-pricing.jpg',
      html: buildCoverHtml(baseUrl, {
        accent1: '#fbbf24',
        accent2: '#f97316',
        label: 'تعرفه و آفر',
        sub: 'پکیج ۲۰ میلیونی',
        iconSvg: `<svg width="130" height="130" viewBox="0 0 24 24" fill="none" stroke="#fde68a" stroke-width="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><circle cx="7" cy="7" r="1.5" fill="#fde68a"/></svg>`,
      }),
    },
    { name: 'story-2-pricing.jpg', html: buildStory2Pricing(baseUrl) },
    {
      name: 'cover-3-services.jpg',
      html: buildCoverHtml(baseUrl, {
        accent1: '#60a5fa',
        accent2: '#8b5cf6',
        label: 'خدمات ما',
        sub: 'شاپرک • ترب • سئو',
        iconSvg: `<svg width="130" height="130" viewBox="0 0 24 24" fill="none" stroke="#93c5fd" stroke-width="2"><path d="M12 2L15 8.5L22 9.3L17 14L18.2 21L12 17.7L5.8 21L7 14L2 9.3L9 8.5L12 2Z"/></svg>`,
      }),
    },
    { name: 'story-3-services.jpg', html: buildStory3Services(baseUrl) },
    {
      name: 'cover-4-order.jpg',
      html: buildCoverHtml(baseUrl, {
        accent1: '#34d399',
        accent2: '#2563eb',
        label: 'نحوه سفارش',
        sub: 'تحویل ۴۸ ساعته',
        iconSvg: `<svg width="130" height="130" viewBox="0 0 24 24" fill="none" stroke="#6ee7b7" stroke-width="2.2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,
      }),
    },
    { name: 'story-4-order.jpg', html: buildStory4Order(baseUrl) },
  ];

  for (const item of assets) {
    await page.setContent(item.html, { waitUntil: 'networkidle' });
    await page.evaluate(async () => {
      await document.fonts.ready;
      const imgs = Array.from(document.images);
      await Promise.all(
        imgs.map((img) =>
          img.complete ? Promise.resolve() : new Promise((r) => { img.onload = r; img.onerror = r; })
        )
      );
    });
    const outPath = path.join(OUT_DIR, item.name);
    await page.screenshot({ path: outPath, type: 'jpeg', quality: 94 });
    console.log(`[highlight] Saved ${item.name}`);
  }

  await browser.close();
  server.close();
  console.log('[done] All 8 highlight covers & stories generated!');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
