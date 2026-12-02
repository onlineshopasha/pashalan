import React, { useEffect, useMemo, useState } from 'react';
import {
  BadgeCheck,
  CheckCircle2,
  Copy,
  CreditCard,
  Eye,
  Heart,
  Instagram,
  Lock,
  MapPin,
  MessageCircle,
  PackageCheck,
  PhoneCall,
  Ruler,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Trash2,
  Truck,
  X,
} from 'lucide-react';

export interface RealDemoProduct {
  id: string;
  title: string;
  sku: string;
  category: string;
  priceToman: number;
  oldPriceToman?: number;
  imageUrl: string;
  fallbackImageUrl: string;
  badge?: string;
  rating: string;
  reviewsCount: number;
  stockCount: number;
  optionLabel: string;
  options: string[];
  specs: string[];
  goldWeightGrams?: number;
  goldWagePercent?: number;
}

export interface RealInstagramTargetShop {
  slug: string;
  index: number;
  instagramHandle: string;
  instagramUrl: string;
  secondaryHandle?: string;
  brandName: string;
  tagline: string;
  niche: string;
  realLogoUrl: string;
  heroImageUrl: string;
  heroFallbackUrl: string;
  realPhone: string;
  realPhoneDisplay: string;
  landlineDisplay?: string;
  whatsappUrl: string;
  realAddress: string;
  realBio: string;
  yearsActiveLabel: string;
  suggestedDomain: string;
  accentHex: string;
  announcementText: string;
  isGoldGallery?: boolean;
  hasCustomNamePendantBuilder?: boolean;
  sizeGuideTitle?: string;
  sizeGuideRows?: { size: string; chestOrLength: string; fitNote: string }[];
  categories: string[];
  products: RealDemoProduct[];
  dmText: string;
}

export const REAL_10_INSTAGRAM_SHOPS: RealInstagramTargetShop[] = [
  {
    slug: 'pooshake-irani1398',
    index: 1,
    instagramHandle: '@pooshake_irani1398',
    instagramUrl: 'https://www.instagram.com/pooshake_irani1398/',
    brandName: 'پوشاک ایرانی',
    tagline: '۲۹۱ هزار دنبال‌کننده واقعی در اینستاگرام · ارسال فوری به تمام نقاط کشور',
    niche: 'مانتو، شومیز، ست و پوشاک زنانه',
    realLogoUrl: '/images/real-ig/pooshake-irani1398.webp',
    heroImageUrl: '/images/ig-demos/ig-demo-01.jpg',
    heroFallbackUrl: '/images/ig-demos/ig-demo-01.jpg',
    realPhone: '+989109704577',
    realPhoneDisplay: '۰۹۱۰۹۷۰۴۵۷۷',
    whatsappUrl: 'https://wa.me/989109704577',
    realAddress: 'قم، میدان امینی بیات، ۲۰ متری مطهری، نبش کوچه ۸ — ارسال به تمام نقاط کشور',
    realBio:
      'پوشاک ایرانی (@pooshake_irani1398) — ۲۹۱ هزار دنبال‌کننده فعال (بدون وب‌سایت) — فروش حضوری و آنلاین انواع مانتو، شومیز، ست و پوشاک زنانه با ارسال به تمام نقاط کشور.',
    yearsActiveLabel: '۲۹۱K دنبال‌کننده واقعی · بدون سایت',
    suggestedDomain: 'pooshakeirani.ir',
    accentHex: '#111827',
    announcementText: 'پوشاک ایرانی | ارسال فوری به تمام نقاط کشور | پشتیبانی: ۰۹۱۰۹۷۰۴۵۷۷',
    categories: ['همه محصولات', 'مانتو و کت', 'شومیز و ست زنانه'],
    products: [
      {
        id: 'pi-1',
        title: 'ست کت و شلوار زنانه پوشاک ایرانی',
        sku: 'PI-101',
        category: 'مانتو و کت',
        priceToman: 1290000,
        oldPriceToman: 1590000,
        imageUrl: '/images/ig-demos/ig-demo-01.jpg',
        fallbackImageUrl: '/images/ig-demos/ig-demo-01.jpg',
        rating: '۴.۹',
        reviewsCount: 142,
        stockCount: 8,
        optionLabel: 'انتخاب سایز',
        options: ['سایز ۱ (۳۶-۳۸)', 'سایز ۲ (۴۰-۴۲)', 'سایز ۳ (۴۴-۴۶)'],
        specs: ['دوخت و پارچه تضمینی', 'ارسال به سراسر کشور'],
      },
    ],
    dmText: `سلام و وقت بخیر خدمت مدیریت محترم «پوشاک ایرانی» (@pooshake_irani1398) 🌹
با توجه به ۲۹۱ هزار دنبال‌کننده پیج شما، نسخه زنده وب‌سایت فروشگاهی رسمی «پوشاک ایرانی» رو با لوگو، شماره تماس (۰۹۱۰۹۷۰۴۵۷۷) و آدرس فروشگاه شما آماده کردیم:

لینک مشاهده زنده سایت اختصاصی شما:
https://pashalan.ir/demo/pooshake-irani1398`,
  },
  {
    slug: 'majlesi-arzan',
    index: 2,
    instagramHandle: '@majlesi_arzan',
    instagramUrl: 'https://www.instagram.com/majlesi_arzan/',
    brandName: 'مزون مجلسی ارزان',
    tagline: '۲۱۵ هزار دنبال‌کننده واقعی در اینستاگرام · قیمت مستقیم تولیدی با ارسال پیشتاز رایگان',
    niche: 'لباس مجلسی، ماکسی و پیراهن شب زنانه',
    realLogoUrl: '/images/real-ig/majlesi-arzan.webp',
    heroImageUrl: '/images/ig-demos/ig-demo-01.jpg',
    heroFallbackUrl: '/images/ig-demos/ig-demo-01.jpg',
    realPhone: '+989933925154',
    realPhoneDisplay: '۰۹۹۳۳۹۲۵۱۵۴',
    whatsappUrl: 'https://wa.me/989933925154',
    realAddress: 'ارسال مستقیم از تولیدی با پست پیشتاز رایگان به سراسر ایران (واتساپ و تماس: ۰۹۹۳۳۹۲۵۱۵۴)',
    realBio:
      'مزون مجلسی ارزان (@majlesi_arzan) — ۲۱۵ هزار دنبال‌کننده فعال (بدون وب‌سایت) — تولید و پخش مستقیم جدیدترین مدل‌های لباس مجلسی زنانه و دخترانه به قیمت تولیدی.',
    yearsActiveLabel: '۲۱۵K دنبال‌کننده واقعی · بدون سایت',
    suggestedDomain: 'majlesiarzan.ir',
    accentHex: '#831843',
    announcementText: 'مزون مجلسی ارزان | قیمت مستقیم تولیدی + ارسال رایگان پست پیشتاز | تماس: ۰۹۹۳۳۹۲۵۱۵۴',
    categories: ['همه مدل‌های مجلسی', 'ماکسی بلند تالاری', 'پیراهن کوتاه و میدی'],
    products: [
      {
        id: 'ma-1',
        title: 'پیراهن ماکسی مجلسی ساتن و دانتل',
        sku: 'MJL-201',
        category: 'ماکسی بلند تالاری',
        priceToman: 1690000,
        oldPriceToman: 2150000,
        imageUrl: '/images/ig-demos/ig-demo-01.jpg',
        fallbackImageUrl: '/images/ig-demos/ig-demo-01.jpg',
        rating: '۴.۹',
        reviewsCount: 218,
        stockCount: 6,
        optionLabel: 'انتخاب سایز',
        options: ['سایز ۳۸', 'سایز ۴۰', 'سایز ۴۲', 'سایز ۴۴', 'سایز ۴۶'],
        specs: ['پارچه ساتن درجه یک', 'ارسال رایگان با پست پیشتاز'],
      },
    ],
    dmText: `سلام و وقت بخیر خدمت مدیریت محترم «مزون مجلسی ارزان» (@majlesi_arzan) 🌹
با توجه به ۲۱۵ هزار دنبال‌کننده پیج شما، نسخه زنده وب‌سایت فروشگاهی رسمی «مزون مجلسی ارزان» رو با لوگو و شماره تماس مستقیم شما (۰۹۹۳۳۹۲۵۱۵۴) آماده کردیم:

لینک مشاهده زنده سایت اختصاصی شما:
https://pashalan.ir/demo/majlesi-arzan`,
  },
  {
    slug: 'boutique-mann',
    index: 3,
    instagramHandle: '@boutique_mann',
    instagramUrl: 'https://www.instagram.com/boutique_mann/',
    brandName: 'بوتیک من',
    tagline: '۱۶۷ هزار دنبال‌کننده واقعی در اینستاگرام · خیابان بهار جنوبی، مجتمع تجاری بهار',
    niche: 'مانتو، شومیز، کت و پوشاک زنانه',
    realLogoUrl: '/images/real-ig/boutique-mann.webp',
    heroImageUrl: '/images/ig-demos/ig-demo-04.jpg',
    heroFallbackUrl: '/images/ig-demos/ig-demo-04.jpg',
    realPhone: '+989056234028',
    realPhoneDisplay: '۰۹۰۵۶۲۳۴۰۲۸',
    whatsappUrl: 'https://wa.me/989056234028',
    realAddress: 'تهران، خیابان بهار جنوبی، مجتمع تجاری بهار، طبقه ۱، واحد ۲۸۹',
    realBio:
      'بوتیک من (@boutique_mann) — ۱۶۷ هزار دنبال‌کننده فعال (بدون وب‌سایت) — فروش حضوری در مجتمع تجاری بهار تهران و ارسال فوری به سراسر کشور.',
    yearsActiveLabel: '۱۶۷K دنبال‌کننده واقعی · بدون سایت',
    suggestedDomain: 'boutiquemann.ir',
    accentHex: '#1E293B',
    announcementText: 'بوتیک من | فروش حضوری و آنلاین پوشاک زنانه | پشتیبانی: ۰۹۰۵۶۲۳۴۰۲۸',
    categories: ['همه محصولات', 'مانتو و کت', 'شومیز و شلوار'],
    products: [
      {
        id: 'bm-1',
        title: 'مانتو کتی مزونی بوتیک من',
        sku: 'BM-301',
        category: 'مانتو و کت',
        priceToman: 1480000,
        oldPriceToman: 1850000,
        imageUrl: '/images/ig-demos/ig-demo-04.jpg',
        fallbackImageUrl: '/images/ig-demos/ig-demo-04.jpg',
        rating: '۴.۹',
        reviewsCount: 165,
        stockCount: 7,
        optionLabel: 'انتخاب سایز',
        options: ['سایز ۱ (۳۶-۳۸)', 'سایز ۲ (۴۰-۴۲)', 'سایز ۳ (۴۴-۴۶)'],
        specs: ['کیفیت دوخت مزونی', 'ارسال به سراسر کشور'],
      },
    ],
    dmText: `سلام و وقت بخیر خدمت مدیریت محترم «بوتیک من» (@boutique_mann) 🌹
با توجه به ۱۶۷ هزار دنبال‌کننده پیج شما، نسخه زنده وب‌سایت فروشگاهی رسمی «بوتیک من» رو با لوگو، شماره تماس (۰۹۰۵۶۲۳۴۰۲۸) و آدرس مجتمع تجاری بهار آماده کردیم:

لینک مشاهده زنده سایت اختصاصی شما:
https://pashalan.ir/demo/boutique-mann`,
  },
  {
    slug: 'kifokafshtork1',
    index: 4,
    instagramHandle: '@kifokafshtork1',
    instagramUrl: 'https://www.instagram.com/kifokafshtork1/',
    secondaryHandle: '@torkie_online',
    brandName: 'کیف و کفش ترک',
    tagline: '۱۵۵ هزار دنبال‌کننده واقعی در اینستاگرام · ۹ سال سابقه فروش آنلاین کیف و کفش ترک',
    niche: 'کیف و کفش زنانه وارداتی ترک',
    realLogoUrl: '/images/real-ig/kifokafshtork1.webp',
    heroImageUrl: '/images/ig-demos/ig-demo-10.jpg',
    heroFallbackUrl: '/images/ig-demos/ig-demo-10.jpg',
    realPhone: '+989197254078',
    realPhoneDisplay: '۰۹۱۹۷۲۵۴۰۷۸',
    whatsappUrl: 'https://www.instagram.com/kifokafshtork1/',
    realAddress: 'واردات مستقیم از استانبول و ارسال فوری به سراسر کشور (۹ سال سابقه فروش آنلاین)',
    realBio:
      'فروشگاه کیف و کفش ترک (@kifokafshtork1) — ۱۵۵ هزار دنبال‌کننده فعال (بدون وب‌سایت) — ۹ سال سابقه فروش آنلاین جدیدترین مدل‌های کیف زنانه، کفش مجلسی، نیم‌بوت و صندل ترک.',
    yearsActiveLabel: '۱۵۵K دنبال‌کننده واقعی · بدون سایت',
    suggestedDomain: 'kifokafshtork.ir',
    accentHex: '#78350F',
    announcementText: 'کیف و کفش ترک | ۹ سال سابقه فروش آنلاین + ارسال به سراسر ایران',
    categories: ['همه محصولات', 'کیف زنانه ترک', 'کفش مجلسی و روزمره'],
    products: [
      {
        id: 'kk-1',
        title: 'کیف دوشی و دستی زنانه چرم ترک',
        sku: 'TRK-401',
        category: 'کیف زنانه ترک',
        priceToman: 1480000,
        oldPriceToman: 1850000,
        imageUrl: '/images/ig-demos/ig-demo-10.jpg',
        fallbackImageUrl: '/images/ig-demos/ig-demo-10.jpg',
        rating: '۴.۹',
        reviewsCount: 176,
        stockCount: 5,
        optionLabel: 'انتخاب رنگ',
        options: ['مشکی', 'کرم نسکافه‌ای', 'عسلی'],
        specs: ['یراق رنگ‌ثابت ترک', 'ارسال به سراسر کشور'],
      },
    ],
    dmText: `سلام و وقت بخیر خدمت مدیریت محترم «کیف و کفش ترک» (@kifokafshtork1) 🌹
با توجه به ۱۵۵ هزار دنبال‌کننده و ۹ سال سابقه پیج شما، نسخه زنده وب‌سایت فروشگاهی رسمی «کیف و کفش ترک» رو با لوگوی پیج شما آماده کردیم:

لینک مشاهده زنده سایت اختصاصی شما:
https://pashalan.ir/demo/kifokafshtork1`,
  },
  {
    slug: 'hooragold',
    index: 5,
    instagramHandle: '@hooragold',
    instagramUrl: 'https://www.instagram.com/hooragold/',
    brandName: 'گالری طلا هوراگلد',
    tagline: '۱۲۹ هزار دنبال‌کننده واقعی در اینستاگرام · فروش حضوری و آنلاین مصنوعات طلا ۱۸ عیار',
    niche: 'طلا و جواهرات ۱۸ عیار',
    realLogoUrl: '/images/real-ig/hooragold.webp',
    heroImageUrl: '/images/ig-demos/ig-demo-06.jpg',
    heroFallbackUrl: '/images/ig-demos/ig-demo-06.jpg',
    realPhone: '+982133365784',
    realPhoneDisplay: '۰۲۱-۳۳۳۶۵۷۸۴',
    whatsappUrl: 'https://www.instagram.com/hooragold/',
    realAddress: 'تهران، میدان امام حسین، خیابان ۱۷ شهریور، پلاک ۱۸۴۷ — گالری طلا هوراگلد',
    realBio:
      'گالری طلا هوراگلد (@hooragold) — ۱۲۹ هزار دنبال‌کننده فعال (بدون وب‌سایت) — عرضه جدیدترین مصنوعات طلا ۱۸ عیار به صورت حضوری در تهران و ارسال بیمه‌شده با فاکتور رسمی.',
    yearsActiveLabel: '۱۲۹K دنبال‌کننده واقعی · بدون سایت',
    suggestedDomain: 'hooragold.ir',
    accentHex: '#B45309',
    isGoldGallery: true,
    announcementText: 'گالری طلا هوراگلد | طلای ۱۸ عیار با فاکتور رسمی | تلفن گالری: ۰۲۱-۳۳۳۶۵۷۸۴',
    categories: ['همه مصنوعات طلا', 'گردنبند و نیم‌ست طلا', 'دستبند و انگشتر طلا'],
    products: [
      {
        id: 'hg-1',
        title: 'گردنبند طلا ۱۸ عیار گالری طلا هوراگلد',
        sku: 'HG-501',
        category: 'گردنبند و نیم‌ست طلا',
        priceToman: 16450000,
        oldPriceToman: 17900000,
        imageUrl: '/images/ig-demos/ig-demo-06.jpg',
        fallbackImageUrl: '/images/ig-demos/ig-demo-06.jpg',
        rating: '۵.۰',
        reviewsCount: 94,
        stockCount: 3,
        optionLabel: 'مشخصات طلا',
        options: ['طلای ۱۸ عیار با فاکتور رسمی'],
        specs: ['عیار ۷۵۰ استاندارد', 'فاکتور رسمی گالری طلا هوراگلد'],
      },
    ],
    dmText: `سلام و عرض ادب خدمت مدیریت محترم «گالری طلا هوراگلد» (@hooragold) 🌹
با توجه به ۱۲۹ هزار دنبال‌کننده پیج شما، نسخه زنده وب‌سایت رسمی «گالری طلا هوراگلد» رو با لوگو، شماره تماس گالری (۰۲۱-۳۳۳۶۵۷۸۴) و ویترین کامل طلا ۱۸ عیار آماده کردیم:

لینک مشاهده زنده سایت اختصاصی شما:
https://pashalan.ir/demo/hooragold`,
  },
  {
    slug: 'brand-sport',
    index: 6,
    instagramHandle: '@brand_sport',
    instagramUrl: 'https://www.instagram.com/brand_sport/',
    brandName: 'کتونی برند اسپرت',
    tagline: '۱۲۰ هزار دنبال‌کننده واقعی در اینستاگرام · بورس جدیدترین کتونی و کفش اسپرت',
    niche: 'کتونی و کفش اسپرت مردانه و زنانه',
    realLogoUrl: '/images/real-ig/brand-sport.webp',
    heroImageUrl: '/images/ig-demos/ig-demo-02.jpg',
    heroFallbackUrl: '/images/ig-demos/ig-demo-02.jpg',
    realPhone: '+989195412191',
    realPhoneDisplay: '۰۹۱۹۵۴۱۲۱۹۱',
    landlineDisplay: '۰۹۱۷۵۲۸۷۳۵۸',
    whatsappUrl: 'https://wa.me/989195412191',
    realAddress: 'ارسال فوری به سراسر ایران با ضمانت تعویض سایز (تماس و واتساپ: ۰۹۱۹۵۴۱۲۱۹۱ و ۰۹۱۷۵۲۸۷۳۵۸)',
    realBio:
      'کتونی برند اسپرت (@brand_sport) — ۱۲۰ هزار دنبال‌کننده فعال (بدون وب‌سایت) — فروش تخصصی انواع کتونی و کفش اسپرت اورجینال و های‌کپی مسترکوالیتی با ارسال فوری.',
    yearsActiveLabel: '۱۲۰K دنبال‌کننده واقعی · بدون سایت',
    suggestedDomain: 'brandsport.ir',
    accentHex: '#1D4ED8',
    announcementText: 'کتونی برند اسپرت | ارسال فوری به سراسر کشور | پشتیبانی: ۰۹۱۹۵۴۱۲۱۹۱',
    categories: ['همه کتونی‌ها', 'کتونی رانینگ و پیاده‌روی', 'کتونی روزمره اسپرت'],
    products: [
      {
        id: 'bs-1',
        title: 'کتونی اسپرت نیوبالانس و نایک مسترکوالیتی',
        sku: 'BS-601',
        category: 'کتونی رانینگ و پیاده‌روی',
        priceToman: 1450000,
        oldPriceToman: 1790000,
        imageUrl: '/images/ig-demos/ig-demo-02.jpg',
        fallbackImageUrl: '/images/ig-demos/ig-demo-02.jpg',
        rating: '۴.۹',
        reviewsCount: 184,
        stockCount: 9,
        optionLabel: 'انتخاب سایز',
        options: ['سایز ۳۸', 'سایز ۳۹', 'سایز ۴۰', 'سایز ۴۱', 'سایز ۴۲', 'سایز ۴۳'],
        specs: ['کفی طبی استاندارد', 'ضمانت تعویض سایز'],
      },
    ],
    dmText: `سلام و خداقوت خدمت مدیریت محترم «کتونی برند اسپرت» (@brand_sport) 🌹
با توجه به ۱۲۰ هزار دنبال‌کننده پیج شما، نسخه زنده وب‌سایت فروشگاهی رسمی «کتونی برند اسپرت» رو با لوگو و شماره‌های تماس مستقیم شما (۰۹۱۹۵۴۱۲۱۹۱ و ۰۹۱۷۵۲۸۷۳۵۸) آماده کردیم:

لینک مشاهده زنده سایت اختصاصی شما:
https://pashalan.ir/demo/brand-sport`,
  },
  {
    slug: 'pooshesh-jonoobi',
    index: 7,
    instagramHandle: '@pooshesh__jonoobi',
    instagramUrl: 'https://www.instagram.com/pooshesh__jonoobi/',
    brandName: 'مزون پوشش جنوبی',
    tagline: '۹۴ هزار دنبال‌کننده واقعی در اینستاگرام · فروش آنلاین جدیدترین مدل‌های لباس و مانتو زنانه',
    niche: 'مانتو، پیراهن و پوشاک زنانه',
    realLogoUrl: '/images/real-ig/pooshesh-jonoobi.webp',
    heroImageUrl: '/images/ig-demos/ig-demo-04.jpg',
    heroFallbackUrl: '/images/ig-demos/ig-demo-04.jpg',
    realPhone: '+989301304255',
    realPhoneDisplay: '۰۹۳۰۱۳۰۴۲۵۵',
    landlineDisplay: '۰۹۰۲۵۷۴۳۰۴۸',
    whatsappUrl: 'https://wa.me/989301304255',
    realAddress: 'ارسال سریع با پست پیشتاز به سراسر کشور (پشتیبانی و سفارش: ۰۹۳۰۱۳۰۴۲۵۵ و ۰۹۰۲۵۷۴۳۰۴۸)',
    realBio:
      'مزون پوشش جنوبی (@pooshesh__jonoobi) — ۹۴ هزار دنبال‌کننده فعال (بدون وب‌سایت) — عرضه مستقیم انواع مانتو، شومیز، پیراهن ساحلی و مجلسی زنانه با ارسال سراسری.',
    yearsActiveLabel: '۹۴K دنبال‌کننده واقعی · بدون سایت',
    suggestedDomain: 'poosheshjonoobi.ir',
    accentHex: '#BE185D',
    announcementText: 'مزون پوشش جنوبی | ارسال فوری به سراسر کشور | تماس: ۰۹۳۰۱۳۰۴۲۵۵',
    categories: ['همه محصولات', 'مانتو و شومیز', 'پیراهن و ست زنانه'],
    products: [
      {
        id: 'pj-1',
        title: 'مانتو و پیراهن زنانه مزون پوشش جنوبی',
        sku: 'PJ-701',
        category: 'مانتو و شومیز',
        priceToman: 1350000,
        oldPriceToman: 1680000,
        imageUrl: '/images/ig-demos/ig-demo-04.jpg',
        fallbackImageUrl: '/images/ig-demos/ig-demo-04.jpg',
        rating: '۴.۹',
        reviewsCount: 129,
        stockCount: 8,
        optionLabel: 'انتخاب سایز',
        options: ['سایز ۱ (۳۶-۳۸)', 'سایز ۲ (۴۰-۴۲)', 'سایز ۳ (۴۴-۴۶)', 'فری‌سایز'],
        specs: ['پارچه خنک و باکیفیت', 'ارسال به سراسر ایران'],
      },
    ],
    dmText: `سلام و وقت بخیر خدمت مدیریت محترم «مزون پوشش جنوبی» (@pooshesh__jonoobi) 🌹
با توجه به ۹۴ هزار دنبال‌کننده پیج شما، نسخه زنده وب‌سایت فروشگاهی رسمی «مزون پوشش جنوبی» رو با لوگو و شماره‌های تماس مستقیم شما (۰۹۳۰۱۳۰۴۲۵۵ و ۰۹۰۲۵۷۴۳۰۴۸) آماده کردیم:

لینک مشاهده زنده سایت اختصاصی شما:
https://pashalan.ir/demo/pooshesh-jonoobi`,
  },
  {
    slug: 'maryammakeup',
    index: 8,
    instagramHandle: '@maryammakeup__',
    instagramUrl: 'https://www.instagram.com/maryammakeup__/',
    brandName: 'گالری مریم',
    tagline: '۸۶ هزار دنبال‌کننده واقعی در اینستاگرام · فروش تک و عمده بدلیجات، اکسسوری و محصولات مراقبتی',
    niche: 'بدلیجات، زیورآلات و اکسسوری',
    realLogoUrl: '/images/real-ig/maryammakeup.webp',
    heroImageUrl: '/images/ig-demos/ig-demo-07.jpg',
    heroFallbackUrl: '/images/ig-demos/ig-demo-07.jpg',
    realPhone: '+989381352060',
    realPhoneDisplay: '۰۹۳۸۱۳۵۲۰۶۰',
    whatsappUrl: 'https://wa.me/989381352060',
    realAddress: 'ارسال فوری تک و عمده به سراسر کشور (پشتیبانی واتساپ و تماس: ۰۹۳۸۱۳۵۲۰۶۰)',
    realBio:
      'گالری مریم (@maryammakeup__) — ۸۶ هزار دنبال‌کننده فعال (بدون وب‌سایت) — فروش آنلاین انواع بدلیجات، زیورآلات استیل و ژوپینگ، اکسسوری و محصولات آرایشی به صورت تک و عمده.',
    yearsActiveLabel: '۸۶K دنبال‌کننده واقعی · بدون سایت',
    suggestedDomain: 'maryamgallery.ir',
    accentHex: '#9D174D',
    announcementText: 'گالری مریم | فروش تک و عمده زیورآلات و اکسسوری | تماس: ۰۹۳۸۱۳۵۲۰۶۰',
    categories: ['همه محصولات', 'زیورآلات و بدلیجات', 'اکسسوری زنانه'],
    products: [
      {
        id: 'mm-1',
        title: 'نیم‌ست و دستبند استیل رنگ‌ثابت گالری مریم',
        sku: 'MM-801',
        category: 'زیورآلات و بدلیجات',
        priceToman: 420000,
        oldPriceToman: 560000,
        imageUrl: '/images/ig-demos/ig-demo-07.jpg',
        fallbackImageUrl: '/images/ig-demos/ig-demo-07.jpg',
        rating: '۴.۹',
        reviewsCount: 152,
        stockCount: 14,
        optionLabel: 'انتخاب مدل',
        options: ['تک', 'بسته‌بندی کادویی'],
        specs: ['رنگ‌ثابت و ضدحساسیت', 'ارسال به سراسر کشور'],
      },
    ],
    dmText: `سلام و وقت بخیر خدمت مدیریت محترم «گالری مریم» (@maryammakeup__) 🌹
با توجه به ۸۶ هزار دنبال‌کننده پیج شما، نسخه زنده وب‌سایت فروشگاهی رسمی «گالری مریم» رو با لوگو و شماره تماس مستقیم شما (۰۹۳۸۱۳۵۲۰۶۰) آماده کردیم:

لینک مشاهده زنده سایت اختصاصی شما:
https://pashalan.ir/demo/maryammakeup`,
  },
  {
    slug: 'fatima-zivaralat',
    index: 9,
    instagramHandle: '@fatima.zivaralat',
    instagramUrl: 'https://www.instagram.com/fatima.zivaralat/',
    brandName: 'زیورآلات فاطیما',
    tagline: '۵۳ هزار دنبال‌کننده واقعی در اینستاگرام · عرضه زیباترین بدلیجات و زیورآلات ژوپینگ رنگ‌ثابت',
    niche: 'زیورآلات و بدلیجات رنگ‌ثابت و ژوپینگ',
    realLogoUrl: '/images/real-ig/fatima-zivaralat.webp',
    heroImageUrl: '/images/ig-demos/ig-demo-07.jpg',
    heroFallbackUrl: '/images/ig-demos/ig-demo-07.jpg',
    realPhone: '+989332585729',
    realPhoneDisplay: '۰۹۳۳۲۵۸۵۷۲۹',
    whatsappUrl: 'https://wa.me/989332585729',
    realAddress: 'ارسال فوری با پست پیشتاز به سراسر کشور (پشتیبانی واتساپ و تماس: ۰۹۳۳۲۵۸۵۷۲۹)',
    realBio:
      'گالری زیورآلات فاطیما (@fatima.zivaralat) — ۵۳ هزار دنبال‌کننده فعال (بدون وب‌سایت) — فروش انواع زیورآلات و بدلیجات استیل و ژوپینگ اورجینال رنگ‌ثابت با ارسال سراسری.',
    yearsActiveLabel: '۵۳K دنبال‌کننده واقعی · بدون سایت',
    suggestedDomain: 'fatimazivaralat.ir',
    accentHex: '#9F1239',
    announcementText: 'زیورآلات فاطیما | ژوپینگ و استیل رنگ‌ثابت با آبکاری طلا | تماس: ۰۹۳۳۲۵۸۵۷۲۹',
    categories: ['همه زیورآلات', 'نیم‌ست و سرویس ژوپینگ', 'دستبند و انگشتر رنگ‌ثابت'],
    products: [
      {
        id: 'fz-1',
        title: 'نیم‌ست ژوپینگ آبکاری طلا ۱۸ عیار زیورآلات فاطیما',
        sku: 'FZ-901',
        category: 'نیم‌ست و سرویس ژوپینگ',
        priceToman: 490000,
        oldPriceToman: 640000,
        imageUrl: '/images/ig-demos/ig-demo-07.jpg',
        fallbackImageUrl: '/images/ig-demos/ig-demo-07.jpg',
        rating: '۴.۹',
        reviewsCount: 134,
        stockCount: 12,
        optionLabel: 'انتخاب رنگ آبکاری',
        options: ['طلایی', 'رزگلد', 'سفید رادیوم'],
        specs: ['ضدحساسیت و رنگ‌ثابت', 'ارسال به سراسر ایران'],
      },
    ],
    dmText: `سلام و وقت بخیر خدمت مدیریت محترم «زیورآلات فاطیما» (@fatima.zivaralat) 🌹
با توجه به ۵۳ هزار دنبال‌کننده پیج شما، نسخه زنده وب‌سایت فروشگاهی رسمی «زیورآلات فاطیما» رو با لوگو و شماره تماس مستقیم شما (۰۹۳۳۲۵۸۵۷۲۹) آماده کردیم:

لینک مشاهده زنده سایت اختصاصی شما:
https://pashalan.ir/demo/fatima-zivaralat`,
  },
  {
    slug: 'piano-off2017',
    index: 10,
    instagramHandle: '@piano_off2017',
    instagramUrl: 'https://www.instagram.com/piano_off2017/',
    brandName: 'بوتیک پیانو',
    tagline: '۴۷ هزار دنبال‌کننده واقعی در اینستاگرام · تهران، شهرری، میدان ساعی، بلوار آوینی',
    niche: 'شومیز، مانتو، شلوار و ست زنانه',
    realLogoUrl: '/images/real-ig/piano-off2017.webp',
    heroImageUrl: '/images/ig-demos/ig-demo-01.jpg',
    heroFallbackUrl: '/images/ig-demos/ig-demo-01.jpg',
    realPhone: '+982155900132',
    realPhoneDisplay: '۰۲۱-۵۵۹۰۰۱۳۲',
    whatsappUrl: 'https://www.instagram.com/piano_off2017/',
    realAddress: 'تهران، شهرری، میدان ساعی، بلوار آوینی، خیابان فدایی، پلاک ۸۹ — بوتیک پیانو',
    realBio:
      'بوتیک پیانو (@piano_off2017) — ۴۷ هزار دنبال‌کننده فعال (بدون وب‌سایت) — فروش حضوری در تهران (شهرری) و آنلاین انواع شومیز، مانتو، شلوار و ست زنانه با ارسال به سراسر کشور.',
    yearsActiveLabel: '۴۷K دنبال‌کننده واقعی · بدون سایت',
    suggestedDomain: 'boutiquepiano.ir',
    accentHex: '#1E1B4B',
    announcementText: 'بوتیک پیانو | فروش حضوری و آنلاین پوشاک زنانه | تلفن: ۰۲۱-۵۵۹۰۰۱۳۲',
    categories: ['همه محصولات', 'مانتو و شومیز', 'شلوار و ست زنانه'],
    products: [
      {
        id: 'po-1',
        title: 'ست شومیز و شلوار زنانه بوتیک پیانو',
        sku: 'PO-1001',
        category: 'مانتو و شومیز',
        priceToman: 1190000,
        oldPriceToman: 1490000,
        imageUrl: '/images/ig-demos/ig-demo-01.jpg',
        fallbackImageUrl: '/images/ig-demos/ig-demo-01.jpg',
        rating: '۴.۹',
        reviewsCount: 118,
        stockCount: 9,
        optionLabel: 'انتخاب سایز',
        options: ['سایز ۱ (۳۶-۳۸)', 'سایز ۲ (۴۰-۴۲)', 'سایز ۳ (۴۴-۴۶)'],
        specs: ['فروش حضوری و آنلاین', 'ارسال به سراسر کشور'],
      },
    ],
    dmText: `سلام و وقت بخیر خدمت مدیریت محترم «بوتیک پیانو» (@piano_off2017) 🌹
با توجه به ۴۷ هزار دنبال‌کننده پیج شما، نسخه زنده وب‌سایت فروشگاهی رسمی «بوتیک پیانو» رو با لوگو، شماره تلفن فروشگاه (۰۲۱-۵۵۹۰۰۱۳۲) و آدرس شهرری آماده کردیم:

لینک مشاهده زنده سایت اختصاصی شما:
https://pashalan.ir/demo/piano-off2017`,
  },
];

interface ClientNoIndexDemoPageProps {
  demoSlug: string;
  onBackToPashalan: () => void;
  onOrderThisDemo: (brandName: string, domainName: string) => void;
}

export function ClientNoIndexDemoPage({
  demoSlug,
  onBackToPashalan,
  onOrderThisDemo,
}: ClientNoIndexDemoPageProps) {
  const [currentSlug, setCurrentSlug] = useState<string>(demoSlug || 'hub');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [cart, setCart] = useState<{ productId: string; option: string; qty: number; customTitle?: string; customPrice?: number }[]>([]);
  const [cartDrawerOpen, setCartDrawerOpen] = useState<boolean>(false);
  const [quickViewProduct, setQuickViewProduct] = useState<RealDemoProduct | null>(null);
  const [sizeGuideOpen, setSizeGuideOpen] = useState<boolean>(false);
  const [checkoutStep, setCheckoutStep] = useState<'browse' | 'checkout' | 'success'>('browse');
  const [paymentMethod, setPaymentMethod] = useState<'shaparak' | 'snapppay' | 'cod'>('snapppay');
  const [customerName, setCustomerName] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('');
  const [customerCity, setCustomerCity] = useState<string>('تهران');
  const [customerAddress, setCustomerAddress] = useState<string>('');
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [ownerBadgeMinimized, setOwnerBadgeMinimized] = useState<boolean>(false);

  // Live Gold Price Ticker & Custom Name-Pendant Builder State
  const [goldGramPriceToman, setGoldGramPriceToman] = useState<number>(4680000);
  const [customPendantName, setCustomPendantName] = useState<string>('سارا');
  const [customPendantFont, setCustomPendantFont] = useState<string>('خوشنویسی نستعلیق');
  const [customPendantWeight, setCustomPendantWeight] = useState<number>(2.5);
  const [customPendantChain, setCustomPendantChain] = useState<'gold-chain' | 'leather-strap' | 'pendant-only'>('gold-chain');

  useEffect(() => {
    setCurrentSlug(demoSlug || 'hub');
  }, [demoSlug]);

  const activeTarget = useMemo(() => {
    const cleanInput = (currentSlug || '')
      .replace(/^@/, '')
      .replace(/[_.]+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '')
      .toLowerCase();
    return (
      REAL_10_INSTAGRAM_SHOPS.find((t) => {
        const cleanHandle = t.instagramHandle
          .replace(/^@/, '')
          .replace(/[_.]+/g, '-')
          .replace(/-+/g, '-')
          .replace(/^-|-$/g, '')
          .toLowerCase();
        return (
          t.slug.toLowerCase() === cleanInput ||
          cleanHandle === cleanInput ||
          t.instagramHandle.replace(/^@/, '').toLowerCase() === (currentSlug || '').toLowerCase()
        );
      }) || null
    );
  }, [currentSlug]);

  // Strict No-Index enforcement on mount and route change
  useEffect(() => {
    let robotsMeta = document.querySelector('meta[name="robots"]') as HTMLMetaElement | null;
    const prevRobots = robotsMeta?.getAttribute('content') || 'index, follow';
    if (!robotsMeta) {
      robotsMeta = document.createElement('meta');
      robotsMeta.setAttribute('name', 'robots');
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.setAttribute('content', 'noindex, nofollow, noarchive');

    let googlebotMeta = document.querySelector('meta[name="googlebot"]') as HTMLMetaElement | null;
    const prevGooglebot = googlebotMeta?.getAttribute('content') || 'index, follow';
    if (!googlebotMeta) {
      googlebotMeta = document.createElement('meta');
      googlebotMeta.setAttribute('name', 'googlebot');
      document.head.appendChild(googlebotMeta);
    }
    googlebotMeta.setAttribute('content', 'noindex, nofollow, noarchive');

    const prevTitle = document.title;
    if (activeTarget) {
      document.title = activeTarget.brandName;
    } else {
      document.title = 'لیست ۱۰ وب‌سایت اختصاصی پیج‌های اینستاگرام (No-Index)';
    }

    return () => {
      if (robotsMeta) robotsMeta.setAttribute('content', prevRobots);
      if (googlebotMeta) googlebotMeta.setAttribute('content', prevGooglebot);
      document.title = prevTitle;
    };
  }, [activeTarget]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2800);
  };

  const switchDemoRoute = (slug: string) => {
    setCurrentSlug(slug);
    setActiveCategory('all');
    setSearchQuery('');
    setCheckoutStep('browse');
    setCartDrawerOpen(false);
    const nextPath = slug === 'hub' ? '/demo' : `/demo/${slug}`;
    if (window.location.pathname !== nextPath) {
      window.history.pushState(null, '', nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedSlug(id);
    showToast('متن با موفقیت کپی شد ✓');
    setTimeout(() => setCopiedSlug(null), 2400);
  };

  useEffect(() => {
    if (!activeTarget) return;
    const initOpts: Record<string, string> = {};
    activeTarget.products.forEach((p) => {
      initOpts[p.id] = p.options[0] || 'استاندارد';
    });
    setSelectedOptions(initOpts);
    setCart([
      {
        productId: activeTarget.products[0].id,
        option: activeTarget.products[0].options[0] || 'استاندارد',
        qty: 1,
      },
    ]);
  }, [activeTarget]);

  const filteredProducts = useMemo(() => {
    if (!activeTarget) return [];
    return activeTarget.products.filter((p) => {
      const catOk =
        activeCategory === 'all' ||
        activeCategory === activeTarget.categories[0] ||
        p.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const searchOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q);
      return catOk && searchOk;
    });
  }, [activeTarget, activeCategory, searchQuery]);

  const getDynamicProductPrice = (p: RealDemoProduct): number => {
    if (activeTarget?.isGoldGallery && p.goldWeightGrams) {
      const wageMultiplier = 1 + (p.goldWagePercent || 12) / 100;
      const raw = p.goldWeightGrams * goldGramPriceToman * wageMultiplier;
      return Math.round(raw / 50000) * 50000;
    }
    return p.priceToman;
  };

  const customPendantCalculatedPrice = useMemo(() => {
    const baseGold = customPendantWeight * goldGramPriceToman * 1.16; // 16% design & laser wage
    const chainAdd =
      customPendantChain === 'gold-chain'
        ? 1.4 * goldGramPriceToman * 1.1
        : customPendantChain === 'leather-strap'
        ? 680000
        : 0;
    return Math.round((baseGold + chainAdd) / 50000) * 50000;
  }, [customPendantWeight, goldGramPriceToman, customPendantChain]);

  const addToCart = (product: RealDemoProduct) => {
    const chosenOpt = selectedOptions[product.id] || product.options[0] || 'استاندارد';
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.productId === product.id && item.option === chosenOpt && !item.customTitle
      );
      if (idx > -1) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], qty: copy[idx].qty + 1 };
        return copy;
      }
      return [...prev, { productId: product.id, option: chosenOpt, qty: 1 }];
    });
    showToast(`«${product.title}» (${chosenOpt}) به سبد خرید اضافه شد ✓`);
  };

  const addCustomNamePendantToCart = () => {
    const cleanName = customPendantName.trim() || 'سارا';
    const chainLabel =
      customPendantChain === 'gold-chain'
        ? 'با زنجیر ونیزی طلا ۱۸ عیار'
        : customPendantChain === 'leather-strap'
        ? 'با دستبند چرم طبیعی گاومیش'
        : 'فقط پلاک طلا ۱۸ عیار';
    setCart((prev) => [
      ...prev,
      {
        productId: `custom-pendant-${Date.now()}`,
        option: `${customPendantFont} · وزن ${customPendantWeight.toLocaleString('fa-IR')} گرم · ${chainLabel}`,
        qty: 1,
        customTitle: `پلاک اسم طلا ۱۸ عیار سفارشی «${cleanName}»`,
        customPrice: customPendantCalculatedPrice,
      },
    ]);
    showToast(`پلاک اسم طلای «${cleanName}» به سبد خرید اضافه شد ✓`);
    setCartDrawerOpen(true);
  };

  const removeFromCart = (index: number) => {
    setCart((prev) => prev.filter((_, idx) => idx !== index));
  };

  const cartDetails = useMemo(() => {
    if (!activeTarget) return [];
    return cart.map((item, idx) => {
      if (item.customTitle && item.customPrice) {
        return {
          idx,
          id: item.productId,
          title: item.customTitle,
          imageUrl: activeTarget.products[0].imageUrl,
          fallbackImageUrl: activeTarget.products[0].fallbackImageUrl,
          unitPrice: item.customPrice,
          option: item.option,
          qty: item.qty,
        };
      }
      const prod =
        activeTarget.products.find((p) => p.id === item.productId) || activeTarget.products[0];
      return {
        idx,
        id: prod.id,
        title: prod.title,
        imageUrl: prod.imageUrl,
        fallbackImageUrl: prod.fallbackImageUrl,
        unitPrice: getDynamicProductPrice(prod),
        option: item.option,
        qty: item.qty,
      };
    });
  }, [cart, activeTarget, goldGramPriceToman]);

  const subtotalToman = useMemo(
    () => cartDetails.reduce((acc, item) => acc + item.unitPrice * item.qty, 0),
    [cartDetails]
  );

  const totalCartQty = useMemo(
    () => cartDetails.reduce((acc, item) => acc + item.qty, 0),
    [cartDetails]
  );

  // ============================================================================
  // HUB VIEW (/demo) — 10 REAL IRANIAN INSTAGRAM PAGES + DIRECT LINKS + DM COPY
  // ============================================================================
  if (!activeTarget) {
    return (
      <div dir="rtl" className="min-h-screen w-full bg-slate-950 text-white py-8 px-4 sm:px-8">
        {toastMsg && (
          <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-2xl bg-emerald-600 text-white text-xs font-extrabold shadow-2xl flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{toastMsg}</span>
          </div>
        )}
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 border border-slate-800 p-6 sm:p-8 shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-extrabold">
                <Lock className="w-3.5 h-3.5" />
                <span>۱۰ پیج واقعی و پرمخاطب اینستاگرام ایران (۴۷K تا ۲۹۱K فالوور) بدون وب‌سایت (No-Index)</span>
              </div>
              <button
                type="button"
                onClick={onBackToPashalan}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-extrabold text-white transition-colors cursor-pointer"
              >
                بازگشت به صفحه اصلی پاشالان
              </button>
            </div>

            <h1 className="text-xl sm:text-3xl font-black text-white leading-snug mb-3">
              ۱۰ پیج واقعی و فعال اینستاگرام ایران که سایت ندارند + وب‌سایت زنده اختصاصی هر برند
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-4xl">
              هر ۱۰ پیج زیر، پیج‌های واقعی، فعال و پرمخاطب اینستاگرام در ایران (بین ۴۷ هزار تا ۲۹۱ هزار دنبال‌کننده) هستند که هیچ‌کدام سایت ندارند. برای هر پیج یک{' '}
              <strong className="text-emerald-300">وب‌سایت فروشگاهی زنده و واقعی در همان صنف</strong> با نام برند تمیز، لوگوی اصلی پیج و شماره تماس مستقیم صاحب پیج آماده شده است.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {REAL_10_INSTAGRAM_SHOPS.map((target) => {
              const demoFullUrl = `https://pashalan.ir/demo/${target.slug}`;
              return (
                <div
                  key={target.slug}
                  className="rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-emerald-500/50 p-5 flex flex-col justify-between gap-4 transition-all shadow-lg"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={target.realLogoUrl}
                          alt={target.brandName}
                          className="w-14 h-14 rounded-2xl object-cover border-2 border-emerald-400/50 bg-white shrink-0"
                        />
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="px-2 py-0.5 rounded-md bg-white/10 text-emerald-300 font-mono text-[11px] font-black">
                              #{target.index.toLocaleString('fa-IR')}
                            </span>
                            <h2 className="text-sm sm:text-base font-black text-white">
                              {target.brandName}
                            </h2>
                          </div>
                          <div className="flex flex-wrap items-center gap-2 mt-1">
                            <a
                              href={target.instagramUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-mono font-bold text-pink-400 hover:text-pink-300"
                              dir="ltr"
                            >
                              <Instagram className="w-3.5 h-3.5" />
                              <span>{target.instagramHandle}</span>
                            </a>
                            <span className="text-[11px] text-emerald-300 font-bold">
                              · {target.yearsActiveLabel}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/60 border border-slate-800/80 rounded-xl p-3">
                      {target.realBio}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                      <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-2.5 flex items-center justify-between">
                        <span className="text-slate-400 font-bold">تلفن/واتساپ پیج:</span>
                        <a
                          href={`tel:${target.realPhone}`}
                          className="font-mono font-black text-emerald-400 hover:underline"
                        >
                          {target.realPhoneDisplay}
                        </a>
                      </div>
                      <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-2.5 flex items-center justify-between">
                        <span className="text-slate-400 font-bold">صنف تخصصی:</span>
                        <span className="font-bold text-amber-300">
                          {target.niche}
                        </span>
                      </div>
                    </div>

                    <div className="rounded-xl bg-emerald-950/30 border border-emerald-500/30 p-2.5 flex items-center justify-between gap-2">
                      <div className="truncate">
                        <span className="text-[10px] text-emerald-300 font-bold block">
                          لینک مستقیم سایت اختصاصی (No-Index):
                        </span>
                        <span
                          className="text-xs font-mono font-extrabold text-white truncate block"
                          dir="ltr"
                        >
                          {demoFullUrl}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyText(demoFullUrl, `url-${target.slug}`)}
                        className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-extrabold shrink-0 cursor-pointer flex items-center gap-1"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span>{copiedSlug === `url-${target.slug}` ? 'کپی شد ✓' : 'کپی لینک'}</span>
                      </button>
                    </div>

                    <div className="rounded-xl bg-slate-950/90 border border-slate-800 p-3 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-extrabold text-amber-300">
                          متن آماده ارسال در دایرکت یا واتساپ {target.instagramHandle}:
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopyText(target.dmText, `dm-${target.slug}`)}
                          className="px-2.5 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500 text-amber-300 hover:text-slate-950 text-[10px] font-extrabold transition-colors cursor-pointer flex items-center gap-1"
                        >
                          <Copy className="w-3 h-3" />
                          <span>
                            {copiedSlug === `dm-${target.slug}` ? 'متن دایرکت کپی شد ✓' : 'کپی متن دایرکت'}
                          </span>
                        </button>
                      </div>
                      <pre className="text-[11px] text-slate-300 font-sans whitespace-pre-wrap leading-relaxed max-h-32 overflow-y-auto">
                        {target.dmText}
                      </pre>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800">
                    <button
                      type="button"
                      onClick={() => switchDemoRoute(target.slug)}
                      className="py-2.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-extrabold flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-md"
                    >
                      <Eye className="w-4 h-4" />
                      <span>ورود به سایت واقعی برند</span>
                    </button>
                    <a
                      href={target.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2.5 px-3 rounded-xl bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 text-white text-xs font-extrabold flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Instagram className="w-4 h-4" />
                      <span>باز کردن پیج اینستاگرام</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // STANDALONE 100% REAL PRODUCTION E-COMMERCE WEBSITE FOR ALL 10 TARGET BRANDS
  // ============================================================================
  const LIVE_CLONE_SLUGS = [
    'pooshake-irani1398',
    'majlesi-arzan',
    'boutique-mann',
    'kifokafshtork1',
    'hooragold',
    'brand-sport',
    'pooshesh-jonoobi',
    'maryammakeup',
    'fatima-zivaralat',
    'piano-off2017',
    'shikopickmantoo',
  ];

  if (LIVE_CLONE_SLUGS.includes(activeTarget.slug)) {
    return (
      <div className="w-full h-screen overflow-hidden bg-white">
        <iframe
          key={activeTarget.slug}
          src={`/live-clones/${activeTarget.slug}.html`}
          title={activeTarget.brandName}
          className="w-full h-full border-0"
        />
      </div>
    );
  }

  return (
    <div dir="rtl" className="min-h-screen w-full bg-[#FAFAFA] text-slate-900 flex flex-col font-sans">
      {/* Toast Feedback */}
      {toastMsg && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl bg-slate-900 text-white text-xs sm:text-sm font-extrabold shadow-2xl border border-slate-700 flex items-center gap-2.5">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* 1. REAL SHOP ANNOUNCEMENT TOP BAR */}
      <div
        className="w-full text-white text-[11px] sm:text-xs font-extrabold py-2.5 px-4 shadow-xs"
        style={{ backgroundColor: activeTarget.accentHex }}
      >
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>{activeTarget.announcementText}</span>
          </div>
          <div className="hidden md:flex items-center gap-4 text-[11px]">
            <a
              href={activeTarget.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:underline font-mono"
              dir="ltr"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>{activeTarget.instagramHandle}</span>
            </a>
            <span>|</span>
            <a href={`tel:${activeTarget.realPhone}`} className="inline-flex items-center gap-1 hover:underline">
              <PhoneCall className="w-3.5 h-3.5" />
              <span>پشتیبانی تلفنی: {activeTarget.realPhoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* 2. LIVE 18K GOLD GRAM PRICE TICKER (ONLY FOR GOLD GALLERIES: BERMEH, SERAJ ZAR, TALA SHAMS) */}
      {activeTarget.isGoldGallery && (
        <div className="w-full bg-amber-950 text-amber-100 border-b border-amber-800/60 py-2 px-4 text-xs">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="font-extrabold text-amber-300">
                نرخ لحظه‌ای هر گرم طلای ۱۸ عیار (عیار ۷۵۰ اتحادیه):
              </span>
              <span className="font-mono font-black text-white text-sm">
                {goldGramPriceToman.toLocaleString('fa-IR')} تومان
              </span>
              <span className="text-[11px] text-amber-200/80 hidden sm:inline">
                (قیمت تمام محصولات سایت به‌صورت خودکار با وزن و اجرت لحظه‌ای محاسبه شده است)
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] text-amber-300 font-bold">تست تغییر نرخ طلا:</span>
              {[4580000, 4680000, 4820000].map((rate) => (
                <button
                  key={rate}
                  type="button"
                  onClick={() => {
                    setGoldGramPriceToman(rate);
                    showToast(`نرخ طلا روی ${rate.toLocaleString('fa-IR')} تومان تنظیم شد و قیمت محصولات آپدیت شد ✓`);
                  }}
                  className={`px-2 py-0.5 rounded-lg font-mono text-[11px] font-bold transition-colors cursor-pointer ${
                    goldGramPriceToman === rate
                      ? 'bg-amber-400 text-slate-950 font-black'
                      : 'bg-amber-900/70 text-amber-200 hover:bg-amber-800'
                  }`}
                >
                  {(rate / 1000000).toLocaleString('fa-IR')}M
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 3. REAL STOREFRONT HEADER WITH BRAND LOGO, SEARCH, PHONE & SHOPPING CART */}
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-4">
          {/* Real Logo + Brand Name + Official Domain */}
          <div className="flex items-center gap-3">
            <img
              src={activeTarget.realLogoUrl}
              alt={activeTarget.brandName}
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl object-cover border-2 shadow-sm bg-white shrink-0"
              style={{ borderColor: activeTarget.accentHex }}
            />
            <div>
              <div className="flex items-center gap-1.5">
                <h1 className="text-base sm:text-xl font-black text-slate-900">
                  {activeTarget.brandName}
                </h1>
                <BadgeCheck className="w-5 h-5 text-blue-600 shrink-0" />
              </div>
              <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500 font-bold mt-0.5">
                <span className="font-mono text-slate-700" dir="ltr">
                  www.{activeTarget.suggestedDomain}
                </span>
                <span>·</span>
                <a
                  href={activeTarget.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pink-600 hover:underline font-mono"
                  dir="ltr"
                >
                  {activeTarget.instagramHandle}
                </a>
              </div>
            </div>
          </div>

          {/* Search Input */}
          <div className="flex-1 max-w-md hidden lg:block">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`جستجو در محصولات ${activeTarget.brandName}...`}
                className="w-full pr-10 pl-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200/70 focus:bg-white border border-transparent focus:border-slate-300 text-xs font-bold text-slate-800 outline-none transition-all"
              />
            </div>
          </div>

          {/* Direct Call, WhatsApp & Cart Buttons */}
          <div className="flex items-center gap-2">
            <a
              href={`tel:${activeTarget.realPhone}`}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-extrabold transition-colors"
            >
              <PhoneCall className="w-4 h-4 text-emerald-600" />
              <span>{activeTarget.realPhoneDisplay}</span>
            </a>

            <a
              href={activeTarget.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-2xl bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white border border-emerald-200 text-xs font-extrabold transition-colors"
              title="گفتگو در واتساپ فروشگاه"
            >
              <MessageCircle className="w-4 h-4" />
              <span className="hidden md:inline">واتساپ</span>
            </a>

            <button
              type="button"
              onClick={() => setCartDrawerOpen(true)}
              className="relative inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-white text-xs sm:text-sm font-black shadow-md transition-transform active:scale-95 cursor-pointer"
              style={{ backgroundColor: activeTarget.accentHex }}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>سبد خرید</span>
              <span className="px-2 py-0.5 rounded-full bg-white text-slate-900 font-mono text-xs font-black">
                {totalCartQty.toLocaleString('fa-IR')}
              </span>
            </button>
          </div>
        </div>

        {/* Category Navigation Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 border-t border-slate-100 flex items-center justify-between gap-3 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-1.5 shrink-0">
            {activeTarget.categories.map((cat, idx) => {
              const isSelected =
                (idx === 0 && activeCategory === 'all') || activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(idx === 0 ? 'all' : cat)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all cursor-pointer ${
                    isSelected
                      ? 'text-white shadow-xs'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                  style={isSelected ? { backgroundColor: activeTarget.accentHex } : undefined}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {activeTarget.sizeGuideRows && (
            <button
              type="button"
              onClick={() => setSizeGuideOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-xs font-extrabold whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Ruler className="w-3.5 h-3.5 text-amber-600" />
              <span>جدول راهنمای سایز</span>
            </button>
          )}
        </div>
      </header>

      {/* 4. REAL HERO BANNER OF THE SHOP */}
      <section className="w-full bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Right Content */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex flex-wrap items-center gap-2">
                <span
                  className="px-3 py-1 rounded-full text-white text-xs font-extrabold shadow-2xs"
                  style={{ backgroundColor: activeTarget.accentHex }}
                >
                  وب‌سایت رسمی {activeTarget.brandName}
                </span>
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-extrabold">
                  ✓ {activeTarget.yearsActiveLabel}
                </span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 leading-tight">
                {activeTarget.tagline}
              </h2>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {activeTarget.realBio}
              </p>

              {/* Real Address & Contact Card */}
              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-2.5 text-xs">
                <div className="flex items-start gap-2 text-slate-700 font-bold">
                  <MapPin className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  <span>{activeTarget.realAddress}</span>
                </div>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={`tel:${activeTarget.realPhone}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-900 font-extrabold hover:border-slate-400"
                  >
                    <PhoneCall className="w-3.5 h-3.5 text-emerald-600" />
                    <span>تلفن مستقیم: {activeTarget.realPhoneDisplay}</span>
                  </a>
                  {activeTarget.landlineDisplay && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-900 font-extrabold">
                      <PhoneCall className="w-3.5 h-3.5 text-blue-600" />
                      <span>{activeTarget.landlineDisplay}</span>
                    </span>
                  )}
                  <a
                    href={activeTarget.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-pink-50 border border-pink-200 text-pink-700 font-extrabold hover:bg-pink-100"
                    dir="ltr"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                    <span>{activeTarget.instagramHandle}</span>
                  </a>
                </div>
              </div>

              {/* Trust Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
                {[
                  { icon: ShieldCheck, title: 'نماد اعتماد اینماد', sub: 'درگاه مستقیم شاپرک' },
                  { icon: CreditCard, title: 'خرید ۴ قسطه اسنپ‌پی', sub: 'بدون سود و ضامن' },
                  { icon: Truck, title: 'ارسال سریع سراسری', sub: 'پست پیشتاز و تیپاکس' },
                  { icon: PackageCheck, title: 'ضمانت اصالت و سلامت', sub: 'پشتیبانی واقعی فروشگاه' },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-xl bg-white border border-slate-200 p-2.5 flex items-center gap-2 shadow-2xs"
                    >
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-white shrink-0"
                        style={{ backgroundColor: activeTarget.accentHex }}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-[11px] font-black text-slate-900">{item.title}</div>
                        <div className="text-[10px] text-slate-500 font-bold">{item.sub}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Left Visual Showcase Card */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden border-2 border-slate-200 shadow-xl bg-slate-900 aspect-[4/3]">
                <img
                  src={activeTarget.products[0].imageUrl}
                  alt={activeTarget.brandName}
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = activeTarget.heroFallbackUrl;
                  }}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />
                <div className="absolute bottom-4 right-4 left-4 flex items-end justify-between gap-3 text-white">
                  <div className="flex items-center gap-3">
                    <img
                      src={activeTarget.realLogoUrl}
                      alt={activeTarget.brandName}
                      className="w-12 h-12 rounded-2xl object-cover border-2 border-white shadow-md bg-white shrink-0"
                    />
                    <div>
                      <div className="text-xs text-emerald-300 font-extrabold">
                        پیج رسمی تاییدشده در اینستاگرام
                      </div>
                      <div className="text-sm sm:text-base font-black">{activeTarget.brandName}</div>
                      <div className="text-xs font-mono text-slate-300" dir="ltr">
                        {activeTarget.instagramHandle}
                      </div>
                    </div>
                  </div>
                  <a
                    href="#products-catalog"
                    className="px-4 py-2 rounded-xl bg-white text-slate-950 text-xs font-black shadow-lg hover:bg-slate-100 shrink-0"
                  >
                    مشاهده محصولات ↓
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE CUSTOM GOLD NAME-PENDANT DESIGNER (FOR @SERAJ_ZAR) */}
      {activeTarget.hasCustomNamePendantBuilder && (
        <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 pt-8">
          <div className="rounded-3xl bg-gradient-to-br from-amber-950 via-stone-900 to-slate-950 text-white border-2 border-amber-500/40 p-6 sm:p-8 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-extrabold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>طراحی آنلاین و سفارش فوری پلاک اسم طلا ۱۸ عیار — اختصاصی طلای سراج زر</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-white">
                  اسم دلخواهتان را وارد کنید و قیمت لحظه‌ای پلاک طلا ۱۸ عیار را ببینید
                </h3>
                <p className="text-xs text-amber-100/80 leading-relaxed">
                  پس از ثبت سفارش، ۳ اتود خطاطی اختصاصی از اسم شما در واتساپ ({activeTarget.realPhoneDisplay}) برایتان ارسال می‌شود و پس از تایید شما با طلای ۱۸ عیار (عیار ۷۵۰) و فاکتور رسمی سراج زر ساخته و ارسال می‌گردد.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div>
                    <label className="block text-[11px] font-extrabold text-amber-300 mb-1.5">
                      ۱. اسم یا شعر مورد نظر (فارسی یا انگلیسی):
                    </label>
                    <input
                      type="text"
                      value={customPendantName}
                      onChange={(e) => setCustomPendantName(e.target.value)}
                      placeholder="مثلاً: سارا / Sara / امیر و مریم"
                      className="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-amber-400/40 text-white text-sm font-black outline-none focus:border-amber-300"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-extrabold text-amber-300 mb-1.5">
                      ۲. سبک خطاطی و تایپوگرافی:
                    </label>
                    <select
                      value={customPendantFont}
                      onChange={(e) => setCustomPendantFont(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-amber-400/40 text-white text-xs font-extrabold outline-none"
                    >
                      <option value="خوشنویسی نستعلیق">خوشنویسی نستعلیق کشیده</option>
                      <option value="خط معلی و شکسته">خط معلی و شکسته هنری</option>
                      <option value="تایپوگرافی مدرن مینیمال">تایپوگرافی مدرن مینیمال</option>
                      <option value="لاتین Cursive کلاسیک">لاتین Cursive کلاسیک</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-extrabold text-amber-300 mb-1.5">
                      ۳. انتخاب وزن پلاک طلا ۱۸ عیار:
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[1.5, 2.5, 4.0].map((w) => (
                        <button
                          key={w}
                          type="button"
                          onClick={() => setCustomPendantWeight(w)}
                          className={`py-2 rounded-xl text-xs font-black border transition-all cursor-pointer ${
                            customPendantWeight === w
                              ? 'bg-amber-400 text-slate-950 border-amber-300'
                              : 'bg-white/5 text-amber-100 border-white/15 hover:bg-white/10'
                          }`}
                        >
                          {w.toLocaleString('fa-IR')} گرم
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-extrabold text-amber-300 mb-1.5">
                      ۴. نوع گردنبند یا دستبند همراه:
                    </label>
                    <div className="grid grid-cols-3 gap-1.5">
                      {[
                        { id: 'gold-chain', label: 'زنجیر طلا' },
                        { id: 'leather-strap', label: 'چرم طبیعی' },
                        { id: 'pendant-only', label: 'فقط پلاک' },
                      ].map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() =>
                            setCustomPendantChain(
                              c.id as 'gold-chain' | 'leather-strap' | 'pendant-only'
                            )
                          }
                          className={`py-2 rounded-xl text-[11px] font-black border transition-all cursor-pointer ${
                            customPendantChain === c.id
                              ? 'bg-amber-400 text-slate-950 border-amber-300'
                              : 'bg-white/5 text-amber-100 border-white/15 hover:bg-white/10'
                          }`}
                        >
                          {c.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Live Calligraphy Preview Card */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border border-amber-400/40 p-6 text-center space-y-4 shadow-inner">
                  <div className="text-[11px] text-amber-300 font-bold">
                    پیش‌نمایش پلاک طلا ۱۸ عیار ({customPendantFont})
                  </div>
                  <div className="py-6 px-4 rounded-2xl bg-radial from-amber-500/20 via-transparent to-transparent border border-amber-500/20">
                    <div className="text-4xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500 drop-shadow-md select-none">
                      {customPendantName.trim() || 'سارا'}
                    </div>
                    <div className="text-[11px] text-amber-200/70 font-bold mt-3">
                      طلای ۱۸ عیار (۷۵۰) · وزن پلاک: {customPendantWeight.toLocaleString('fa-IR')} گرم
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs px-1">
                    <span className="text-slate-300 font-bold">قیمت نهایی با نرخ لحظه‌ای طلا:</span>
                    <span className="text-lg font-mono font-black text-amber-300">
                      {customPendantCalculatedPrice.toLocaleString('fa-IR')} تومان
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={addCustomNamePendantToCart}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 text-slate-950 text-xs sm:text-sm font-black shadow-lg transition-all cursor-pointer"
                  >
                    + ثبت سفارش پلاک اسم «{customPendantName.trim() || 'سارا'}» در سبد خرید
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 6. MAIN E-COMMERCE PRODUCT CATALOG GRID (WITH REAL PHOTOS — ZERO EMOJIS!) */}
      <main id="products-catalog" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-lg sm:text-2xl font-black text-slate-900">
              ویترین محصولات {activeTarget.brandName}
            </h2>
            <p className="text-xs text-slate-500 font-bold mt-0.5">
              تمامی محصولات دارای ضمانت اصالت، امکان خرید نقدی با درگاه شاپرک یا ۴ قسطه اسنپ‌پی هستند
            </p>
          </div>

          {/* Mobile Search */}
          <div className="w-full sm:w-72 lg:hidden">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="جستجوی محصول..."
                className="w-full pr-10 pl-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-800 outline-none"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => {
            const dynamicPrice = getDynamicProductPrice(product);
            const installmentToman = Math.round(dynamicPrice / 4);
            const chosenOpt = selectedOptions[product.id] || product.options[0];
            const isWishlisted = wishlistIds.includes(product.id);
            const discountPercent =
              product.oldPriceToman && product.oldPriceToman > dynamicPrice
                ? Math.round(((product.oldPriceToman - dynamicPrice) / product.oldPriceToman) * 100)
                : null;

            return (
              <article
                key={product.id}
                className="group rounded-3xl bg-white border border-slate-200 hover:border-slate-300 shadow-xs hover:shadow-xl transition-all flex flex-col overflow-hidden"
              >
                {/* Real High-Res Product Photograph */}
                <div className="relative aspect-[4/3] w-full bg-slate-100 overflow-hidden">
                  <img
                    src={product.imageUrl}
                    alt={product.title}
                    loading="lazy"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = product.fallbackImageUrl;
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Top Badges */}
                  <div className="absolute top-3 right-3 left-3 flex items-center justify-between gap-2">
                    {product.badge && (
                      <span
                        className="px-3 py-1 rounded-full text-white text-[11px] font-black shadow-md"
                        style={{ backgroundColor: activeTarget.accentHex }}
                      >
                        {product.badge}
                      </span>
                    )}
                    {discountPercent && (
                      <span className="px-2.5 py-1 rounded-full bg-rose-600 text-white font-mono text-[11px] font-black shadow-md">
                        ٪{discountPercent.toLocaleString('fa-IR')} تخفیف
                      </span>
                    )}
                  </div>

                  {/* Quick View & Wishlist Overlay Actions */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setQuickViewProduct(product)}
                      className="px-3 py-1.5 rounded-xl bg-white/95 hover:bg-white text-slate-900 text-[11px] font-extrabold shadow-md flex items-center gap-1 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>مشخصات کامل</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setWishlistIds((prev) =>
                          prev.includes(product.id)
                            ? prev.filter((x) => x !== product.id)
                            : [...prev, product.id]
                        )
                      }
                      aria-label="افزودن به علاقه‌مندی"
                      className={`w-8 h-8 rounded-xl flex items-center justify-center shadow-md cursor-pointer ${
                        isWishlisted ? 'bg-rose-600 text-white' : 'bg-white/95 text-slate-700'
                      }`}
                    >
                      <Heart className="w-4 h-4 fill-current" />
                    </button>
                  </div>
                </div>

                {/* Product Body */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-[11px] text-slate-500 font-bold">
                      <span>{product.category}</span>
                      <span className="inline-flex items-center gap-1 text-amber-600 font-extrabold">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span>{product.rating}</span>
                        <span className="text-slate-400">
                          ({product.reviewsCount.toLocaleString('fa-IR')} نظر)
                        </span>
                      </span>
                    </div>

                    <h3 className="text-sm sm:text-base font-black text-slate-900 leading-snug">
                      {product.title}
                    </h3>

                    {/* Gold Weight & Wage Breakdown Pill (For Gold Galleries) */}
                    {activeTarget.isGoldGallery && product.goldWeightGrams && (
                      <div className="rounded-xl bg-amber-50 border border-amber-200 px-3 py-1.5 flex items-center justify-between text-[11px] font-bold text-amber-900">
                        <span>وزن طلا: {product.goldWeightGrams.toLocaleString('fa-IR')} گرم (۱۸ عیار)</span>
                        <span>اجرت ساخت: ٪{(product.goldWagePercent || 12).toLocaleString('fa-IR')}</span>
                      </div>
                    )}

                    {/* Specs Bullet List */}
                    <ul className="space-y-1 text-[11px] text-slate-600">
                      {product.specs.map((sp) => (
                        <li key={sp} className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                          <span>{sp}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Option Selector Chips (Size / Weight / Color) */}
                    <div className="pt-1">
                      <div className="flex items-center justify-between text-[11px] font-extrabold text-slate-700 mb-1.5">
                        <span>{product.optionLabel}:</span>
                        <span className="text-emerald-700">
                          موجودی انبار: {product.stockCount.toLocaleString('fa-IR')} عدد
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {product.options.map((opt) => {
                          const active = chosenOpt === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() =>
                                setSelectedOptions((prev) => ({ ...prev, [product.id]: opt }))
                              }
                              className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold border transition-all cursor-pointer ${
                                active
                                  ? 'bg-slate-900 text-white border-slate-900'
                                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-400'
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Price + SnappPay 4-Installment + Add to Cart */}
                  <div className="pt-3 border-t border-slate-100 space-y-3">
                    <div className="flex items-baseline justify-between">
                      <span className="text-xs font-bold text-slate-500">قیمت نهایی:</span>
                      <div className="text-left">
                        {product.oldPriceToman && product.oldPriceToman > dynamicPrice && (
                          <span className="text-xs text-slate-400 line-through font-mono block">
                            {product.oldPriceToman.toLocaleString('fa-IR')}
                          </span>
                        )}
                        <span className="text-lg font-mono font-black text-slate-900">
                          {dynamicPrice.toLocaleString('fa-IR')}{' '}
                          <span className="text-xs font-sans font-bold text-slate-600">تومان</span>
                        </span>
                      </div>
                    </div>

                    <div className="rounded-xl bg-blue-50/80 border border-blue-200/80 px-3 py-1.5 flex items-center justify-between text-[11px]">
                      <span className="font-extrabold text-blue-900">۴ قسط اسنپ‌پی (بدون سود):</span>
                      <span className="font-mono font-black text-blue-700">
                        ماهی {installmentToman.toLocaleString('fa-IR')} تومان
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => addToCart(product)}
                      className="w-full py-3 rounded-2xl text-white text-xs sm:text-sm font-black shadow-md hover:opacity-95 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
                      style={{ backgroundColor: activeTarget.accentHex }}
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>افزودن به سبد خرید</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </main>

      {/* 7. OFFICIAL BRAND FOOTER WITH REAL PHONE, REAL ADDRESS & TRUST BADGES */}
      <footer className="w-full bg-slate-900 text-slate-300 border-t border-slate-800 pt-10 pb-24 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-xs">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <img
                src={activeTarget.realLogoUrl}
                alt={activeTarget.brandName}
                className="w-12 h-12 rounded-2xl object-cover border border-white/20 bg-white"
              />
              <div>
                <div className="text-base font-black text-white">{activeTarget.brandName}</div>
                <div className="text-[11px] font-mono text-emerald-400" dir="ltr">
                  www.{activeTarget.suggestedDomain}
                </div>
              </div>
            </div>
            <p className="text-slate-400 leading-relaxed">{activeTarget.realBio}</p>
          </div>

          <div className="space-y-2.5">
            <div className="text-sm font-black text-white">اطلاعات تماس و پیگیری سفارش‌ها</div>
            <div className="space-y-2 text-slate-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{activeTarget.realAddress}</span>
              </div>
              <div className="flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href={`tel:${activeTarget.realPhone}`} className="font-mono font-bold hover:text-white">
                  {activeTarget.realPhoneDisplay}
                </a>
                {activeTarget.landlineDisplay && <span>({activeTarget.landlineDisplay})</span>}
              </div>
              <div className="flex items-center gap-2">
                <Instagram className="w-4 h-4 text-pink-400 shrink-0" />
                <a
                  href={activeTarget.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono font-bold text-pink-400 hover:underline"
                  dir="ltr"
                >
                  {activeTarget.instagramHandle}
                </a>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-sm font-black text-white">مجوزها و درگاه‌های پرداخت رسمی</div>
            <div className="grid grid-cols-3 gap-2.5">
              <div className="rounded-2xl bg-white/5 border border-white/10 p-3 text-center">
                <ShieldCheck className="w-6 h-6 text-emerald-400 mx-auto mb-1" />
                <div className="text-[11px] font-extrabold text-white">اینماد رسمی</div>
                <div className="text-[10px] text-slate-400">وزارت صمت</div>
              </div>
              <div className="rounded-2xl bg-white/5 border border-white/10 p-3 text-center">
                <CreditCard className="w-6 h-6 text-blue-400 mx-auto mb-1" />
                <div className="text-[11px] font-extrabold text-white">اسنپ‌پی</div>
                <div className="text-[10px] text-slate-400">۴ قسط بدون سود</div>
              </div>
              <div className="rounded-2xl bg-white/5 border border-white/10 p-3 text-center">
                <Lock className="w-6 h-6 text-amber-400 mx-auto mb-1" />
                <div className="text-[11px] font-extrabold text-white">شاپرک</div>
                <div className="text-[10px] text-slate-400">پرداخت امن بانکی</div>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* 8. PRODUCT QUICK-VIEW MODAL */}
      {quickViewProduct && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
              <h3 className="text-sm sm:text-base font-black text-slate-900">
                {quickViewProduct.title}
              </h3>
              <button
                type="button"
                onClick={() => setQuickViewProduct(null)}
                className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-5 items-center">
              <img
                src={quickViewProduct.imageUrl}
                alt={quickViewProduct.title}
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = quickViewProduct.fallbackImageUrl;
                }}
                className="w-full aspect-square object-cover rounded-2xl border border-slate-200"
              />
              <div className="space-y-3 text-xs">
                <div className="text-slate-500 font-bold">کد کالا: {quickViewProduct.sku}</div>
                <ul className="space-y-1.5 text-slate-700 font-bold">
                  {quickViewProduct.specs.map((s) => (
                    <li key={s} className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-2 text-lg font-mono font-black text-slate-900">
                  {getDynamicProductPrice(quickViewProduct).toLocaleString('fa-IR')} تومان
                </div>
                <button
                  type="button"
                  onClick={() => {
                    addToCart(quickViewProduct);
                    setQuickViewProduct(null);
                  }}
                  className="w-full py-3 rounded-xl text-white font-black cursor-pointer"
                  style={{ backgroundColor: activeTarget.accentHex }}
                >
                  افزودن به سبد خرید
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 9. SIZE GUIDE MODAL */}
      {sizeGuideOpen && activeTarget.sizeGuideRows && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Ruler className="w-5 h-5 text-amber-600" />
                <h3 className="text-sm sm:text-base font-black text-slate-900">
                  {activeTarget.sizeGuideTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(false)}
                className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-3">
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-right border-collapse">
                  <thead>
                    <tr className="bg-slate-100 text-slate-800 font-black">
                      <th className="p-2.5 rounded-r-xl">سایز</th>
                      <th className="p-2.5">اندازه دقیق (سانتی‌متر)</th>
                      <th className="p-2.5 rounded-l-xl">توضیحات قواره</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {activeTarget.sizeGuideRows.map((row) => (
                      <tr key={row.size} className="hover:bg-slate-50">
                        <td className="p-2.5 font-black text-slate-900">{row.size}</td>
                        <td className="p-2.5 font-bold text-slate-700">{row.chestOrLength}</td>
                        <td className="p-2.5 text-slate-500 font-bold">{row.fitNote}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 10. FULL INTERACTIVE SHOPPING CART & CHECKOUT DRAWER */}
      {cartDrawerOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex justify-end">
          <div className="bg-white w-full max-w-md h-full flex flex-col justify-between shadow-2xl">
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-slate-900" />
                <h3 className="text-base font-black text-slate-900">
                  سبد خرید {activeTarget.brandName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setCartDrawerOpen(false)}
                className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {checkoutStep === 'browse' && (
                <>
                  {cartDetails.length === 0 ? (
                    <div className="py-16 text-center text-xs font-bold text-slate-400">
                      سبد خرید شما خالی است.
                    </div>
                  ) : (
                    cartDetails.map((item) => (
                      <div
                        key={`${item.id}-${item.idx}`}
                        className="rounded-2xl bg-slate-50 border border-slate-200 p-3 flex items-center gap-3"
                      >
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          onError={(e) => {
                            (e.currentTarget as HTMLImageElement).src = item.fallbackImageUrl;
                          }}
                          className="w-16 h-16 rounded-xl object-cover border border-slate-200 shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-black text-slate-900 truncate">
                            {item.title}
                          </div>
                          <div className="text-[11px] text-slate-500 font-bold mt-0.5">
                            {item.option} · تعداد: {item.qty.toLocaleString('fa-IR')}
                          </div>
                          <div className="text-xs font-mono font-black text-slate-900 mt-1">
                            {(item.unitPrice * item.qty).toLocaleString('fa-IR')} تومان
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.idx)}
                          className="p-2 rounded-xl text-rose-600 hover:bg-rose-50 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))
                  )}
                </>
              )}

              {checkoutStep === 'checkout' && (
                <div className="space-y-3 text-xs">
                  <div className="font-black text-slate-900 text-sm">
                    اطلاعات گیرنده و روش پرداخت آنلاین
                  </div>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="نام و نام خانوادگی گیرنده"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-bold"
                  />
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="شماره موبایل (جهت ارسال کد رهگیری پستی)"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-bold"
                  />
                  <input
                    type="text"
                    value={customerCity}
                    onChange={(e) => setCustomerCity(e.target.value)}
                    placeholder="استان و شهر"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-bold"
                  />
                  <textarea
                    value={customerAddress}
                    onChange={(e) => setCustomerAddress(e.target.value)}
                    placeholder="آدرس دقیق پستی و کدپستی"
                    rows={2}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-bold"
                  />

                  <div className="pt-2 space-y-2">
                    <div className="font-extrabold text-slate-700">انتخاب درگاه پرداخت:</div>
                    {[
                      {
                        id: 'snapppay',
                        title: `پرداخت ۴ قسطه اسنپ‌پی (قسط اول: ${Math.round(subtotalToman / 4).toLocaleString('fa-IR')} تومان)`,
                      },
                      { id: 'shaparak', title: 'پرداخت نقدی با کلیه کارت‌های شتاب (درگاه مستقیم شاپرک)' },
                      { id: 'cod', title: 'پرداخت درب منزل (ویژه پیک تهران)' },
                    ].map((pm) => (
                      <label
                        key={pm.id}
                        className={`flex items-center gap-2 p-3 rounded-xl border cursor-pointer font-bold ${
                          paymentMethod === pm.id
                            ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                            : 'bg-white border-slate-200 text-slate-700'
                        }`}
                      >
                        <input
                          type="radio"
                          name="pm"
                          checked={paymentMethod === pm.id}
                          onChange={() => setPaymentMethod(pm.id as 'shaparak' | 'snapppay' | 'cod')}
                        />
                        <span>{pm.title}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {checkoutStep === 'success' && (
                <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <div className="text-base font-black text-emerald-950">
                    سفارش آزمایشی با موفقیت ثبت شد!
                  </div>
                  <p className="text-xs text-emerald-800 leading-relaxed">
                    دقیقاً به همین سادگی، فالوورهای پیج{' '}
                    <span className="font-mono font-black" dir="ltr">
                      {activeTarget.instagramHandle}
                    </span>{' '}
                    می‌توانند بدون معطلی در دایرکت، ۲۴ ساعته از سایت خودتان خرید کنند و مبلغ مستقیماً به حساب بانکی شما واریز شود.
                  </p>
                </div>
              )}
            </div>

            {cartDetails.length > 0 && (
              <div className="p-5 border-t border-slate-200 bg-slate-50 space-y-3">
                <div className="flex items-center justify-between text-xs font-extrabold">
                  <span>جمع کل سفارش:</span>
                  <span className="text-base font-mono font-black text-slate-900">
                    {subtotalToman.toLocaleString('fa-IR')} تومان
                  </span>
                </div>
                {checkoutStep === 'browse' && (
                  <button
                    type="button"
                    onClick={() => setCheckoutStep('checkout')}
                    className="w-full py-3 rounded-2xl text-white text-xs sm:text-sm font-black shadow-md cursor-pointer"
                    style={{ backgroundColor: activeTarget.accentHex }}
                  >
                    ادامه جهت تسویه حساب و ثبت آدرس ←
                  </button>
                )}
                {checkoutStep === 'checkout' && (
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setCheckoutStep('browse')}
                      className="py-2.5 rounded-xl bg-slate-200 text-slate-800 text-xs font-extrabold cursor-pointer"
                    >
                      بازگشت به سبد
                    </button>
                    <button
                      type="button"
                      onClick={() => setCheckoutStep('success')}
                      className="py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-black cursor-pointer"
                    >
                      تایید و پرداخت آنلاین
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 11. COLLAPSIBLE FLOATING CORNER BADGE FOR THE PAGE OWNER (SO THE SITE REMAINS 100% CLEAN & REAL) */}
      <div className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-md z-40">
        {ownerBadgeMinimized ? (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setOwnerBadgeMinimized(false)}
              className="px-3.5 py-2 rounded-2xl bg-slate-950/90 text-white border border-emerald-400/50 text-xs font-extrabold shadow-xl flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span>پنل فعال‌سازی این سایت برای {activeTarget.instagramHandle}</span>
            </button>
            <button
              type="button"
              onClick={() => switchDemoRoute('hub')}
              className="px-3 py-2 rounded-2xl bg-slate-900/90 text-amber-300 border border-slate-700 text-xs font-extrabold shadow-xl cursor-pointer"
            >
              لیست ۱۰ پیج
            </button>
          </div>
        ) : (
          <div className="rounded-2xl bg-slate-950/95 backdrop-blur-md text-white border border-emerald-400/40 p-3.5 shadow-2xl space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-emerald-300">
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span>
                  پیش‌نمایش اختصاصی طراحی‌شده برای پیج{' '}
                  <strong className="font-mono" dir="ltr">
                    {activeTarget.instagramHandle}
                  </strong>
                </span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => switchDemoRoute('hub')}
                  className="px-2 py-0.5 rounded-lg bg-white/10 hover:bg-white/20 text-[10px] font-extrabold text-amber-300 cursor-pointer"
                >
                  لیست ۱۰ پیج
                </button>
                <button
                  type="button"
                  onClick={() => setOwnerBadgeMinimized(true)}
                  title="کوچک کردن کادر"
                  className="w-6 h-6 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-slate-300 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
            <p className="text-[11px] text-slate-300 leading-relaxed">
              این وب‌سایت فروشگاهی با لوگو و مشخصات واقعی شما آماده شده است و در کمتر از ۴۸ ساعت روی دامنه رسمی{' '}
              <span className="font-mono font-black text-amber-300" dir="ltr">
                {activeTarget.suggestedDomain}
              </span>{' '}
              با اینماد، درگاه شاپرک و اسنپ‌پی فعال می‌شود.
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() =>
                  onOrderThisDemo(activeTarget.brandName, activeTarget.suggestedDomain)
                }
                className="py-2 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-[11px] font-black transition-colors cursor-pointer"
              >
                فعال‌سازی روی دامنه شما
              </button>
              <a
                href="tel:+989197254078"
                className="py-2 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-[11px] font-extrabold flex items-center justify-center gap-1"
              >
                <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
                <span>مشاوره: ۰۹۱۹۷۲۵۴۰۷۸</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
