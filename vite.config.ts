import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';
import { resolveSeoForPathname } from './src/utils/seoManager';

function escapeHtmlAttr(str: string): string {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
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

      // Ultra-lightweight code-split delivery optimized for Iranian mobile connections:
      // 1. Real React.lazy route/modal code splitting cuts initial home JS download in half.
      // 2. Strips same-origin crossorigin attributes and copies main entry JS/CSS to all historical aliases
      //    (fixing the CSS regex so it ONLY matches real <link rel="stylesheet"> tags).
      if (fs.existsSync(assetsDir) && fs.existsSync(indexHtml)) {
        let htmlContent = fs.readFileSync(indexHtml, 'utf8');

        const jsTagMatch = htmlContent.match(
          /<script[^>]*src="\/assets\/([A-Za-z0-9_.-]+\.js)"[^>]*>/
        );
        const cssTagMatch = htmlContent.match(
          /<link[^>]*rel="stylesheet"[^>]*href="\/assets\/([A-Za-z0-9_.-]+\.css)"[^>]*>/
        );
        const filesInAssets = fs.readdirSync(assetsDir);
        const mainJs =
          (jsTagMatch && jsTagMatch[1]) ||
          filesInAssets.find((f) => f.startsWith('index-') && f.endsWith('.js')) ||
          null;
        const mainCss =
          (cssTagMatch && cssTagMatch[1]) ||
          filesInAssets.find((f) => f.startsWith('index-') && f.endsWith('.css')) ||
          null;

        const buildStamp = Date.now().toString(36);
        const primaryJsPath = mainJs ? `/assets/${mainJs}` : '/assets/pashalan-v2.js';
        const backupJsPath = `/assets/pashalan-v2.js?v=${buildStamp}`;
        const primaryCssPath = mainCss ? `/assets/${mainCss}` : '/assets/pashalan-v2.css';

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
          )
          .replace('__PASHALAN_PRIMARY_JS__', primaryJsPath)
          .replace('__PASHALAN_BACKUP_JS__', backupJsPath)
          .replace('__PASHALAN_PRIMARY_CSS__', primaryCssPath);

        fs.writeFileSync(indexHtml, htmlContent, 'utf8');
        fs.copyFileSync(indexHtml, notFoundHtml);

        const legacyJsNames = [
          'pashalan-v2.js',
          'app.js',
          'index.js',
          // Exact verified hashes from all GitHub Pages deployments (Nov 24 - Nov 28)
          'pashalan-core-BtGTTvCN.js',
          'pashalan-core-DjCTcZI9.js',
          'pashalan-core-BrAbSxB7.js',
          'index-sHhbe3Nq.js',
          'index-_gK-4tGB.js',
          'index-Bv5d0zYP.js',
          'index-C__s_gR-.js',
          'index-C_DWr0Ry.js',
          'index-C-HicuYO.js',
          'index-B1IaaUOu.js',
          'index-pbKbENIy.js',
          'index-CTlEUIQJ.js',
          'index-CKFRO5cX.js',
          'index-6DiAWFBa.js',
          'index-VPH5WKew.js',
          'index-DZBfgMuu.js',
          'index-CP_4UcAb.js',
          'index-Bk2vOT_p.js',
          'index-UoU5spri.js',
          'index-BpZTsJgG.js',
          'index-C-SyN6aS.js',
          'index-BhacnjE9.js',
          'index-BIFUKSbS.js',
          'index-BvjG_j24.js',
          'index-BfPKz33B.js',
          'index-CUXg0d1S.js',
          'index-CObQ4Yic.js',
          'index-Bbr3Ptoe.js',
          'index-DYLn_9Uj.js',
        ];
        const legacyCssNames = [
          'pashalan-v2.css',
          'app.css',
          'index.css',
          // Exact verified CSS hashes from all GitHub Pages deployments (Nov 24 - Nov 28)
          'index-DwIW24Zq.css',
          'index-CGQ3eUJH.css',
          'index-BRCwNItw.css',
          'index-CJlvsXUw.css',
          'index-CrrCkt6Z.css',
          'index-Bm_oID7v.css',
          'index-GA6SmLUq.css',
          'index-DVzZyg9M.css',
          'index-zK14iApv.css',
          'index-xqO56WEK.css',
          'index-DVa64PmZ.css',
          'index-BjjXo4zz.css',
        ];

        if (mainJs) {
          const srcJs = path.join(assetsDir, mainJs);
          if (fs.existsSync(srcJs)) {
            for (const alias of legacyJsNames) {
              const dest = path.join(assetsDir, alias);
              if (dest !== srcJs) {
                fs.copyFileSync(srcJs, dest);
              }
            }
          }
        }

        if (mainCss) {
          const srcCss = path.join(assetsDir, mainCss);
          if (fs.existsSync(srcCss)) {
            fs.copyFileSync(srcCss, path.join(distDir, 'pashalan-style.css'));
            for (const alias of legacyCssNames) {
              const dest = path.join(assetsDir, alias);
              if (dest !== srcCss) {
                fs.copyFileSync(srcCss, dest);
              }
            }
          }
        }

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
            desc: 'پیش‌نمایش زنده ۱۰ وب‌سایت فروشگاهی واقعی ساخته‌شده برای ۱۰ پیج پرفروش اینستاگرام ایران با لوگو، شماره تماس و محصولات واقعی.',
          },
          {
            route: 'demo/shikopickmantoo',
            title: 'فروشگاه رسمی مزون شیک و پیک مانتو (shikopickmanto.ir) | خرید آنلاین مانتو و ست مجلسی',
            desc: 'وب‌سایت رسمی مزون شیک و پیک مانتو (@shikopickmantoo) — ۷ سال سابقه فروش تک و عمده مانتو و کت مجلسی با جدول سایزبندی ۳۶ تا ۴۸ و خرید ۴ قسطه اسنپ‌پی.',
          },
          {
            route: 'demo/tezz-shoes',
            title: 'فروشگاه رسمی کتونی دخترانه تِز بازار بزرگ تهران (tezzshoes.ir) | خرید تک و عمده',
            desc: 'وب‌سایت رسمی تولیدی و فروشگاه کتونی دخترانه تِز (@tezz.shoes) در بازار بزرگ تهران با ۱۰ سال سابقه، تسویه درب منزل تهران و خرید ۴ قسطه اسنپ‌پی.',
          },
          {
            route: 'demo/bermehgallery',
            title: 'گالری طلا و جواهرات بِرمِه شهرک غرب لیدوما (bermehgallery.com) | طلا ۱۸ عیار',
            desc: 'وب‌سایت رسمی گالری طلا و جواهرات برمه (@bermehgallery) — شهرک غرب مجتمع لیدوما واحد ۱۵. محاسبه خودکار قیمت با نرخ لحظه‌ای طلای ۱۸ عیار و فاکتور رسمی.',
          },
          {
            route: 'demo/seraj-zar',
            title: 'گالری طلای سراج زر | طراحی آنلاین پلاک اسم طلا ۱۸ عیار (serajzar.com)',
            desc: 'وب‌سایت رسمی گالری طلای سراج زر (@seraj_zar) — تلفیق هنر خط و طلا، طراحی آنلاین و سفارش پلاک اسم طلا ۱۸ عیار و دستبند چرم و طلا.',
          },
          {
            route: 'demo/talashams1',
            title: 'گالری طلا شمس (talashams.ir) | فروش طلا ۱۸ عیار کم‌اجرت با فاکتور رسمی',
            desc: 'وب‌سایت رسمی گالری طلا شمس (@talashams1) — فروش آنلاین النگو، سرویس، نیم‌ست و انگشتر طلا ۱۸ عیار با کمترین اجرت و ارسال بیمه‌شده به سراسر کشور.',
          },
          {
            route: 'demo/kifokafshtork1',
            title: 'فروشگاه رسمی کیف و کفش ترک (kifokafshtork.ir) | ۹ سال سابقه واردات مستقیم',
            desc: 'وب‌سایت رسمی فروشگاه کیف و کفش ترک (@kifokafshtork1) — خرید آنلاین کیف زنانه، کفش مجلسی و نیم‌بوت وارداتی ترک با خرید ۴ قسطه اسنپ‌پی.',
          },
          {
            route: 'demo/majlesi-arzan',
            title: 'مزون لباس مجلسی ارزان (majlesiarzan.ir) | تولیدی لباس مجلسی با ارسال پیشتاز رایگان',
            desc: 'وب‌سایت رسمی مزون لباس مجلسی ارزان (@majlesi_arzan) — خرید ماکسی، پیراهن شب و سرهمی مجلسی از سایز ۳۶ تا ۵۲ به قیمت تولیدی با ارسال رایگان.',
          },
          {
            route: 'demo/mantomodel',
            title: 'گالری مانتو مدل (mantomodel.ir) | خرید آنلاین مانتو کتی و پالتو با ارسال رایگان',
            desc: 'وب‌سایت رسمی گالری مانتو مدل (@mantomodel) — فروش آنلاین جدیدترین مدل‌های مانتو کتی، پالتو و ست اداری با ارسال رایگان به سراسر ایران.',
          },
          {
            route: 'demo/zarvan-gallery021',
            title: 'گالری زیورآلات و بدلیجات زروان ۰۲۱ (zarvangallery.ir) | ژوپینگ و استیل رنگ‌ثابت',
            desc: 'وب‌سایت رسمی گالری زیورآلات زروان ۰۲۱ (@zarvan_gallery021) — عرضه انواع نیم‌ست ژوپینگ، بنگل کارتیه و بدلیجات رنگ‌ثابت با ضمانت کتبی.',
          },
          {
            route: 'demo/fashion-zivaralat',
            title: 'گالری فشن زیورآلات و نقره مارک (fashionzivaralat.ir) | سرویس نقره ۹۲۵ و ونکلیف',
            desc: 'وب‌سایت رسمی گالری فشن زیورآلات (@fashion_zivaralat) — فروش آنلاین سرویس نقره ۹۲۵ ایتالیایی و کالکشن ونکلیف، تیفانی و بولگاری با آبکاری طلا.',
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
