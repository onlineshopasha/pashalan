import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRightLeft,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  ExternalLink,
  Globe,
  Instagram,
  Monitor,
  PhoneCall,
  Search,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Star,
  Truck,
  X,
} from 'lucide-react';
import {
  INSTAGRAM_TO_SITE_20_EXAMPLES,
  ConvertedInstagramShopSample,
} from '../data/instagramToSitePillarData';
import {
  CONVERTED_SHOP_STOREFRONTS,
  DemoStoreProduct,
} from '../data/instagramShopDemosCatalog';

export interface OutreachTargetLead {
  slug: string;
  shopId: string;
  brandName: string;
  instagramHandle: string;
  followersLabel: string;
  niche: string;
  convertedDomain: string;
  accentColor: string;
  heroTitle: string;
  searchTip: string;
  dmScript: string;
}

export const OUTREACH_10_VIP_TARGETS: OutreachTargetLead[] = [
  {
    slug: 'manto-sorena',
    shopId: 'ig-demo-01',
    brandName: 'مزون مانتو سورنا',
    instagramHandle: '@manto_sorena_studio',
    followersLabel: '۴۸.۵K فالوور',
    niche: 'پوشاک، مانتو و ست مزونی زنانه',
    convertedDomain: 'sorenastudio.ir',
    accentColor: '#be185d',
    heroTitle: 'مانتوهای کتان و لینن تنخور مزونی با جدول سایز دقیق و اسنپ‌پی',
    searchTip: 'پیج‌های مزون مانتو و پوشاک زنانه بالای ۲۰K که در بیو نوشته‌اند «ثبت سفارش دایرکت»',
    dmScript: `سلام وقتتون بخیر 🌹
پیج و مدل‌های مانتو «مزون سورنا» رو دیدم، تنخور کارهاتون فوق‌العاده‌ست ولی دیدم هنوز سفارش‌ها رو تو دایرکت می‌گیرید.
ما توی تیم مهندسی «پاشالان» به صورت پیش‌فرض یک نسخه دموی زنده از سایت فروشگاهی اختصاصی با نام برند خودتون آماده کردیم (با جدول سایز، کسر خودکار موجودی و خرید ۴ قسطه اسنپ‌پی):
🔗 https://pashalan.ir/demo/manto-sorena
روی لینک بزنید و با گوشی تستش کنید؛ اگر خوشتون اومد ظرف ۴۸ ساعت با دامنه و اینماد رسمی به نام خودتون تحویلش می‌دیم.`,
  },
  {
    slug: 'katoni-parsa',
    shopId: 'ig-demo-02',
    brandName: 'کتانی‌شاپ پارسا',
    instagramHandle: '@katoni_parsa_tehran',
    followersLabel: '۶۲K فالوور',
    niche: 'کفش و کتانی اسپرت و اورجینال',
    convertedDomain: 'parsakicks.com',
    accentColor: '#2563eb',
    heroTitle: 'کتانی‌های ترند روز با فیلتر لحظه‌ای سایز ۳۷ تا ۴۵ و پرداخت ۴ قسطه',
    searchTip: 'پیج‌های فروش کتانی و کفش اسپرت بالای ۳۰K که لینک سایت ندارند',
    dmScript: `سلام و خسته نباشید 👟🔥
مدل‌های کتانی پیجتون عالیه؛ حیف که مشتری برای فهمیدن موجودی سایز ۴۲ یا خرید قسطی باید تو دایرکت منتظر بمونه.
یک دموی زنده از سایت فروشگاهی با اسم برند «کتانی‌شاپ پارسا» و فیلتر سایز + پرداخت ۴ قسطه اسنپ‌پی براتون ساختیم:
🔗 https://pashalan.ir/demo/katoni-parsa
بزنید روی لینک و یکی از کتانی‌ها رو تستی به سبد خرید اضافه کنید. هر زمان خواستید ۴۸ ساعته روی دامنه خودتون فعالش می‌کنیم.`,
  },
  {
    slug: 'rozhina-skin',
    shopId: 'ig-demo-03',
    brandName: 'روتین پوستی روژینا',
    instagramHandle: '@skin_glow_rozhina',
    followersLabel: '۸۵K فالوور',
    niche: 'آرایشی، مراقبت پوست و بیوتی‌شاپ',
    convertedDomain: 'rozhinaglow.ir',
    accentColor: '#db2777',
    heroTitle: 'فروشگاه تخصصی مراقبت پوست و آرایشی با فیلتر نوع پوست (چرب/خشک/مختلط)',
    searchTip: 'آنلاین‌شاپ‌های آرایشی و اسکین‌کر بالای ۳۰K بدون وب‌سایت',
    dmScript: `سلام وقت بخیر 🌸
پیج اسکین‌کر شما رو بررسی کردم؛ برای اینکه مشتری‌ها بدون معطلی در دایرکت بتونن بر اساس نوع پوستشون خرید کنن و امتیاز باشگاه مشتریان بگیرن، دموی زنده سایتتون رو آماده کردیم:
🔗 https://pashalan.ir/demo/rozhina-skin
کاملاً با موبایل قابل تسته و اتصال ترب و اسنپ‌پی هم روش پیش‌فرض طراحی شده. خوشحال میشم نظرتون رو بدونم.`,
  },
  {
    slug: 'mahbanoo-scarf',
    shopId: 'ig-demo-04',
    brandName: 'شال و روسری ماه‌بانو',
    instagramHandle: '@scarf_mahbanoo',
    followersLabel: '۳۴K فالوور',
    niche: 'شال، روسری و اکسسوری حجاب',
    convertedDomain: 'mahbanooscarf.ir',
    accentColor: '#9333ea',
    heroTitle: 'گالری آنلاین شال و روسری با انتخاب رنگ تصویری و پست پیشتاز خودکار',
    searchTip: 'پیج‌های شال و روسری که تنوع رنگ بالا دارند و در دایرکت سفارش می‌گیرند',
    dmScript: `سلام وقتتون بخیر 🧣✨
دیدم تنوع رنگ شال و روسری‌های پیجتون خیلی بالاست و انتخاب رنگ تو دایرکت وقت زیادی از ادمین می‌گیره.
دموی زنده وب‌سایت فروشگاهی شما رو با قابلیت انتخاب رنگ و سبد خرید آنی آماده کردیم:
🔗 https://pashalan.ir/demo/mahbanoo-scarf
روی لینک بزنید و پیش‌نمایش زنده سایت برند خودتون رو ببینید.`,
  },
  {
    slug: 'kian-parfum',
    shopId: 'ig-demo-05',
    brandName: 'عطر نیش کیان',
    instagramHandle: '@parfum_niche_kian',
    followersLabel: '۴۱K فالوور',
    niche: 'عطر، ادکلن اورجینال و دکانت',
    convertedDomain: 'kianparfum.com',
    accentColor: '#0f172a',
    heroTitle: 'فروشگاه عطر و دکانت اصل با انتخاب حجم ۱۰ تا ۱۰۰ میل و خرید قسطی',
    searchTip: 'پیج‌های فروش عطر، ادکلن و دکانت بالای ۲۰K بدون سایت',
    dmScript: `سلام و احترام 🖤✨
برای خرید عطر و دکانت بالای ۲ میلیون تومان، داشتن اینماد و خرید ۴ قسطه اسنپ‌پی فروش پیج رو بیش از ۲ برابر می‌کنه.
دموی آماده سایت فروشگاهی برندتون رو با قابلیت انتخاب حجم دکانت و نت‌های بویایی اینجا ساختیم:
🔗 https://pashalan.ir/demo/kian-parfum
حتماً با موبایل بازش کنید و سبد خریدش رو تست کنید.`,
  },
  {
    slug: 'dorsa-gold',
    shopId: 'ig-demo-06',
    brandName: 'گالری طلا درسا',
    instagramHandle: '@gold_dorsa_gallery',
    followersLabel: '۵۷K فالوور',
    niche: 'طلا، نقره و جواهرات مینیمال',
    convertedDomain: 'dorsagold.ir',
    accentColor: '#b45309',
    heroTitle: 'گالری آنلاین طلا و جواهر با محاسبه خودکار نرخ لحظه‌ای گرم طلا',
    searchTip: 'پیج‌های گالری طلای مینیمال و نقره که در دایرکت قیمت لحظه‌ای می‌دهند',
    dmScript: `سلام وقت بخیر ✨💍
چون قیمت طلا لحظه‌ای تغییر می‌کنه و آپدیت قیمت زیر پست‌های اینستاگرام غیرممکنه، یک دموی زنده از سایت گالری طلا با محاسبه خودکار وزن و نرخ روز طلا براتون آماده کردیم:
🔗 https://pashalan.ir/demo/dorsa-gold
روی لینک بزنید تا ببینید مشتری چطور در ۳۰ ثانیه با فاکتور رسمی از سایتتون خرید می‌کنه.`,
  },
  {
    slug: 'lavin-home',
    shopId: 'ig-demo-08',
    brandName: 'خانه و آشپزخانه لاوین',
    instagramHandle: '@home_decor_lavin',
    followersLabel: '۷۳K فالوور',
    niche: 'لوازم آشپزخانه، دکوری و جهیزیه',
    convertedDomain: 'lavinhome.com',
    accentColor: '#0d9488',
    heroTitle: 'فروشگاه آنلاین لوازم خانه و جهیزیه متصل به ترب، ایمالز و اسنپ‌پی',
    searchTip: 'پیج‌های لوازم خانه، آشپزخانه و جهیزیه بالای ۴۰K بدون سایت',
    dmScript: `سلام وقتتون بخیر 🏡✨
تنوع محصولات خانه و آشپزخانه پیجتون فوق‌العاده‌ست. اگر این محصولات به موتور جستجوی «ترب» و خرید اقساطی «اسنپ‌پی» وصل بشن، علاوه بر اینستاگرام روزانه از گوگل و ترب هم سفارش می‌گیرید.
دموی زنده سایت فروشگاهی برندتون رو اینجا آماده کردیم:
🔗 https://pashalan.ir/demo/lavin-home
بزنید روی لینک و امکاناتش رو زنده تست کنید.`,
  },
  {
    slug: 'aria-charm',
    shopId: 'ig-demo-10',
    brandName: 'چرم دست‌دوز آریا',
    instagramHandle: '@charm_aria_handcraft',
    followersLabel: '۳۸K فالوور',
    niche: 'کیف، کفش و اکسسوری چرم طبیعی',
    convertedDomain: 'ariacharm.com',
    accentColor: '#78350f',
    heroTitle: 'فروشگاه تخصصی محصولات چرم طبیعی با انتخاب رنگ چرم و حکاکی اختصاصی',
    searchTip: 'پیج‌های کیف و چرم دست‌دوز و تولیدی کیف بالای ۲۰K',
    dmScript: `سلام و درود 👜✨
کارهای چرم پیجتون بسیار باکیفیته. ما یک پیش‌نمایش زنده از سایت فروشگاهی اختصاصی برای برندتون طراحی کردیم که مشتری بتونه رنگ چرم و حکاکی دلخواهش رو آنلاین انتخاب و پرداخت کنه:
🔗 https://pashalan.ir/demo/aria-charm
لینک رو باز کنید و تجربه خرید ۳۰ ثانیه‌ای رو روی گوشی ببینید.`,
  },
  {
    slug: 'radin-gadget',
    shopId: 'ig-demo-12',
    brandName: 'گجت‌استور رادین',
    instagramHandle: '@gadget_pro_radeen',
    followersLabel: '۹۴K فالوور',
    niche: 'لوازم جانبی موبایل، ساعت هوشمند و گجت',
    convertedDomain: 'radingadget.com',
    accentColor: '#1d4ed8',
    heroTitle: 'فروشگاه گجت و لوازم جانبی موبایل با فیلتر مدل گوشی و سینک خودکار ترب',
    searchTip: 'پیج‌های قاب، ایرپاد، ساعت هوشمند و لوازم جانبی موبایل بالای ۴۰K',
    dmScript: `سلام وقت بخیر 📱⚡
توی صنف گجت و لوازم جانبی موبایل، بیشترین فروش مال فروشگاه‌هاییه که به «ترب» و درگاه ۴ قسطه «اسنپ‌پی» وصل هستن.
دموی زنده سایت فروشگاهی شما رو با فیلتر مدل گوشی و محصولات آماده ساختیم:
🔗 https://pashalan.ir/demo/radin-gadget
روی لینک کلیک کنید؛ اگر پسندیدید ۴۸ ساعته با دامنه و هاست رایگان تحویلش می‌دیم.`,
  },
  {
    slug: 'damoon-coffee',
    shopId: 'ig-demo-13',
    brandName: 'رُستری قهوه دامون',
    instagramHandle: '@roastery_damoon_coffee',
    followersLabel: '۳۱K فالوور',
    niche: 'قهوه تخصصی، رُستری و تجهیزات بار',
    convertedDomain: 'damooncoffee.ir',
    accentColor: '#92400e',
    heroTitle: 'سفارش آنلاین قهوه تازه رُست با انتخاب درجه آسیاب (اسپرسو، موکاپات، فرانسه) و وزن',
    searchTip: 'پیج‌های رُستری قهوه و فروش دانه قهوه که در دایرکت نوع آسیاب را می‌پرسند',
    dmScript: `سلام و وقت بخیر ☕🌿
برای اینکه مشتری‌های قهوه‌تون بدون معطلی در دایرکت، خودشون وزن بسته (۲۵۰ گرم یا ۱ کیلو) و درجه آسیاب (اسپرسو، موکاپات، دمی) رو انتخاب و آنلاین پرداخت کنن، دموی زنده سایتتون رو ساختیم:
🔗 https://pashalan.ir/demo/damoon-coffee
لینک رو باز کنید و انتخاب درجه آسیاب و سبد خریدش رو تست کنید.`,
  },
];

interface ClientNoIndexDemoPageProps {
  demoSlug: string;
  onOrderThisDemo: (brandName: string, domainName: string) => void;
  onBackToPashalan: () => void;
}

export const ClientNoIndexDemoPage: React.FC<ClientNoIndexDemoPageProps> = ({
  demoSlug,
  onOrderThisDemo,
  onBackToPashalan,
}) => {
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');
  const [activeCategory, setActiveCategory] = useState<string>('همه محصولات');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});
  const [demoCart, setDemoCart] = useState<
    { product: DemoStoreProduct; selectedVariant: string; qty: number }[]
  >([]);
  const [cartDrawerOpen, setCartDrawerOpen] = useState<boolean>(false);
  const [checkoutDone, setCheckoutDone] = useState<boolean>(false);
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
  const [showDirectoryModal, setShowDirectoryModal] = useState<boolean>(
    demoSlug === 'hub' || demoSlug === 'list' || demoSlug === 'all'
  );

  // Allow URL query override for any custom Instagram page: ?brand=...&ig=...&domain=...&niche=...
  const queryOverrides = useMemo(() => {
    if (typeof window === 'undefined') return { brand: '', ig: '', domain: '', shopId: '' };
    const params = new URLSearchParams(window.location.search);
    return {
      brand: (params.get('brand') || '').trim(),
      ig: (params.get('ig') || '').trim(),
      domain: (params.get('domain') || '').trim(),
      shopId: (params.get('shop') || '').trim(),
    };
  }, [demoSlug]);

  const targetLead = useMemo(() => {
    const found = OUTREACH_10_VIP_TARGETS.find(
      (t) =>
        t.slug === demoSlug ||
        t.shopId === demoSlug ||
        t.instagramHandle.replace(/^@/, '') === demoSlug
    );
    if (found) return found;

    const from20 = INSTAGRAM_TO_SITE_20_EXAMPLES.find((s) => s.id === demoSlug);
    if (from20) {
      return {
        slug: from20.id,
        shopId: from20.id,
        brandName: from20.shopBrandName,
        instagramHandle: from20.instagramHandle,
        followersLabel: from20.followersLabel,
        niche: from20.niche,
        convertedDomain: from20.convertedDomain,
        accentColor: from20.accentColor,
        heroTitle: from20.afterUpgradeSummary,
        searchTip: from20.niche,
        dmScript: '',
      };
    }

    return OUTREACH_10_VIP_TARGETS[0];
  }, [demoSlug]);

  const effectiveShopId = queryOverrides.shopId || targetLead.shopId;
  const storefront =
    CONVERTED_SHOP_STOREFRONTS[effectiveShopId] ||
    CONVERTED_SHOP_STOREFRONTS['ig-demo-01'];

  const effectiveBrandName = queryOverrides.brand || targetLead.brandName;
  const effectiveIgHandle = queryOverrides.ig
    ? queryOverrides.ig.startsWith('@')
      ? queryOverrides.ig
      : `@${queryOverrides.ig}`
    : targetLead.instagramHandle;
  const effectiveDomain =
    queryOverrides.domain ||
    (queryOverrides.ig
      ? `${queryOverrides.ig.replace(/^@/, '').replace(/[^a-z0-9]/gi, '').toLowerCase()}.ir`
      : targetLead.convertedDomain);

  // Strictly enforce noindex, nofollow on all /demo/* routes so Google never indexes private DM demos
  useEffect(() => {
    document.title = `پیش‌نمایش اختصاصی وب‌سایت ${effectiveBrandName} (${effectiveDomain}) — طراحی‌شده توسط پاشالان`;
    let robotsMeta = document.querySelector('meta[name="robots"]');
    const previousRobots = robotsMeta?.getAttribute('content') || 'index, follow';
    if (!robotsMeta) {
      robotsMeta = document.createElement('meta');
      robotsMeta.setAttribute('name', 'robots');
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.setAttribute('content', 'noindex, nofollow, noarchive');

    let googlebotMeta = document.querySelector('meta[name="googlebot"]');
    if (!googlebotMeta) {
      googlebotMeta = document.createElement('meta');
      googlebotMeta.setAttribute('name', 'googlebot');
      document.head.appendChild(googlebotMeta);
    }
    googlebotMeta.setAttribute('content', 'noindex, nofollow');

    return () => {
      robotsMeta?.setAttribute('content', previousRobots);
      googlebotMeta?.remove();
    };
  }, [effectiveBrandName, effectiveDomain]);

  const filteredProducts = storefront.products.filter((p) => {
    const catOk =
      activeCategory === 'همه محصولات' || p.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const qOk =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.specs.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q);
    return catOk && qOk;
  });

  const handleAddToDemoCart = (product: DemoStoreProduct) => {
    const variant = selectedVariants[product.id] || product.variants[0];
    setDemoCart((prev) => {
      const idx = prev.findIndex(
        (item) =>
          item.product.id === product.id && item.selectedVariant === variant
      );
      if (idx !== -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
        return next;
      }
      return [...prev, { product, selectedVariant: variant, qty: 1 }];
    });
    setCheckoutDone(false);
    setCartDrawerOpen(true);
  };

  const cartCount = demoCart.reduce((acc, i) => acc + i.qty, 0);
  const cartSubtotal = demoCart.reduce(
    (acc, i) => acc + i.product.priceToman * i.qty,
    0
  );
  const shippingCost = cartSubtotal >= 1500000 || cartSubtotal === 0 ? 0 : 68000;
  const cartTotal = cartSubtotal + shippingCost;
  const snappPayInstallment = Math.round(cartTotal / 4);

  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSlug(id);
    setTimeout(() => setCopiedSlug(null), 2200);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col" dir="rtl">
      {/* Top Personalized VIP Proposal Bar for the Instagram Page Owner */}
      <div className="bg-slate-950 text-white px-3 sm:px-6 py-2.5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 sticky top-0 z-40">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[11px] font-black shrink-0">
            پیش‌نمایش اختصاصی (No-Index)
          </span>
          <div className="text-xs sm:text-sm font-extrabold truncate">
            <span>دموی زنده وب‌سایت </span>
            <span className="text-amber-300">{effectiveBrandName}</span>
            <span className="text-slate-400 text-xs font-mono mr-1.5" dir="ltr">
              ({effectiveIgHandle})
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="hidden sm:flex items-center bg-slate-900 border border-slate-700 rounded-xl p-0.5">
            <button
              type="button"
              onClick={() => setViewport('desktop')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold inline-flex items-center gap-1 cursor-pointer ${
                viewport === 'desktop'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>دسکتاپ</span>
            </button>
            <button
              type="button"
              onClick={() => setViewport('mobile')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold inline-flex items-center gap-1 cursor-pointer ${
                viewport === 'mobile'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>موبایل</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowDirectoryModal(true)}
            className="px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 text-[11px] font-extrabold cursor-pointer"
          >
            لیست ۱۰ دموی آماده دایرکت
          </button>

          <button
            type="button"
            onClick={() => onOrderThisDemo(effectiveBrandName, effectiveDomain)}
            className="px-3.5 py-1.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black text-xs cursor-pointer transition-colors"
          >
            سفارش راه‌اندازی این سایت (تحویل ۴۸ ساعته)
          </button>
        </div>
      </div>

      {/* Main Live Storefront Container */}
      <div className="flex-1 p-2 sm:p-5 flex justify-center">
        <div
          className={`w-full bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden flex flex-col transition-all duration-300 ${
            viewport === 'mobile' ? 'max-w-[412px]' : 'max-w-7xl'
          }`}
        >
          {/* Storefront Announcement Bar */}
          <div
            className="px-4 py-2 text-center text-xs font-extrabold text-white"
            style={{ backgroundColor: storefront.accentColor }}
          >
            {storefront.announcementBar}
          </div>

          {/* Storefront Header */}
          <header className="px-4 sm:px-8 py-4 bg-white border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 sticky top-0 z-20">
            <div className="flex items-center gap-3">
              <div
                className="w-11 h-11 rounded-2xl text-white font-black text-base flex items-center justify-center shadow-xs shrink-0"
                style={{ backgroundColor: storefront.accentColor }}
              >
                {effectiveBrandName.slice(0, 1)}
              </div>
              <div>
                <h1 className="text-base sm:text-lg font-black text-slate-900 leading-tight">
                  {effectiveBrandName}
                </h1>
                <div className="text-[11px] font-mono text-slate-500 flex items-center gap-2" dir="ltr">
                  <span>https://{effectiveDomain}</span>
                  <span className="text-emerald-600 font-sans font-extrabold">
                    · اینماد و درگاه رسمی شاپرک ✓
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="hidden md:flex items-center gap-2 bg-slate-100 border border-slate-200 rounded-xl px-3 py-2 w-64">
                <Search className="w-4 h-4 text-slate-400 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={`جستجوی محصول در ${effectiveBrandName}...`}
                  className="w-full bg-transparent text-xs text-slate-900 focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={() => setCartDrawerOpen(true)}
                className="px-4 py-2.5 rounded-xl text-white text-xs font-extrabold flex items-center gap-2 cursor-pointer shadow-xs"
                style={{ backgroundColor: storefront.accentColor }}
              >
                <ShoppingBag className="w-4 h-4" />
                <span>سبد خرید</span>
                <span className="px-1.5 py-0.5 rounded-md bg-white text-slate-900 font-mono text-[11px] font-black">
                  {cartCount.toLocaleString('fa-IR')}
                </span>
              </button>
            </div>
          </header>

          {/* Storefront Hero Banner */}
          <div
            className="px-4 sm:px-8 py-8 sm:py-10 border-b border-slate-200"
            style={{ backgroundColor: storefront.secondaryBg }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-8 space-y-3.5">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white border border-slate-200 text-xs font-extrabold text-slate-800 shadow-2xs">
                  <Sparkles
                    className="w-3.5 h-3.5"
                    style={{ color: storefront.accentColor }}
                  />
                  <span>
                    وب‌سایت رسمی {effectiveBrandName} ({effectiveIgHandle}) · {storefront.heroBadge}
                  </span>
                </div>
                <h2 className="text-xl sm:text-3xl font-black text-slate-900 leading-snug">
                  {storefront.heroTitle}
                </h2>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed max-w-2xl">
                  {storefront.heroSubtitle}
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-1 text-xs font-extrabold">
                  <span className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-800 inline-flex items-center gap-1.5">
                    <CreditCard className="w-4 h-4 text-blue-600" />
                    <span>خرید ۴ قسطه بدون سود اسنپ‌پی</span>
                  </span>
                  <span className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-800 inline-flex items-center gap-1.5">
                    <Truck className="w-4 h-4 text-emerald-600" />
                    <span>محاسبه خودکار پست پیشتاز و تیپاکس</span>
                  </span>
                  <span className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-800 inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>ورود ۳۰ ثانیه‌ای با کد پیامکی (OTP)</span>
                  </span>
                </div>
              </div>

              <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 space-y-3 shadow-xs">
                <div className="text-xs font-bold text-slate-500">
                  مزیت اختصاصی فعال روی سایت {effectiveBrandName}:
                </div>
                <div
                  className="text-base font-black"
                  style={{ color: storefront.accentColor }}
                >
                  {storefront.specialFeatureTitle}
                </div>
                <div className="text-xs text-slate-700 leading-relaxed">
                  {storefront.specialFeatureValue}
                </div>
                <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500">جامعه مشتریان اینستاگرام:</span>
                  <span className="font-extrabold text-slate-900">
                    {targetLead.followersLabel}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div className="px-4 sm:px-8 pt-6 pb-2 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {storefront.categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-extrabold cursor-pointer transition-colors ${
                    activeCategory === cat
                      ? 'text-white shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                  style={
                    activeCategory === cat
                      ? { backgroundColor: storefront.accentColor }
                      : undefined
                  }
                >
                  {cat}
                </button>
              ))}
            </div>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-xl">
              ✨ روی سایز/مدل هر محصول و دکمه «افزودن به سبد خرید» کلیک کنید تا فرآیند خرید را زنده تست کنید
            </span>
          </div>

          {/* Interactive Products Grid */}
          <div
            className={`px-4 sm:px-8 py-6 grid gap-5 ${
              viewport === 'mobile'
                ? 'grid-cols-1'
                : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
            }`}
          >
            {filteredProducts.map((product) => {
              const chosenVariant =
                selectedVariants[product.id] || product.variants[0];
              const installmentPrice = Math.round(product.priceToman / 4);
              return (
                <div
                  key={product.id}
                  className="bg-white border border-slate-200 hover:border-slate-400 rounded-2xl overflow-hidden flex flex-col justify-between transition-all shadow-2xs"
                >
                  <div>
                    <div
                      className="p-5 flex items-center justify-between border-b border-slate-100"
                      style={{ backgroundColor: storefront.secondaryBg }}
                    >
                      <span className="text-4xl select-none" aria-hidden="true">
                        {product.emojiIcon}
                      </span>
                      <div className="text-left space-y-1">
                        {product.badge && (
                          <span
                            className="inline-block px-2.5 py-0.5 rounded-md text-[10px] font-black text-white"
                            style={{ backgroundColor: storefront.accentColor }}
                          >
                            {product.badge}
                          </span>
                        )}
                        <div className="flex items-center justify-end gap-1 text-xs font-extrabold text-amber-600">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          <span>{product.rating}</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 space-y-2.5">
                      <div className="text-[11px] font-bold text-slate-500">
                        {product.category} · موجودی انبار: {product.stockCount.toLocaleString('fa-IR')} عدد
                      </div>
                      <h3 className="text-sm font-extrabold text-slate-900 leading-snug">
                        {product.name}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {product.specs}
                      </p>

                      <div className="space-y-1.5 pt-1">
                        <div className="text-[11px] font-extrabold text-slate-500">
                          {product.variantLabel}:
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {product.variants.map((v) => (
                            <button
                              key={v}
                              type="button"
                              onClick={() =>
                                setSelectedVariants((prev) => ({
                                  ...prev,
                                  [product.id]: v,
                                }))
                              }
                              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer transition-colors ${
                                chosenVariant === v
                                  ? 'text-white border-transparent'
                                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                              }`}
                              style={
                                chosenVariant === v
                                  ? { backgroundColor: storefront.accentColor }
                                  : undefined
                              }
                            >
                              {v}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 pt-3 border-t border-slate-100 space-y-3 bg-slate-50/60">
                    <div className="flex items-end justify-between">
                      <div>
                        {product.oldPriceToman && (
                          <div className="text-[11px] text-slate-400 line-through font-mono">
                            {product.oldPriceToman.toLocaleString('fa-IR')} ت
                          </div>
                        )}
                        <div className="text-base font-black text-slate-900">
                          {product.priceToman.toLocaleString('fa-IR')}{' '}
                          <span className="text-[11px] font-bold text-slate-500">
                            تومان
                          </span>
                        </div>
                      </div>
                      <div className="text-left text-[11px] font-bold text-blue-700 bg-blue-50 border border-blue-200 px-2 py-1 rounded-lg">
                        ۴ قسط {installmentPrice.toLocaleString('fa-IR')} ت
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAddToDemoCart(product)}
                      className="w-full py-2.5 rounded-xl text-white font-extrabold text-xs flex items-center justify-center gap-1.5 cursor-pointer hover:opacity-90 transition-opacity"
                      style={{ backgroundColor: storefront.accentColor }}
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>افزودن به سبد خرید</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Storefront Footer + Direct Conversion Banner */}
          <footer className="mt-auto px-4 sm:px-8 py-6 bg-slate-900 text-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <div className="space-y-1 text-center sm:text-right">
              <div className="font-black text-sm text-white">
                دموی اختصاصی آماده راه‌اندازی برای «{effectiveBrandName}» روی دامنه {effectiveDomain}
              </div>
              <div className="text-slate-400">
                شامل دامنه رسمی به نام شما + هاست ابری رایگان + اینماد + درگاه مستقیم بانکی + اتصال ترب و اسنپ‌پی (تحویل ۴۸ ساعته)
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onOrderThisDemo(effectiveBrandName, effectiveDomain)}
                className="px-4 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black text-xs cursor-pointer"
              >
                ثبت سفارش و فعال‌سازی این سایت
              </button>
              <a
                href="tel:+989197254078"
                className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-extrabold text-xs inline-flex items-center gap-1.5"
              >
                <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
                <span>مشاوره تلفنی: ۰۹۱۹۷۲۵۴۰۷۸</span>
              </a>
              <button
                type="button"
                onClick={onBackToPashalan}
                className="px-3 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 font-bold text-xs cursor-pointer"
              >
                صفحه اصلی پاشالان
              </button>
            </div>
          </footer>
        </div>
      </div>

      {/* Interactive Demo Cart Drawer */}
      {cartDrawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 flex justify-start"
          onClick={() => setCartDrawerOpen(false)}
        >
          <div
            className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-4 overflow-y-auto">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                <div className="font-black text-sm text-slate-900">
                  سبد خرید زنده ({effectiveBrandName})
                </div>
                <button
                  type="button"
                  onClick={() => setCartDrawerOpen(false)}
                  className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {checkoutDone ? (
                <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                  <div className="text-sm font-black text-emerald-950">
                    سفارش تستی با موفقیت در ۲۸ ثانیه ثبت شد!
                  </div>
                  <p className="text-xs text-emerald-800 leading-relaxed">
                    دقیقاً به همین سادگی فالوورهای پیج {effectiveIgHandle} بدون معطلی در دایرکت و کارت‌به‌کارت دستی، ۲۴ ساعته از سایت شما خرید نقدی یا ۴ قسطه انجام می‌دهند.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCartDrawerOpen(false);
                      onOrderThisDemo(effectiveBrandName, effectiveDomain);
                    }}
                    className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs cursor-pointer"
                  >
                    همین سایت را برای پیج من فعال کنید
                  </button>
                </div>
              ) : demoCart.length === 0 ? (
                <div className="py-12 text-center text-xs text-slate-500">
                  هنوز محصولی به سبد خرید تستی اضافه نکرده‌اید.
                </div>
              ) : (
                <div className="space-y-2.5">
                  {demoCart.map((item) => (
                    <div
                      key={`${item.product.id}-${item.selectedVariant}`}
                      className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2 text-xs"
                    >
                      <div className="space-y-0.5 min-w-0">
                        <div className="font-extrabold text-slate-900 truncate">
                          {item.product.name}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          {item.selectedVariant} · تعداد: {item.qty.toLocaleString('fa-IR')}
                        </div>
                      </div>
                      <div className="font-black text-slate-900 shrink-0">
                        {(item.product.priceToman * item.qty).toLocaleString('fa-IR')} ت
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {demoCart.length > 0 && !checkoutDone && (
              <div className="pt-4 border-t border-slate-200 space-y-3 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>هزینه پست پیشتاز خودکار ۱۴۰۵:</span>
                  <span className="font-bold text-emerald-700">
                    {shippingCost === 0
                      ? 'رایگان (سفارش بالای ۱.۵ میلیون)'
                      : `${shippingCost.toLocaleString('fa-IR')} تومان`}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-black text-slate-900">
                  <span>مبلغ قابل پرداخت:</span>
                  <span>{cartTotal.toLocaleString('fa-IR')} تومان</span>
                </div>
                <div className="p-2.5 rounded-xl bg-blue-50 border border-blue-200 text-blue-900 font-bold text-[11px] flex items-center justify-between">
                  <span>پرداخت ۴ قسطه اسنپ‌پی (قسط اول):</span>
                  <span className="font-black">
                    {snappPayInstallment.toLocaleString('fa-IR')} تومان
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setCheckoutDone(true)}
                  className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>تست پرداخت آنی (ورود پیامکی OTP + شاپرک)</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 10 Outreach Demo Links & Ready-to-Send DM Scripts Directory Modal */}
      {showDirectoryModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
          onClick={() => setShowDirectoryModal(false)}
        >
          <div
            className="w-full max-w-5xl max-h-[90vh] bg-white rounded-3xl border border-slate-200 shadow-2xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 bg-slate-900 text-white flex items-center justify-between">
              <div>
                <h2 className="text-sm sm:text-base font-black">
                  ۱۰ لینک دموی اختصاصی (No-Index) + متن آماده ارسال در دایرکت اینستاگرام
                </h2>
                <p className="text-[11px] text-slate-400">
                  تمامی این ۱۰ صفحه دارای تگ noindex, nofollow هستند و خارج از نتایج گوگل فقط برای ارسال در دایرکت ساخته شده‌اند.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowDirectoryModal(false)}
                className="p-2 rounded-xl bg-white/10 hover:bg-rose-600 text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 sm:p-6 overflow-y-auto space-y-4">
              {OUTREACH_10_VIP_TARGETS.map((item, idx) => {
                const fullUrl = `https://pashalan.ir/demo/${item.slug}`;
                return (
                  <div
                    key={item.slug}
                    className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="w-7 h-7 rounded-lg bg-slate-900 text-white text-xs font-black flex items-center justify-center">
                          {(idx + 1).toLocaleString('fa-IR')}
                        </span>
                        <div>
                          <div className="text-sm font-black text-slate-900">
                            {item.brandName}{' '}
                            <span className="text-xs font-normal text-slate-500">
                              ({item.niche} · {item.followersLabel})
                            </span>
                          </div>
                          <div className="text-[11px] font-mono text-blue-700" dir="ltr">
                            {fullUrl}
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleCopyText(fullUrl, `url-${item.slug}`)}
                          className="px-3 py-1.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-slate-800 text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Copy className="w-3.5 h-3.5" />
                          <span>
                            {copiedSlug === `url-${item.slug}` ? 'لینک کپی شد ✓' : 'کپی لینک دمو'}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCopyText(item.dmScript, `dm-${item.slug}`)}
                          className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Copy className="w-3.5 h-3.5" />
                          <span>
                            {copiedSlug === `dm-${item.slug}` ? 'متن دایرکت کپی شد ✓' : 'کپی متن دایرکت'}
                          </span>
                        </button>
                        <a
                          href={`/demo/${item.slug}`}
                          className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold inline-flex items-center gap-1"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>مشاهده دمو</span>
                        </a>
                      </div>
                    </div>

                    <pre className="p-3 rounded-xl bg-white border border-slate-200 text-xs text-slate-700 whitespace-pre-wrap font-sans leading-relaxed">
                      {item.dmScript}
                    </pre>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
