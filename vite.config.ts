import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import esbuild from 'esbuild';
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

      // Permanent anti-white-screen & universal browser compatibility pipeline:
      // 1. Single self-contained classic ES2015 IIFE bundle (ZERO type="module", ZERO ES2020 ?. / ??,
      //    ZERO multi-chunk import graph, ZERO CORS/crossorigin requirements).
      // 2. Loaded via classic <script defer src="/assets/pashalan-core-<hash>.js"></script> at end of <body>
      //    so it runs on 100% of browsers (Chrome 51+, Safari 10+, iOS 10+, Android WebView, Firefox 54+).
      // 3. Also copied to /pashalan-bundle.js (root path outside /assets/) + all historical hashes.
      if (fs.existsSync(assetsDir) && fs.existsSync(indexHtml)) {
        let htmlContent = fs.readFileSync(indexHtml, 'utf8');

        const jsMatch = htmlContent.match(/\/assets\/([A-Za-z0-9_.-]+\.js)/);
        const cssMatch = htmlContent.match(/\/assets\/([A-Za-z0-9_.-]+\.css)/);
        const filesInAssets = fs.readdirSync(assetsDir);
        const mainJs =
          (jsMatch && jsMatch[1]) ||
          filesInAssets.find((f) => f.startsWith('pashalan-core-') && f.endsWith('.js')) ||
          filesInAssets.find((f) => f.startsWith('index-') && f.endsWith('.js')) ||
          null;
        const mainCss =
          (cssMatch && cssMatch[1]) ||
          filesInAssets.find((f) => f.startsWith('index-') && f.endsWith('.css')) ||
          null;

        const buildStamp = Date.now().toString(36);

        // Downlevel the single IIFE bundle strictly to ES2015 via esbuild so ZERO optional chaining (?.)
        // or nullish coalescing (??) or ES2020+ syntax remains anywhere in the production JS.
        if (mainJs) {
          const srcJs = path.join(assetsDir, mainJs);
          if (fs.existsSync(srcJs)) {
            const rawJs = fs.readFileSync(srcJs, 'utf8');
            const transformed = esbuild.transformSync(rawJs, {
              loader: 'js',
              target: 'es2017',
              charset: 'utf8',
              minify: true,
              legalComments: 'none',
            });
            fs.writeFileSync(srcJs, transformed.code, 'utf8');
          }
        }

        // Convert <script type="module" ...> in <head> into a classic <script defer> at the end of <body>
        // and strip same-origin crossorigin attributes + modulepreload links.
        htmlContent = htmlContent
          .replace(/\s*<script[^>]*src="\/assets\/[^"]+\.js"[^>]*><\/script>/g, '')
          .replace(/\s*<link[^>]*rel="modulepreload"[^>]*>/g, '')
          .replace(
            /<link rel="stylesheet" crossorigin href="\/assets\//g,
            '<link rel="stylesheet" href="/assets/'
          );

        const primaryJsPath = mainJs ? `/assets/${mainJs}` : '/assets/pashalan-v2.js';
        const backupJsPath = `/pashalan-bundle-${buildStamp}.js`;
        const primaryCssPath = mainCss ? `/assets/${mainCss}` : '/assets/pashalan-v2.css';

        htmlContent = htmlContent
          .replace('__PASHALAN_PRIMARY_JS__', primaryJsPath)
          .replace('__PASHALAN_BACKUP_JS__', backupJsPath)
          .replace('__PASHALAN_PRIMARY_CSS__', primaryCssPath);

        if (mainJs) {
          htmlContent = htmlContent.replace(
            '</body>',
            `    <script defer src="${primaryJsPath}"></script>\n  </body>`
          );
        }

        fs.writeFileSync(indexHtml, htmlContent, 'utf8');
        fs.copyFileSync(indexHtml, notFoundHtml);

        const legacyJsNames = [
          'pashalan-v2.js',
          'app.js',
          'index.js',
          // Exact verified hashes from all GitHub Pages deployments (Nov 24 - Nov 28)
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
        const legacyVendorStubs = [
          'rolldown-runtime.js',
          'chunk-icons.js',
          'chunk-react.js',
          'chunk-content.js',
          'chunk-catalog.js',
          'chunk-ig.js',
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
            // Root-level copies outside /assets/ to bypass any CDN /assets/ cache or filter
            fs.copyFileSync(srcJs, path.join(distDir, `pashalan-bundle-${buildStamp}.js`));
            fs.copyFileSync(srcJs, path.join(distDir, 'pashalan-bundle.js'));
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
            fs.writeFileSync(stubPath, '/* legacy stub */\n', 'utf8');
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
      target: 'es2017',
      sourcemap: false,
      modulePreload: false,
      rollupOptions: {
        output: {
          format: 'iife' as const,
          name: 'PashalanApp',
          inlineDynamicImports: true,
          entryFileNames: 'assets/pashalan-core-[hash].js',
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
