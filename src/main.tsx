import React from 'react';
import { createRoot, Root } from 'react-dom/client';
import { installStaticSafeFetchBridge } from './utils/staticApiBridge';
import App from './App.tsx';
import './index.css';

declare global {
  interface Window {
    __pashalanReactRoot?: Root;
    __pashalanMounted?: boolean;
    __pashalanErrors?: string[];
  }
}

function sanitizeStoredState(): void {
  try {
    const cartRaw = localStorage.getItem('pashalan_cart_v1');
    if (cartRaw) {
      const parsed = JSON.parse(cartRaw);
      if (
        !Array.isArray(parsed) ||
        parsed.some(
          (item) =>
            !item ||
            typeof item !== 'object' ||
            typeof item.id !== 'string' ||
            typeof item.title !== 'string' ||
            typeof item.priceToman !== 'number'
        )
      ) {
        localStorage.removeItem('pashalan_cart_v1');
      }
    }
  } catch {
    try {
      localStorage.removeItem('pashalan_cart_v1');
    } catch {
      // ignore storage restriction
    }
  }

  const objectKeys = ['pashalan_static_plugins_v1'];
  for (const key of objectKeys) {
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          localStorage.removeItem(key);
        }
      }
    } catch {
      try {
        localStorage.removeItem(key);
      } catch {
        // ignore
      }
    }
  }

  const arrayKeys = [
    'pashalan_static_leads_v1',
    'pashalan_static_orders_v1',
    'pashalan_static_reviews_v1',
    'pashalan_static_contracts_v1',
    'pashalan_static_referrals_v1',
    'pashalan_static_coupons_v1',
  ];
  for (const key of arrayKeys) {
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) {
          localStorage.removeItem(key);
        }
      }
    } catch {
      try {
        localStorage.removeItem(key);
      } catch {
        // ignore
      }
    }
  }
}

interface ErrorBoundaryState {
  hasError: boolean;
  retried: boolean;
}

class RootErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, retried: false };
  }

  static getDerivedStateFromError(): Partial<ErrorBoundaryState> {
    return { hasError: true };
  }

  componentDidCatch(): void {
    try {
      localStorage.removeItem('pashalan_cart_v1');
      localStorage.removeItem('pashalan_static_plugins_v1');
    } catch {
      // ignore
    }
    if (!this.state.retried) {
      this.setState({ hasError: false, retried: true });
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          dir="rtl"
          className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-6 text-center"
        >
          <div className="max-w-lg w-full rounded-3xl bg-slate-900 border border-white/10 p-8 shadow-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-extrabold mb-4">
              پلتفرم مهندسی پاشالان (Pashalan.ir)
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-white mb-3">
              طراحی سایت کامل با دامنه .com رایگان و هاست رایگان فقط ۲۰ میلیون تومان
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-7 mb-6">
              نسخه جدید سایت بارگذاری شد. برای مشاهده کامل ۱۴۰ طرح زنده ایرانی و امکانات، روی دکمه زیر بزنید.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  try {
                    localStorage.clear();
                    sessionStorage.clear();
                  } catch {
                    // ignore
                  }
                  window.location.href = '/?v=' + Date.now();
                }}
                className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-black text-xs sm:text-sm cursor-pointer transition"
              >
                بارگذاری مجدد سایت
              </button>
              <a
                href="tel:+989197254078"
                className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs sm:text-sm transition"
              >
                تماس مستقیم مشاوره
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function purgeLegacyServiceWorkersAndCaches(): void {
  try {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker
        .getRegistrations()
        .then((regs) => {
          for (const reg of regs) {
            reg.unregister().catch(() => {});
          }
        })
        .catch(() => {});
    }
    if ('caches' in window) {
      caches
        .keys()
        .then((keys) => {
          for (const key of keys) {
            caches.delete(key).catch(() => {});
          }
        })
        .catch(() => {});
    }
    if (
      typeof window !== 'undefined' &&
      window.location.hostname.includes('pashalan.ir') &&
      !sessionStorage.getItem('__pashalan_root_http_refreshed')
    ) {
      sessionStorage.setItem('__pashalan_root_http_refreshed', '1');
      fetch('/', { cache: 'reload' }).catch(() => {});
      fetch('/index.html', { cache: 'reload' }).catch(() => {});
    }
  } catch {
    // ignore
  }
}

function mountPashalanApp(): void {
  try {
    purgeLegacyServiceWorkersAndCaches();
    sanitizeStoredState();
    installStaticSafeFetchBridge();

    const rootContainer = document.getElementById('root');
    if (rootContainer) {
      window.__pashalanMounted = true;
      if (!window.__pashalanReactRoot) {
        window.__pashalanReactRoot = createRoot(rootContainer);
      }
      window.__pashalanReactRoot.render(
        <RootErrorBoundary>
          <App />
        </RootErrorBoundary>
      );
    }
  } catch (err) {
    try {
      window.__pashalanMounted = false;
      window.__pashalanErrors = window.__pashalanErrors || [];
      window.__pashalanErrors.push(
        'BOOT_ERR: ' + (err instanceof Error ? err.message : String(err))
      );
    } catch {
      // ignore
    }
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountPashalanApp);
} else {
  mountPashalanApp();
}
