import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';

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

      // Permanent anti-white-screen protection behind ArvanCloud CDN:
      // 1. Keep Vite's unique content-hashed path (/assets/index-<hash>.js & /assets/index-<hash>.css)
      //    in index.html so ArvanCloud's Iranian edge POPs (which ignore ?v= query strings on static files)
      //    ALWAYS get a 100% cache MISS and never serve the poisoned Nov 26 /assets/app.js cache.
      // 2. Also copy the fresh bundle to /assets/pashalan-v2.js, /assets/app.js, and all historical
      //    index-*.js hashes so any browser holding a previous index.html also gets HTTP 200.
      if (fs.existsSync(assetsDir) && fs.existsSync(indexHtml)) {
        let htmlContent = fs.readFileSync(indexHtml, 'utf8');
        // Remove unnecessary crossorigin attributes on same-origin /assets/ tags to prevent CDN/CORS mismatches
        htmlContent = htmlContent
          .replace(/<script type="module" crossorigin src="\/assets\//g, '<script type="module" src="/assets/')
          .replace(/<link rel="modulepreload" crossorigin href="\/assets\//g, '<link rel="modulepreload" href="/assets/')
          .replace(/<link rel="stylesheet" crossorigin href="\/assets\//g, '<link rel="stylesheet" href="/assets/');
        fs.writeFileSync(indexHtml, htmlContent, 'utf8');
        fs.copyFileSync(indexHtml, notFoundHtml);

        const jsMatch = htmlContent.match(/\/assets\/(index-[A-Za-z0-9_.-]+\.js)/);
        const cssMatch = htmlContent.match(/\/assets\/(index-[A-Za-z0-9_.-]+\.css)/);
        const filesInAssets = fs.readdirSync(assetsDir);
        const mainJs =
          (jsMatch && jsMatch[1]) ||
          filesInAssets.find((f) => f.startsWith('index-') && f.endsWith('.js')) ||
          null;
        const mainCss =
          (cssMatch && cssMatch[1]) ||
          filesInAssets.find((f) => f.startsWith('index-') && f.endsWith('.css')) ||
          null;

        const legacyJsNames = [
          'pashalan-v2.js',
          'app.js',
          'index.js',
          // Exact verified hashes from all GitHub Pages deployments (Nov 24 - Nov 28)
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
        const legacyVendorStubs = [
          'jsx-dev-runtime-D7BnGtkn.js',
          'rolldown-runtime-WkwZ5CU-.js',
          'icons-vendor-EWqu_r2r.js',
          'react-vendor-By_yegH-.js',
          'catalog-data-BTMONhmh.js',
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

        for (const stub of legacyVendorStubs) {
          const stubPath = path.join(assetsDir, stub);
          if (!fs.existsSync(stubPath)) {
            fs.writeFileSync(stubPath, 'export {};\n', 'utf8');
          }
        }

        if (mainCss) {
          const srcCss = path.join(assetsDir, mainCss);
          if (fs.existsSync(srcCss)) {
            for (const alias of legacyCssNames) {
              const dest = path.join(assetsDir, alias);
              if (dest !== srcCss) {
                fs.copyFileSync(srcCss, dest);
              }
            }
          }
        }

        // Pre-create static index.html for EVERY route in sitemap.xml + editorial feed so GitHub Pages always returns HTTP 200 (never 404) for Googlebot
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
          const routeDir = path.join(distDir, route);
          fs.mkdirSync(routeDir, { recursive: true });
          const canonicalUrl = `https://pashalan.ir/${route}`;
          const routeHtml = htmlContent
            .replace(
              /<link rel="canonical" href="https:\/\/pashalan\.ir\/" \/>/,
              `<link rel="canonical" href="${canonicalUrl}" />`
            )
            .replace(
              /<meta property="og:url" content="https:\/\/pashalan\.ir\/" \/>/,
              `<meta property="og:url" content="${canonicalUrl}" />`
            );
          fs.writeFileSync(path.join(routeDir, 'index.html'), routeHtml, 'utf8');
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
          chunkFileNames: 'assets/[name].js',
          manualChunks(id: string) {
            if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
              return 'chunk-react';
            }
            if (id.includes('node_modules/lucide-react')) {
              return 'chunk-icons';
            }
            if (id.includes('megaTemplatesCatalog') || id.includes('spatialCatalog')) {
              return 'chunk-catalog';
            }
            if (
              id.includes('contentPagesData') ||
              id.includes('pluginsCatalog') ||
              id.includes('hostingDomainsCatalog')
            ) {
              return 'chunk-content';
            }
            if (
              id.includes('instagramShopDemosCatalog') ||
              id.includes('instagramToSitePillarData') ||
              id.includes('InstagramPillarArticleView') ||
              id.includes('InstagramConvertedShopModal') ||
              id.includes('ReelsPromoStudio')
            ) {
              return 'chunk-ig';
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
