import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';
import { BLOG_ARTICLES } from './src/data/contentPagesData';
import { CATEGORY_SHELVES } from './src/data/megaTemplatesCatalog';
import { PRO_PLUGINS_CATALOG } from './src/data/pluginsCatalog';
import { resolveSeoForPathname } from './src/utils/seoManager';

function escapeHtmlAttr(str: string): string {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildRouteSemanticBodyHtml(route: string): string | null {
  if (route.startsWith('blog/')) {
    const slug = route.slice('blog/'.length).trim();
    const article = BLOG_ARTICLES.find((a) => a.slug === slug || a.id === slug);
    if (!article) return null;

    const takeawaysHtml = (article.keyTakeaways || [])
      .map(
        (item) =>
          `<li style="margin-bottom:8px;line-height:1.85;color:#1E293B;font-size:14px;">${escapeHtmlAttr(item)}</li>`
      )
      .join('');

    const sectionsHtml = (article.sections || [])
      .map(
        (sec) => `
          <section style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:18px;padding:22px;margin-bottom:16px;">
            <h2 style="font-size:18px;font-weight:900;color:#0F172A;margin:0 0 10px;">${escapeHtmlAttr(sec.heading)}</h2>
            <p style="font-size:14px;line-height:1.95;color:#334155;margin:0;">${escapeHtmlAttr(sec.body)}</p>
          </section>`
      )
      .join('');

    return `
      <article style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:20px;padding:24px;margin-top:20px;">
        <div style="font-size:13px;color:#475569;margin-bottom:14px;">
          <strong>نویسنده:</strong> ${escapeHtmlAttr(article.author)} (${escapeHtmlAttr(article.authorRole)}) •
          <strong>دسته‌بندی:</strong> ${escapeHtmlAttr(article.category)} •
          <strong>زمان مطالعه:</strong> ${escapeHtmlAttr(article.readTime)} •
          <strong>تاریخ انتشار:</strong> ${escapeHtmlAttr(article.publishDate)}
        </div>
        ${
          article.humanExperienceNote
            ? `<div style="background:#F0FDF4;border:1px solid #BBF7D0;border-radius:14px;padding:12px 16px;font-size:13px;color:#166534;margin-bottom:16px;"><strong>تجربه میدانی پاشالان:</strong> ${escapeHtmlAttr(article.humanExperienceNote)}</div>`
            : ''
        }
        <div style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:16px;padding:18px;margin-bottom:20px;">
          <h2 style="font-size:16px;font-weight:900;color:#0F172A;margin:0 0 10px;">نکات کلیدی و خلاصه مدیریتی مقاله</h2>
          <ul style="margin:0;padding-right:20px;">${takeawaysHtml}</ul>
        </div>
        ${sectionsHtml}
      </article>`;
  }

  if (route.startsWith('plugin/')) {
    const slug = route.slice('plugin/'.length).trim();
    const plugin = PRO_PLUGINS_CATALOG.find((p) => p.slug === slug || p.id === slug);
    if (!plugin) return null;

    const overviewHtml = (plugin.overviewParagraphs || [])
      .map(
        (para: string) =>
          `<p style="font-size:14px;line-height:1.9;color:#334155;margin:0 0 12px;">${escapeHtmlAttr(para)}</p>`
      )
      .join('');
    const deliverablesHtml = (plugin.deliverables || [])
      .map(
        (d: string) =>
          `<li style="margin-bottom:6px;font-size:13px;color:#334155;">${escapeHtmlAttr(d)}</li>`
      )
      .join('');
    const faqsHtml = (plugin.faqs || [])
      .map(
        (faq: { q: string; a: string }) =>
          `<div style="margin-bottom:10px;"><strong style="display:block;font-size:13px;color:#0F172A;">${escapeHtmlAttr(faq.q)}</strong><span style="font-size:13px;color:#475569;">${escapeHtmlAttr(faq.a)}</span></div>`
      )
      .join('');

    return `
      <article style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:20px;padding:24px;margin-top:20px;">
        <h2 style="font-size:18px;font-weight:900;color:#0F172A;margin:0 0 10px;">معرفی تخصصی ${escapeHtmlAttr(plugin.title)}</h2>
        <p style="font-size:14px;line-height:1.9;color:#334155;margin:0 0 16px;">${escapeHtmlAttr(plugin.description)}</p>
        ${overviewHtml}
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px;margin-top:14px;">
          <div style="border:1px solid #E2E8F0;border-radius:16px;padding:16px;">
            <h3 style="font-size:15px;font-weight:900;color:#0F172A;margin:0 0 10px;">اقلام و امکانات تحویلی</h3>
            <ul style="margin:0;padding-right:18px;">${deliverablesHtml}</ul>
          </div>
          <div style="border:1px solid #E2E8F0;border-radius:16px;padding:16px;">
            <h3 style="font-size:15px;font-weight:900;color:#0F172A;margin:0 0 10px;">پرسش‌های متداول افزونه</h3>
            ${faqsHtml}
          </div>
        </div>
      </article>`;
  }

  if (route.startsWith('industry/')) {
    const catId = route.slice('industry/'.length).trim();
    const shelf = CATEGORY_SHELVES.find((s) => s.id === catId);
    if (!shelf) return null;

    return `
      <section style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:20px;padding:24px;margin-top:20px;">
        <h2 style="font-size:18px;font-weight:900;color:#0F172A;margin:0 0 10px;">لیست قالب‌ها و دموهای زنده ${escapeHtmlAttr(shelf.title)}</h2>
        <p style="font-size:14px;color:#334155;line-height:1.9;margin:0;">${escapeHtmlAttr(shelf.subtitle)} (${escapeHtmlAttr(shelf.badgeText)}) — قابلیت تست رایگان نام و لوگوی برند شما قبل از سفارش همراه با ۶ ماه هاست ابری رایگان و دامنه رایگان.</p>
      </section>`;
  }

  return null;
}

function githubPagesSpaFallbackPlugin() {
  return {
    name: 'github-pages-spa-fallback',
    closeBundle() {
      const distDir = path.resolve(import.meta.dirname, 'dist');
      const indexHtml = path.join(distDir, 'index.html');
      const notFoundHtml = path.join(distDir, '404.html');
      const noJekyllFile = path.join(distDir, '.nojekyll');
      const assetsDir = path.join(distDir, 'assets');

      if (fs.existsSync(distDir)) {
        fs.writeFileSync(noJekyllFile, '');
      }

      if (fs.existsSync(assetsDir) && fs.existsSync(indexHtml)) {
        let htmlContent = fs.readFileSync(indexHtml, 'utf8');

        htmlContent = htmlContent
          .replace(
            /<script type="module" crossorigin src="\/assets\//g,
            '<script type="module" src="/assets/'
          )
          .replace(
            /<link rel="modulepreload" crossorigin href="\/assets\//g,
            '<link rel="modulepreload" href="/assets/'
          )
          .replace(
            /<link rel="stylesheet"(?:\s+crossorigin)? href="(\/assets\/[A-Za-z0-9_.-]+\.css)">/g,
            '<link rel="preload" as="style" href="$1" onload="this.onload=null;this.rel=\'stylesheet\'"><noscript><link rel="stylesheet" href="$1"></noscript>'
          );

        fs.writeFileSync(indexHtml, htmlContent, 'utf8');

        // Make 404.html explicitly noindex so any non-existent asset or dead URL returning HTTP 404 on GitHub Pages
        // is never treated as an indexable candidate by Googlebot.
        const notFoundContent = htmlContent.replace(
          /<meta\s+name="robots"\s+content="[^"]*"\s*\/>/,
          '<meta name="robots" content="noindex, nofollow, noarchive" />\n    <meta name="googlebot" content="noindex, nofollow, noarchive" />'
        );
        fs.writeFileSync(notFoundHtml, notFoundContent, 'utf8');

        // Pre-create static HTML for EVERY route in sitemap.xml + editorial feed so GitHub Pages
        // always returns direct HTTP 200 (never 404 or soft-404 duplicate) for Googlebot.
        const routeSet = new Set<string>([
          'open',
          'llms-live',
          'api/open',
          'blog',
          'blog/convert-instagram-followers-to-website-buyers',
          'templates',
          'tools',
          'services',
          'about',
          'contact',
          'calculator',
          'domain-checker',
          'ai-studio',
          'tracker',
          'auth',
          'reels-promo',
          'hosting',
          'domains',
        ]);

        const sitemapPath = path.resolve(import.meta.dirname, 'public', 'sitemap.xml');
        if (fs.existsSync(sitemapPath)) {
          const xml = fs.readFileSync(sitemapPath, 'utf8');
          const matches = xml.matchAll(/<loc>https:\/\/pashalan\.ir\/([^<]+)<\/loc>/g);
          for (const m of matches) {
            const cleanRoute = m[1].replace(/^\/+|\/+$/g, '').trim();
            if (cleanRoute && !/\.[a-z0-9]{1,6}$/i.test(cleanRoute)) {
              routeSet.add(cleanRoute);
            }
          }
        }

        const feedPath = path.resolve(
          import.meta.dirname,
          'public',
          'data',
          'auto-editorial-feed.json'
        );
        if (fs.existsSync(feedPath)) {
          try {
            const feed = JSON.parse(fs.readFileSync(feedPath, 'utf8'));
            if (feed && Array.isArray(feed.articles)) {
              for (const art of feed.articles) {
                if (art && typeof art.slug === 'string' && art.slug.trim()) {
                  routeSet.add(`blog/${art.slug.trim()}`);
                }
              }
            }
          } catch {
            // ignore
          }
        }

        for (const route of routeSet) {
          const meta = resolveSeoForPathname(`/${route}`);
          const canonicalUrl =
            route === 'open' || route === 'llms-live' || route === 'api/open'
              ? 'https://pashalan.ir/'
              : meta.canonicalUrl || `https://pashalan.ir/${route}`;

          const safeTitle = escapeHtmlAttr(meta.title);
          const safeDesc = escapeHtmlAttr(meta.description);
          const safeKeywords = escapeHtmlAttr(meta.keywords);
          const routeJsonLd = JSON.stringify(meta.jsonLd);
          const semanticExtraBody = buildRouteSemanticBodyHtml(route);

          let routeHtml = htmlContent
            .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
            .replace(
              /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
              `<meta name="description" content="${safeDesc}" />`
            )
            .replace(
              /<meta\s+name="keywords"\s+content="[^"]*"\s*\/>/,
              `<meta name="keywords" content="${safeKeywords}" />`
            )
            .replace(
              /<link rel="canonical" href="https:\/\/pashalan\.ir\/" \/>/,
              `<link rel="canonical" href="${canonicalUrl}" />`
            )
            .replace(
              /<meta property="og:url" content="https:\/\/pashalan\.ir\/" \/>/,
              `<meta property="og:url" content="${canonicalUrl}" />`
            )
            .replace(
              /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
              `<meta property="og:title" content="${safeTitle}" />`
            )
            .replace(
              /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
              `<meta property="og:description" content="${safeDesc}" />`
            )
            .replace(
              /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
              `<meta name="twitter:title" content="${safeTitle}" />`
            )
            .replace(
              /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
              `<meta name="twitter:description" content="${safeDesc}" />`
            )
            .replace(
              '</head>',
              `    <script id="pashalan-dynamic-jsonld" type="application/ld+json">${routeJsonLd}</script>\n  </head>`
            )
            .replace(
              /<h1[\s\S]*?<\/h1>/,
              `<h1 style="font-size:clamp(22px,3.6vw,38px);font-weight:900;line-height:1.38;color:#FFFFFF;margin:0 0 14px;">${safeTitle}</h1>`
            )
            .replace(
              /<p\s+style="font-size:14px;line-height:1\.9;color:#CBD5E1;max-width:880px;margin:0 0 22px;"\s*>[\s\S]*?<\/p>/,
              `<p style="font-size:14px;line-height:1.9;color:#CBD5E1;max-width:880px;margin:0 0 22px;">${safeDesc}</p>`
            );

          if (semanticExtraBody) {
            routeHtml = routeHtml.replace('</main>', `${semanticExtraBody}\n        </main>`);
          }

          // Write BOTH dist/<route>.html (so GitHub Pages serves /<route> directly with HTTP 200 and zero 301 redirect)
          // AND dist/<route>/index.html (so /<route>/ with trailing slash also returns HTTP 200)
          const routeHtmlFile = path.join(distDir, `${route}.html`);
          fs.mkdirSync(path.dirname(routeHtmlFile), { recursive: true });
          fs.writeFileSync(routeHtmlFile, routeHtml, 'utf8');

          const routeDir = path.join(distDir, route);
          fs.mkdirSync(routeDir, { recursive: true });
          fs.writeFileSync(path.join(routeDir, 'index.html'), routeHtml, 'utf8');
        }

        // Pre-render private No-Index DM outreach demo routes (/demo and /demo/:slug)
        // These routes return HTTP 200 for instant loading in Instagram's in-app browser,
        // carry strict <meta name="robots" content="noindex, nofollow, noarchive" />,
        // and are NEVER listed in sitemap.xml.
        const noIndexDemos = [
          {
            route: 'demo',
            title: 'لیست ۱۰ وب‌سایت واقعی ساخته‌شده برای پیج‌های اینستاگرام (No-Index) — پاشالان',
            desc: 'پیش‌نمایش زنده ۱۰ وب‌سایت فروشگاهی واقعی ساخته‌شده برای ۱۰ پیج پرفروش اینستاگرام ایران با برند، شماره تماس و محصولات واقعی.',
          },
          {
            route: 'demo/pooshake-irani1398',
            title: 'پوشاک ایرانی | خرید آنلاین مانتو، شومیز و ست زنانه',
            desc: 'فروشگاه آنلاین پوشاک ایرانی (@pooshake_irani1398) — عرضه مستقیم مانتو، شومیز، پالتو و ست مجلسی با ارسال فوری به سراسر کشور.',
          },
          {
            route: 'demo/majlesi-arzan',
            title: 'مزون مجلسی ارزان | تولید و پخش لباس مجلسی زنانه',
            desc: 'مزون مجلسی ارزان (@majlesi_arzan) — خرید آنلاین انواع ماکسی، پیراهن شب و لباس مجلسی زنانه به قیمت تولیدی.',
          },
          {
            route: 'demo/boutique-mann',
            title: 'بوتیک من | فروشگاه تخصصی پوشاک و استایل زنانه',
            desc: 'بوتیک من (@boutique_mann) — جدیدترین کالکشن مانتو، شلوار، شومیز و استایل روزمره زنانه با تضمین کیفیت دوخت و پارچه.',
          },
          {
            route: 'demo/kifokafshtork1',
            title: 'کیف و کفش ترک | واردات مستقیم کیف و کفش زنانه',
            desc: 'فروشگاه کیف و کفش ترک (@kifokafshtork1) — ۹ سال سابقه عرضه مستقیم کیف زنانه، کفش مجلسی، کتونی و نیم‌بوت وارداتی.',
          },
          {
            route: 'demo/hooragold',
            title: 'گالری طلای حورا | طلا ۱۸ عیار با فاکتور رسمی',
            desc: 'گالری طلای حورا (@hooragold) — خرید آنلاین گردنبند، دستبند، انگشتر و نیم‌ست طلا ۱۸ عیار با نرخ لحظه‌ای و فاکتور رسمی اتحادیه.',
          },
          {
            route: 'demo/brand-sport',
            title: 'برند اسپرت | فروشگاه تخصصی کتونی و پوشاک ورزشی',
            desc: 'فروشگاه برند اسپرت (@brand_sport) — بورس جدیدترین مدل‌های کتونی اورجینال و مسترکوالیتی و ست‌های ورزشی با ضمانت تعویض سایز.',
          },
          {
            route: 'demo/pooshesh-jonoobi',
            title: 'پوشش جنوبی | مزون تخصصی عبا، شومیز و پوشاک زنانه',
            desc: 'مزون پوشش جنوبی (@pooshesh__jonoobi) — طراحی و دوخت انواع عبا، مانتو عربی، ساحلی و پوشاک مجلسی زنانه با ارسال به سراسر ایران.',
          },
          {
            route: 'demo/maryammakeup',
            title: 'مریم میکاپ | فروشگاه محصولات آرایشی و مراقبت پوست اورجینال',
            desc: 'فروشگاه مریم میکاپ (@maryammakeup__) — عرضه مستقیم لوازم آرایشی، روتین پوستی و محصولات مراقبت مو با ضمانت اصالت کالا.',
          },
          {
            route: 'demo/fatima-zivaralat',
            title: 'گالری زیورآلات فاطیما | نقره ۹۲۵ و بدلیجات رنگ‌ثابت',
            desc: 'گالری زیورآلات فاطیما (@fatima.zivaralat) — فروش آنلاین سرویس نقره عیار ۹۲۵، ژوپینگ و اکسسوری‌های رنگ‌ثابت با ضمانت کیفیت.',
          },
          {
            route: 'demo/piano-off2017',
            title: 'بوتیک پیانو | فروش ویژه پوشاک و استایل کژوال',
            desc: 'بوتیک پیانو (@piano_off2017) — حراج و فروش مستقیم انواع هودی، تیشرت، شلوار جین و استایل اسپرت با ارسال سریع.',
          },
          // Legacy demo slugs retained as noindex fallbacks
          {
            route: 'demo/shikopickmantoo',
            title: 'مزون شیک و پیک مانتو | خرید آنلاین مانتو و ست مجلسی',
            desc: 'فروشگاه آنلاین مزون شیک و پیک مانتو با جدول سایزبندی و خرید اقساطی.',
          },
          {
            route: 'demo/tezz-shoes',
            title: 'فروشگاه کتونی تِز | خرید تک و عمده کتونی',
            desc: 'فروشگاه کتونی دخترانه تِز با ارسال سریع به سراسر ایران.',
          },
          {
            route: 'demo/bermehgallery',
            title: 'گالری طلا و جواهرات بِرمِه | طلا ۱۸ عیار',
            desc: 'گالری طلا و جواهرات برمه با محاسبه خودکار نرخ لحظه‌ای طلای ۱۸ عیار.',
          },
          {
            route: 'demo/seraj-zar',
            title: 'گالری طلای سراج زر | پلاک اسم طلا ۱۸ عیار',
            desc: 'گالری طلای سراج زر — طراحی و ساخت پلاک اسم طلا ۱۸ عیار.',
          },
          {
            route: 'demo/talashams1',
            title: 'گالری طلا شمس | طلا ۱۸ عیار کم‌اجرت',
            desc: 'گالری طلا شمس — فروش آنلاین طلا ۱۸ عیار با فاکتور رسمی.',
          },
          {
            route: 'demo/mantomodel',
            title: 'گالری مانتو مدل | مانتو کتی و پالتو',
            desc: 'گالری مانتو مدل — فروش آنلاین جدیدترین مدل‌های مانتو کتی و پالتو.',
          },
          {
            route: 'demo/zarvan-gallery021',
            title: 'گالری زیورآلات زروان | ژوپینگ و استیل رنگ‌ثابت',
            desc: 'گالری زیورآلات زروان — عرضه انواع نیم‌ست ژوپینگ و استیل رنگ‌ثابت.',
          },
          {
            route: 'demo/fashion-zivaralat',
            title: 'گالری فشن زیورآلات | نقره ۹۲۵ و اکسسوری',
            desc: 'گالری فشن زیورآلات — فروش آنلاین سرویس نقره ۹۲۵ و اکسسوری.',
          },
        ];

        for (const demo of noIndexDemos) {
          const safeTitle = escapeHtmlAttr(demo.title);
          const safeDesc = escapeHtmlAttr(demo.desc);
          const demoUrl = `https://pashalan.ir/${demo.route}`;
          const demoHtml = htmlContent
            .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
            .replace(
              /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
              `<meta name="description" content="${safeDesc}" />`
            )
            .replace(
              /<meta\s+name="robots"\s+content="[^"]*"\s*\/>/,
              '<meta name="robots" content="noindex, nofollow, noarchive" />\n    <meta name="googlebot" content="noindex, nofollow, noarchive" />'
            )
            .replace(
              /<link rel="canonical" href="https:\/\/pashalan\.ir\/" \/>/,
              `<link rel="canonical" href="${demoUrl}" />`
            )
            .replace(
              /<meta property="og:url" content="https:\/\/pashalan\.ir\/" \/>/,
              `<meta property="og:url" content="${demoUrl}" />`
            )
            .replace(
              /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
              `<meta property="og:title" content="${safeTitle}" />`
            )
            .replace(
              /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
              `<meta property="og:description" content="${safeDesc}" />`
            )
            .replace(
              /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
              `<meta name="twitter:title" content="${safeTitle}" />`
            )
            .replace(
              /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
              `<meta name="twitter:description" content="${safeDesc}" />`
            )
            .replace(
              /<h1[\s\S]*?<\/h1>/,
              `<h1 style="font-size:clamp(22px,3.6vw,38px);font-weight:900;line-height:1.38;color:#FFFFFF;margin:0 0 14px;">${safeTitle}</h1>`
            )
            .replace(
              /<p\s+style="font-size:14px;line-height:1\.9;color:#CBD5E1;max-width:880px;margin:0 0 22px;"\s*>[\s\S]*?<\/p>/,
              `<p style="font-size:14px;line-height:1.9;color:#CBD5E1;max-width:880px;margin:0 0 22px;">${safeDesc}</p>`
            );

          const slugPart = demo.route.startsWith('demo/')
            ? demo.route.slice('demo/'.length)
            : '';
          const liveClonePath = slugPart
            ? path.resolve(import.meta.dirname, 'public', 'live-clones', `${slugPart}.html`)
            : '';
          const finalDemoHtml =
            liveClonePath && fs.existsSync(liveClonePath)
              ? fs.readFileSync(liveClonePath, 'utf8')
              : demoHtml;

          const demoHtmlFile = path.join(distDir, `${demo.route}.html`);
          fs.mkdirSync(path.dirname(demoHtmlFile), { recursive: true });
          fs.writeFileSync(demoHtmlFile, finalDemoHtml, 'utf8');

          const demoDir = path.join(distDir, demo.route);
          fs.mkdirSync(demoDir, { recursive: true });
          fs.writeFileSync(path.join(demoDir, 'index.html'), finalDemoHtml, 'utf8');
        }
      }
    },
  };
}

export default defineConfig(() => {
  return {
    base: '/',
    plugins: [
      react(),
      tailwindcss(),
      githubPagesSpaFallbackPlugin(),
    ],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    build: {
      target: 'es2020',
      sourcemap: false,
      rollupOptions: {
        output: {
          manualChunks(id: string) {
            if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
              return 'v-react';
            }
            if (id.includes('node_modules/lucide-react')) {
              return 'v-icons';
            }
            if (id.includes('src/data/megaTemplatesCatalog')) {
              return 'd-templates';
            }
            if (id.includes('src/data/spatialCatalog')) {
              return 'd-spatial';
            }
            if (id.includes('src/data/contentPagesData')) {
              return 'd-articles';
            }
            if (id.includes('src/data/pluginsCatalog')) {
              return 'd-plugins';
            }
            if (
              id.includes('src/components/PashalanAiAssistant') ||
              id.includes('src/components/DomainCheckerWidget') ||
              id.includes('src/components/SmartPackageQuiz')
            ) {
              return 'u-widgets';
            }
            if (
              id.includes('src/components/HeroShowcaseSlider') ||
              id.includes('src/components/TrumpCardsSection') ||
              id.includes('src/components/CategoryHorizontalShelf') ||
              id.includes('src/components/ProjectTrackerSection') ||
              id.includes('src/components/CaseStudiesSection') ||
              id.includes('src/components/PageSeoContentBlock')
            ) {
              return 'u-sections';
            }
            if (id.includes('src/utils/')) {
              return 'u-utils';
            }
            return undefined;
          },
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
