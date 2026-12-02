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
    slug: 'shikopickmantoo',
    index: 1,
    instagramHandle: '@shikopickmantoo',
    instagramUrl: 'https://www.instagram.com/shikopickmantoo/',
    secondaryHandle: '@shikopickmantoo_admin',
    brandName: 'مزون شیک و پیک مانتو',
    tagline: 'برای شیک بودن کم هزینه کنید · ۷ سال سابقه فروش آنلاین تک و عمده',
    niche: 'مانتو، کت و ست مجلسی زنانه',
    realLogoUrl: '/images/real-ig/shikopickmantoo.jpg',
    heroImageUrl: '/images/ig-demos/ig-demo-01.jpg',
    heroFallbackUrl: '/images/ig-demos/ig-demo-01.jpg',
    realPhone: '+989031643780',
    realPhoneDisplay: '۰۹۰۳۱۶۴۳۷۸۰',
    whatsappUrl: 'https://wa.me/989031643780',
    realAddress: 'تهران — ارسال مستقیم از تولیدی شیک و پیک به سراسر کشور با پست پیشتاز و تیپاکس',
    realBio:
      'برای شیک بودن کم هزینه کنید — ۷ سال سابقه فروش عمده و تک جدیدترین مدل‌های مانتو، کت و شلوار، پالتو و ست مجلسی زنانه با تضمین دوخت و پارچه.',
    yearsActiveLabel: '۷ سال سابقه فروش معتبر',
    suggestedDomain: 'shikopickmanto.ir',
    accentHex: '#be185d',
    announcementText:
      '🔥 کالکشن جدید مزون شیک و پیک مانتو شارژ شد | خرید ۴ قسطه بدون سود با اسنپ‌پی | پشتیبانی و پیگیری: ۰۹۰۳۱۶۴۳۷۸۰',
    sizeGuideTitle: 'جدول استاندارد سایزبندی مزون شیک و پیک (سایز ۳۶ تا ۴۸)',
    sizeGuideRows: [
      { size: 'سایز ۱ (۳۶-۳۸)', chestOrLength: 'دور سینه ۹۴ سانتی‌متر · قد ۸۰', fitNote: 'مناسب وزن ۵۰ تا ۶۲ کیلوگرم' },
      { size: 'سایز ۲ (۴۰-۴۲)', chestOrLength: 'دور سینه ۱۰۲ سانتی‌متر · قد ۸۲', fitNote: 'مناسب وزن ۶۳ تا ۷۴ کیلوگرم' },
      { size: 'سایز ۳ (۴۴-۴۶)', chestOrLength: 'دور سینه ۱۱۰ سانتی‌متر · قد ۸۴', fitNote: 'مناسب وزن ۷۵ تا ۸۶ کیلوگرم' },
      { size: 'فری‌سایز (۳۸ تا ۴۶)', chestOrLength: 'دور سینه ۱۱۴ سانتی‌متر · قواره آزاد', fitNote: 'تنخور آزاد و راحت' },
    ],
    categories: ['همه محصولات', 'مانتو کتی و مجلسی', 'ست کت و شلوار', 'مانتو عبایی و روزمره', 'پالتو و ترنچ‌کت'],
    products: [
      {
        id: 'sp-1',
        title: 'مانتو کتی مجلسی کرپ مازراتی درجه یک یقه انگلیسی',
        sku: 'SPM-1041',
        category: 'مانتو کتی و مجلسی',
        priceToman: 1290000,
        oldPriceToman: 1650000,
        imageUrl: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-01.jpg',
        badge: 'پرفروش‌ترین هفته',
        rating: '۴.۹',
        reviewsCount: 142,
        stockCount: 7,
        optionLabel: 'انتخاب سایز',
        options: ['سایز ۱ (۳۶-۳۸)', 'سایز ۲ (۴۰-۴۲)', 'سایز ۳ (۴۴-۴۶)'],
        specs: ['پارچه کرپ مازراتی وارداتی بدون چروک', 'لایی‌پرشین کامل در یقه و مچ', 'تضمین ثبات رنگ در شستشو'],
      },
      {
        id: 'sp-2',
        title: 'ست دو تکه کت و شلوار واید زنانه مدل دیپلمات',
        sku: 'SPM-1042',
        category: 'ست کت و شلوار',
        priceToman: 1680000,
        oldPriceToman: 2100000,
        imageUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-04.jpg',
        badge: 'ارسال رایگان',
        rating: '۴.۸',
        reviewsCount: 98,
        stockCount: 5,
        optionLabel: 'انتخاب سایز',
        options: ['سایز ۳۸', 'سایز ۴۰', 'سایز ۴۲', 'سایز ۴۴'],
        specs: ['شلوار دمپا واید قد ۱۰۵ با کمر کش‌دار پشت', 'دوخت صنعتی مزونی', 'مناسب استایل رسمی و مهمانی'],
      },
      {
        id: 'sp-3',
        title: 'مانتو عبایی لینن سوزن‌دوزی گلدار تنخور آزاد',
        sku: 'SPM-1043',
        category: 'مانتو عبایی و روزمره',
        priceToman: 1150000,
        oldPriceToman: 1450000,
        imageUrl: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-01.jpg',
        badge: 'تخفیف ویژه سایت',
        rating: '۴.۹',
        reviewsCount: 116,
        stockCount: 11,
        optionLabel: 'انتخاب سایز',
        options: ['فری‌سایز (۳۸ تا ۴۶)', 'سایز بزرگ (۴۶ تا ۵۰)'],
        specs: ['پارچه لینن نخی خنک و ضدحساسیت', 'خرج‌کار سوزن‌دوزی ابریشمی', 'قد ۱۲۰ سانتی‌متر'],
      },
      {
        id: 'sp-4',
        title: 'مانتو کتی ژاکارد ترک طرح برجسته آستین پاکتی',
        sku: 'SPM-1044',
        category: 'مانتو کتی و مجلسی',
        priceToman: 1490000,
        oldPriceToman: 1890000,
        imageUrl: 'https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-04.jpg',
        badge: 'کالکشن مجلسی',
        rating: '۵.۰',
        reviewsCount: 74,
        stockCount: 4,
        optionLabel: 'انتخاب سایز',
        options: ['سایز ۱ (۳۸-۴۰)', 'سایز ۲ (۴۲-۴۴)'],
        specs: ['ژاکارد ترک با نخ لمه نامحسوس', 'دکمه فلزی رنگ‌ثابت', 'قد کت ۷۵ سانتی‌متر'],
      },
      {
        id: 'sp-5',
        title: 'ترنچ‌کت بارانی زنانه کمربنددار آستردار',
        sku: 'SPM-1045',
        category: 'پالتو و ترنچ‌کت',
        priceToman: 1790000,
        oldPriceToman: 2250000,
        imageUrl: 'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-01.jpg',
        badge: '۴ قسطه اسنپ‌پی',
        rating: '۴.۹',
        reviewsCount: 63,
        stockCount: 6,
        optionLabel: 'انتخاب سایز',
        options: ['سایز ۱ (۳۶-۴۰)', 'سایز ۲ (۴۲-۴۶)'],
        specs: ['پارچه مموری ضدآب', 'آستر ساتن ابریشمی کامل', 'کمربند سگک‌دار قابل تنظیم'],
      },
      {
        id: 'sp-6',
        title: 'شومیز مانتویی کتان مراکشی دکمه مخفی',
        sku: 'SPM-1046',
        category: 'مانتو عبایی و روزمره',
        priceToman: 890000,
        oldPriceToman: 1120000,
        imageUrl: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-04.jpg',
        badge: 'اقتصادی و شیک',
        rating: '۴.۸',
        reviewsCount: 189,
        stockCount: 14,
        optionLabel: 'انتخاب سایز',
        options: ['فری‌سایز (۳۶ تا ۴۴)', 'سایز ۲ (۴۴ تا ۴۸)'],
        specs: ['کتان مراکشی بدون آبرفت', 'در ۵ رنگ پرطرفدار', 'مناسب دانشگاه و محل کار'],
      },
    ],
    dmText: `سلام وقت بخیر به تیم محترم مزون شیک و پیک مانتو (@shikopickmantoo) 🌹
با توجه به ۷ سال سابقه درخشان شما در فروش تک و عمده مانتو، نسخه زنده و اختصاصی وب‌سایت رسمی «مزون شیک و پیک مانتو» رو با لوگوی اصلی پیج، شماره تماس مستقیم شما (۰۹۰۳۱۶۴۳۷۸۰)، جدول سایزبندی ۳۶ تا ۴۸ و درگاه خرید ۴ قسطه اسنپ‌پی آماده کردیم.

لینک پیش‌نمایش زنده سایت اختصاصی شما (روی موبایل تست کنید):
https://pashalan.ir/demo/shikopickmantoo

اگر مایل باشید در ۴۸ ساعت روی دامنه رسمی shikopickmanto.ir با اینماد و درگاه مستقیم فعالش می‌کنیم.`,
  },
  {
    slug: 'tezz-shoes',
    index: 2,
    instagramHandle: '@tezz.shoes',
    instagramUrl: 'https://www.instagram.com/tezz.shoes/',
    secondaryHandle: '@tezz_accessories',
    brandName: 'تولیدی و فروشگاه کتونی دخترانه تِز (Tezz Shoes)',
    tagline: 'بروزترین تولیدکننده کتونی دخترونه در بازار بزرگ تهران · ۱۰ سال سابقه فروش آنلاین',
    niche: 'کتانی و کفش اسپرت دخترانه (تک و عمده)',
    realLogoUrl: '/images/real-ig/tezz_shoes.webp',
    heroImageUrl: '/images/ig-demos/ig-demo-02.jpg',
    heroFallbackUrl: '/images/ig-demos/ig-demo-02.jpg',
    realPhone: '+989127342249',
    realPhoneDisplay: '۰۹۱۲۷۳۴۲۲۴۹',
    whatsappUrl: 'https://wa.me/989127342249',
    realAddress: 'تهران، بازار بزرگ تهران — امکان تسویه درب منزل در تهران و ارسال فوری به سراسر ایران',
    realBio:
      'بروزترین تولیدکننده کتونی دخترونه در بازار بزرگ تهران با ۱۰ سال سابقه فروش آنلاین (تک و عمده). امکان تسویه درب منزل برای تهران و ضمانت تعویض سایز.',
    yearsActiveLabel: '۱۰ سال سابقه در بازار بزرگ تهران',
    suggestedDomain: 'tezzshoes.ir',
    accentHex: '#2563eb',
    announcementText:
      '👟 تولیدی کتونی دخترانه تِز (بازار بزرگ تهران) | امکان تسویه درب منزل در تهران + خرید ۴ قسطه اسنپ‌پی | تماس و واتساپ: ۰۹۱۲۷۳۴۲۲۴۹',
    sizeGuideTitle: 'جدول دقیق طول کفی کتونی تِز (سایز ۳۷ تا ۴۱ دخترانه)',
    sizeGuideRows: [
      { size: 'سایز ۳۷', chestOrLength: 'طول کفی ۲۳.۵ سانتی‌متر', fitNote: 'قواره استاندارد دخترانه' },
      { size: 'سایز ۳۸', chestOrLength: 'طول کفی ۲۴.۲ سانتی‌متر', fitNote: 'پرفروش‌ترین سایز' },
      { size: 'سایز ۳۹', chestOrLength: 'طول کفی ۲۴.۸ سانتی‌متر', fitNote: 'قواره استاندارد' },
      { size: 'سایز ۴۰ - ۴۱', chestOrLength: 'طول کفی ۲۵.۵ تا ۲۶.۲ سانتی‌متر', fitNote: 'مناسب پنجه پهن و نرمال' },
    ],
    categories: ['همه کتونی‌ها', 'کتونی لژدار دخترانه', 'اسنیکرز روزمره و دانشگاه', 'کتونی جردن و ساقدار', 'پک عمده همکاری'],
    products: [
      {
        id: 'tz-1',
        title: 'کتونی دخترانه لژدار ۵ سانتی مدل ابری طبی ضدلغزش',
        sku: 'TEZZ-201',
        category: 'کتونی لژدار دخترانه',
        priceToman: 980000,
        oldPriceToman: 1290000,
        imageUrl: '/images/ig-demos/ig-demo-02.jpg',
        fallbackImageUrl: '/images/ig-demos/ig-demo-02.jpg',
        badge: 'تولید مستقیم تِز',
        rating: '۴.۹',
        reviewsCount: 234,
        stockCount: 12,
        optionLabel: 'انتخاب سایز کفش',
        options: ['سایز ۳۷', 'سایز ۳۸', 'سایز ۳۹', 'سایز ۴۰', 'سایز ۴۱'],
        specs: ['زیره PU تزریق مستقیم فوق‌سبک', 'کفی طبی مموری‌فوم قابل شستشو', 'امکان تسویه درب منزل در تهران'],
      },
      {
        id: 'tz-2',
        title: 'کتونی اسپرت دخترانه نیوبالانس ۵۳۰ کپسولی رویه تنفسی',
        sku: 'TEZZ-202',
        category: 'اسنیکرز روزمره و دانشگاه',
        priceToman: 1180000,
        oldPriceToman: 1490000,
        imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-02.jpg',
        badge: 'پرفروش دانشگاهی',
        rating: '۵.۰',
        reviewsCount: 185,
        stockCount: 8,
        optionLabel: 'انتخاب سایز کفش',
        options: ['سایز ۳۷', 'سایز ۳۸', 'سایز ۳۹', 'سایز ۴۰'],
        specs: ['رویه مش اسپیسر ضدتعریق', 'لژ استاندارد مخصوص پیاده‌روی طولانی', '۷۲ ساعت ضمانت تعویض سایز'],
      },
      {
        id: 'tz-3',
        title: 'کتونی دخترانه ونس لژدار سفید مشکی دوروخت',
        sku: 'TEZZ-203',
        category: 'اسنیکرز روزمره و دانشگاه',
        priceToman: 850000,
        oldPriceToman: 1100000,
        imageUrl: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-02.jpg',
        badge: 'قیمت تولیدی بازار',
        rating: '۴.۸',
        reviewsCount: 162,
        stockCount: 16,
        optionLabel: 'انتخاب سایز کفش',
        options: ['سایز ۳۷', 'سایز ۳۸', 'سایز ۳۹', 'سایز ۴۰', 'سایز ۴۱'],
        specs: ['رویه بیاله خارجی قابل دستمال‌کشی', 'دوروخت کامل صنعتی', 'ارسال فوری از بازار بزرگ تهران'],
      },
      {
        id: 'tz-4',
        title: 'کتونی ساقدار دخترانه جردن پاستلی کفی طبی',
        sku: 'TEZZ-204',
        category: 'کتونی جردن و ساقدار',
        priceToman: 1350000,
        oldPriceToman: 1680000,
        imageUrl: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-02.jpg',
        badge: 'کالکشن جدید',
        rating: '۴.۹',
        reviewsCount: 94,
        stockCount: 6,
        optionLabel: 'انتخاب سایز کفش',
        options: ['سایز ۳۷', 'سایز ۳۸', 'سایز ۳۹', 'سایز ۴۰'],
        specs: ['ترکیب رنگ پاستلی خاص دخترانه', 'زیره لاستیکی ضدسایش', 'خرید ۴ قسطه اسنپ‌پی'],
      },
      {
        id: 'tz-5',
        title: 'کتونی آل‌استار لژدار کانورس دخترانه',
        sku: 'TEZZ-205',
        category: 'کتونی لژدار دخترانه',
        priceToman: 790000,
        oldPriceToman: 990000,
        imageUrl: 'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-02.jpg',
        badge: 'تخفیف ویژه',
        rating: '۴.۸',
        reviewsCount: 141,
        stockCount: 9,
        optionLabel: 'انتخاب سایز کفش',
        options: ['سایز ۳۷', 'سایز ۳۸', 'سایز ۳۹', 'سایز ۴۰'],
        specs: ['کتان ضخیم نخ پنبه', 'لژ ۴ سانتی سبک', 'مناسب ۴ فصل'],
      },
      {
        id: 'tz-6',
        title: 'پک عمده ۱۲ جفتی کتونی دخترانه پرفروش تِز (ویژه همکاران)',
        sku: 'TEZZ-206-B2B',
        category: 'پک عمده همکاری',
        priceToman: 7800000,
        oldPriceToman: 9600000,
        imageUrl: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-02.jpg',
        badge: 'فروش عمده بازار',
        rating: '۵.۰',
        reviewsCount: 53,
        stockCount: 10,
        optionLabel: 'انتخاب سری سایزبندی',
        options: ['سری ۱۲ جفتی (۳۷ تا ۴۰)', 'سری ۲۴ جفتی میکس ۲ رنگ'],
        specs: ['ارسال مستقیم با باربری از بازار بزرگ تهران', 'حاشیه سود عالی برای بوتیک‌ها', 'فاکتور رسمی همکاری'],
      },
    ],
    dmText: `سلام و خداقوت به مجموعه کتونی تِز بازار بزرگ تهران (@tezz.shoes) 🌹
با توجه به ۱۰ سال سابقه شما در تولید و فروش تک و عمده کتونی دخترانه، نسخه زنده و کامل وب‌سایت رسمی «کتونی تِز» رو با لوگوی پیج شما، شماره تماس مستقیم (۰۹۱۲۷۳۴۲۲۴۹)، فیلتر سایز ۳۷ تا ۴۱، گزینه تسویه درب منزل تهران و خرید ۴ قسطه اسنپ‌پی آماده کردیم:

لینک پیش‌نمایش زنده سایت اختصاصی شما:
https://pashalan.ir/demo/tezz-shoes

در صورت تمایل در ۴۸ ساعت روی دامنه رسمی tezzshoes.ir با اتصال مستقیم به ترب و اینماد تحویل می‌دیم.`,
  },
  {
    slug: 'bermehgallery',
    index: 3,
    instagramHandle: '@bermehgallery',
    instagramUrl: 'https://www.instagram.com/bermehgallery/',
    brandName: 'گالری طلا و جواهرات بِرمِه (Bermeh Gold & Jewelry)',
    tagline: 'طراحی و ساخت طلا و جواهرات ۱۸ عیار با فاکتور رسمی · شهرک غرب، مجتمع تجاری لیدوما',
    niche: 'طلا و جواهرات ۱۸ عیار',
    realLogoUrl: '/images/real-ig/bermehgallery.webp',
    heroImageUrl: '/images/ig-demos/ig-demo-06.jpg',
    heroFallbackUrl: '/images/ig-demos/ig-demo-06.jpg',
    realPhone: '+989353634337',
    realPhoneDisplay: '۰۹۳۵۳۶۳۴۳۳۷',
    landlineDisplay: '۰۲۱-۸۶۰۹۱۰۱۲',
    whatsappUrl: 'https://wa.me/989353634337',
    realAddress: 'تهران، شهرک غرب، بلوار فرحزادی، مجتمع تجاری لیدوما، طبقه تجاری دوم، واحد ۱۵',
    realBio:
      'گالری طلا و جواهرات بِرمِه — طراحی و ساخت طلاهای ۱۸ عیار دست‌ساز و مدرن با صدور فاکتور رسمی گالری، بسته‌بندی کادویی لوکس و ارسال بیمه‌شده به سراسر کشور.',
    yearsActiveLabel: 'گالری حضوری در مجتمع لیدوما شهرک غرب',
    suggestedDomain: 'bermehgallery.com',
    accentHex: '#b45309',
    isGoldGallery: true,
    announcementText:
      '✨ گالری طلا و جواهرات بِرمِه (شهرک غرب، مجتمع لیدوما، واحد ۱۵) | محاسبه خودکار بر اساس نرخ لحظه‌ای طلا ۱۸ عیار + فاکتور رسمی | تلفن: ۰۲۱۸۶۰۹۱۰۱۲',
    categories: ['همه کلکسیون‌ها', 'گردنبند و آویز طلا ۱۸ عیار', 'دستبند طلا و کارتیه', 'انگشتر و حلقه جواهر', 'گوشواره طلا مینیمال'],
    products: [
      {
        id: 'bg-1',
        title: 'گردنبند طلا ۱۸ عیار مدل ونکلیف صدف طبیعی با زنجیر ایتالیایی',
        sku: 'BRM-701',
        category: 'گردنبند و آویز طلا ۱۸ عیار',
        priceToman: 16450000,
        oldPriceToman: 17900000,
        imageUrl: '/images/ig-demos/ig-demo-06.jpg',
        fallbackImageUrl: '/images/ig-demos/ig-demo-06.jpg',
        badge: 'طلای ۱۸ عیار ۷۵۰',
        rating: '۵.۰',
        reviewsCount: 84,
        stockCount: 3,
        optionLabel: 'طول زنجیر',
        options: ['۴۲ سانتی‌متر استاندارد', '۴۵ سانتی‌متر + حلقه تنظیم'],
        specs: ['وزن خالص طلا: ۲.۹۵ گرم (عیار ۷۵۰)', 'صدور فاکتور رسمی گالری برمه شهرک غرب', 'ارسال بیمه‌شده یا تحویل حضوری در لیدوما'],
        goldWeightGrams: 2.95,
        goldWagePercent: 14,
      },
      {
        id: 'bg-2',
        title: 'دستبند طلا ۱۸ عیار زنجیری کارتیه قفل تیفانی',
        sku: 'BRM-702',
        category: 'دستبند طلا و کارتیه',
        priceToman: 23800000,
        oldPriceToman: 25400000,
        imageUrl: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-06.jpg',
        badge: 'پرفروش گالری لیدوما',
        rating: '۴.۹',
        reviewsCount: 61,
        stockCount: 4,
        optionLabel: 'سایز دور مچ',
        options: ['سایز ۱ (۱۶ سانتی‌متر)', 'سایز ۲ (۱۷.۵ سانتی‌متر)', 'سایز ۳ (۱۹ سانتی‌متر)'],
        specs: ['وزن طلا: ۴.۳۰ گرم طلای ۱۸ عیار', 'آبکاری رادیوم سوئیسی ضدخش', 'جعبه مخمل کادویی گالری برمه'],
        goldWeightGrams: 4.3,
        goldWagePercent: 13,
      },
      {
        id: 'bg-3',
        title: 'انگشتر طلا ۱۸ عیار سولیتر نگین زیرکونیا اتریشی',
        sku: 'BRM-703',
        category: 'انگشتر و حلقه جواهر',
        priceToman: 13900000,
        oldPriceToman: 15200000,
        imageUrl: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-06.jpg',
        badge: 'اجرت ویژه آنلاین',
        rating: '۵.۰',
        reviewsCount: 73,
        stockCount: 5,
        optionLabel: 'سایز انگشتر',
        options: ['سایز ۵۲', 'سایز ۵۴', 'سایز ۵۶', 'سایز ۵۸'],
        specs: ['وزن طلا: ۲.۴۵ گرم (بدون احتساب وزن نگین)', 'مخراج‌کاری میکروسکوپی بدون ریزش', 'فاکتور رسمی ممهور گالری'],
        goldWeightGrams: 2.45,
        goldWagePercent: 15,
      },
      {
        id: 'bg-4',
        title: 'گوشواره طلا ۱۸ عیار حلقه‌ای بولگاری تراش‌خورده',
        sku: 'BRM-704',
        category: 'گوشواره طلا مینیمال',
        priceToman: 11600000,
        oldPriceToman: 12800000,
        imageUrl: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-06.jpg',
        badge: 'هدیه محبوب',
        rating: '۴.۹',
        reviewsCount: 52,
        stockCount: 6,
        optionLabel: 'رنگ طلا',
        options: ['طلای زرد ۱۸ عیار', 'رزگلد ۱۸ عیار'],
        specs: ['وزن طلا: ۲.۱۰ گرم', 'قفل عصایی محکم و ضدحساسیت', 'امکان تعویض تا ۷ روز'],
        goldWeightGrams: 2.1,
        goldWagePercent: 12,
      },
      {
        id: 'bg-5',
        title: 'نیم‌ست طلا ۱۸ عیار مروارید پرورشی و زنجیر فلامینگو',
        sku: 'BRM-705',
        category: 'گردنبند و آویز طلا ۱۸ عیار',
        priceToman: 28900000,
        oldPriceToman: 31500000,
        imageUrl: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-06.jpg',
        badge: 'کالکشن VIP برمه',
        rating: '۵.۰',
        reviewsCount: 39,
        stockCount: 2,
        optionLabel: 'نوع ست',
        options: ['نیم‌ست کامل (گردنبند + گوشواره)', 'ست کامل با دستبند'],
        specs: ['وزن طلا: ۵.۱۵ گرم عیار ۷۵۰', 'مروارید طبیعی آب شیرین', 'ارسال رایگان با پیک اختصاصی در تهران'],
        goldWeightGrams: 5.15,
        goldWagePercent: 16,
      },
      {
        id: 'bg-6',
        title: 'دستبند طلا ۱۸ عیار و سنگ اونیکس مات با پلاک برمه',
        sku: 'BRM-706',
        category: 'دستبند طلا و کارتیه',
        priceToman: 6850000,
        oldPriceToman: 7600000,
        imageUrl: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-06.jpg',
        badge: 'کادویی اقتصادی طلا',
        rating: '۴.۹',
        reviewsCount: 119,
        stockCount: 9,
        optionLabel: 'سایز دستبند',
        options: ['زنانه (بافت کشویی قابل تنظیم)', 'مردانه (بافت کشویی بزرگ)'],
        specs: ['وزن طلا: ۱.۱۸ گرم طلای ۱۸ عیار', 'بافت ابریشمی ضدآب', 'همراه با فاکتور رسمی و پاکت هدیه'],
        goldWeightGrams: 1.18,
        goldWagePercent: 14,
      },
    ],
    dmText: `سلام و عرض ادب خدمت مدیریت محترم گالری طلا و جواهرات بِرمِه (@bermehgallery) 🌹
وب‌سایت رسمی و اختصاصی «گالری طلا و جواهرات برمه» رو با لوگوی اصلی شما، آدرس گالری (شهرک غرب، مجتمع تجاری لیدوما، طبقه ۲، واحد ۱۵)، شماره‌های تماس شما (۰۲۱۸۶۰۹۱۰۱۲ و ۰۹۳۵۳۶۳۴۳۳۷) و سیستم محاسبه خودکار قیمت بر اساس نرخ لحظه‌ای گرم طلای ۱۸ عیار آماده کردیم:

لینک پیش‌نمایش زنده سایت اختصاصی گالری برمه:
https://pashalan.ir/demo/bermehgallery

در صورت تمایل در ۴۸ ساعت روی دامنه رسمی bermehgallery.com با اینماد و درگاه مستقیم فعال می‌شود.`,
  },
  {
    slug: 'seraj-zar',
    index: 4,
    instagramHandle: '@seraj_zar',
    instagramUrl: 'https://www.instagram.com/seraj_zar/',
    brandName: 'گالری طلای سراج زر | طراحی پلاک اسم طلا (Seraj Zar)',
    tagline: 'تلفیق هنر خوشنویسی و طلای ۱۸ عیار · انتخاب اول هنرمندان · طراحی اختصاصی پلاک اسم',
    niche: 'طراحی و ساخت پلاک اسم طلا ۱۸ عیار',
    realLogoUrl: '/images/real-ig/seraj_zar.webp',
    heroImageUrl: '/images/ig-demos/ig-demo-06.jpg',
    heroFallbackUrl: '/images/ig-demos/ig-demo-06.jpg',
    realPhone: '+989120309046',
    realPhoneDisplay: '۰۹۱۲۰۳۰۹۰۴۶',
    landlineDisplay: '۰۲۱-۲۲۲۳۸۲۷۶',
    whatsappUrl: 'https://wa.me/989120309046',
    realAddress: 'تهران — کارگاه و دفتر مرکزی طلای سراج زر (تلفن ثابت: ۰۲۱-۲۲۲۳۸۲۷۶)',
    realBio:
      'گالری طلای سراج زر (@seraj_zar) — تلفیق هنر خط و طلا، طراحی منحصر به فرد پلاک اسم، گردنبند و دستبند طلا ۱۸ عیار با فونت نستعلیق، شکسته و لاتین.',
    yearsActiveLabel: 'انتخاب اول هنرمندان · ساخت سفارشی ۲۴ ساعته',
    suggestedDomain: 'serajzar.com',
    accentHex: '#92400e',
    isGoldGallery: true,
    hasCustomNamePendantBuilder: true,
    announcementText:
      '✒️ گالری طلای سراج زر | طراحی آنلاین پلاک اسم طلا ۱۸ عیار با پیش‌نمایش فونت خوشنویسی | تلفن: ۰۲۱۲۲۲۳۸۲۷۶ و ۰۹۱۲۰۳۰۹۰۴۶',
    categories: ['همه طرح‌ها', 'پلاک اسم طلا نستعلیق', 'دستبند چرم و پلاک طلا', 'پلاک اسم ترکیبی دو نفره', 'انگشتر و گردنبند شعر طلا'],
    products: [
      {
        id: 'sz-1',
        title: 'گردنبند پلاک اسم طلا ۱۸ عیار خوشنویسی نستعلیق سفارشی',
        sku: 'SRJ-301',
        category: 'پلاک اسم طلا نستعلیق',
        priceToman: 12900000,
        oldPriceToman: 14200000,
        imageUrl: '/images/ig-demos/ig-demo-06.jpg',
        fallbackImageUrl: '/images/ig-demos/ig-demo-06.jpg',
        badge: 'طراحی اختصاصی اسم شما',
        rating: '۵.۰',
        reviewsCount: 312,
        stockCount: 15,
        optionLabel: 'وزن انتخابی پلاک طلا',
        options: ['۲ گرم طلا ۱۸ عیار', '۳ گرم طلا ۱۸ عیار', '۴.۵ گرم طلا ۱۸ عیار'],
        specs: ['ارسال ۳ اتود طراحی خطاطی قبل از برش لیزر', 'طلای ۱۸ عیار (۷۵۰) با فاکتور رسمی سراج زر', 'ساخت و ارسال فوری در ۲۴ تا ۴۸ ساعت'],
        goldWeightGrams: 2.3,
        goldWagePercent: 16,
      },
      {
        id: 'sz-2',
        title: 'دستبند چرم طبیعی گاومیش با پلاک اسم طلا ۱۸ عیار دست‌ساز',
        sku: 'SRJ-302',
        category: 'دستبند چرم و پلاک طلا',
        priceToman: 7450000,
        oldPriceToman: 8300000,
        imageUrl: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-06.jpg',
        badge: 'پرفروش‌ترین هدیه آقایان و بانوان',
        rating: '۴.۹',
        reviewsCount: 247,
        stockCount: 18,
        optionLabel: 'رنگ چرم طبیعی',
        options: ['چرم مشکی + پلاک طلا', 'چرم عسلی + پلاک طلا', 'چرم قهوه‌ای تیره + پلاک طلا'],
        specs: ['وزن پلاک طلا: ۱.۳۰ گرم عیار ۷۵۰', 'چرم طبیعی دست‌دوز با قفل استیل رنگ‌ثابت', 'حکاکی رایگان تاریخ داخل قفل'],
        goldWeightGrams: 1.3,
        goldWagePercent: 16,
      },
      {
        id: 'sz-3',
        title: 'پلاک اسم ترکیبی دو نفره (عشقی) طلا ۱۸ عیار با نگین برلیان سنتتیک',
        sku: 'SRJ-303',
        category: 'پلاک اسم ترکیبی دو نفره',
        priceToman: 17800000,
        oldPriceToman: 19500000,
        imageUrl: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-06.jpg',
        badge: 'ویژه سالگرد و ولنتاین',
        rating: '۵.۰',
        reviewsCount: 164,
        stockCount: 9,
        optionLabel: 'نوع زنجیر همراه',
        options: ['زنجیر ونیزی طلا ۱۸ عیار', 'گردنبند مروارید و اونیکس', 'فقط پلاک طلا'],
        specs: ['وزن طلا: ۳.۲۰ گرم طلای ۱۸ عیار', 'طراحی اختصاصی ترکیب دو اسم فارسی یا لاتین', 'جعبه چوبی لوکس سراج زر'],
        goldWeightGrams: 3.2,
        goldWagePercent: 17,
      },
      {
        id: 'sz-4',
        title: 'گردنبند طلا ۱۸ عیار شعر «تو مرا جان و جهانی» خط معلی',
        sku: 'SRJ-304',
        category: 'انگشتر و گردنبند شعر طلا',
        priceToman: 15200000,
        oldPriceToman: 16800000,
        imageUrl: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-06.jpg',
        badge: 'کالکشن اشعار مولانا',
        rating: '۴.۹',
        reviewsCount: 89,
        stockCount: 5,
        optionLabel: 'قطر پلاک',
        options: ['قطر ۲.۵ سانتی‌متر ظریف', 'قطر ۳.۵ سانتی‌متر مجلسی'],
        specs: ['وزن طلا: ۲.۷۵ گرم طلای ۱۸ عیار', 'ضخامت ورق ۷ دهم میلی‌متر مقاوم و ضدخمیدگی', 'فاکتور رسمی طلای سراج زر'],
        goldWeightGrams: 2.75,
        goldWagePercent: 15,
      },
      {
        id: 'sz-5',
        title: 'بوک‌مارک (نشانک کتاب) روکش طلا ۲۴ عیار با حکاکی اسم اختصاصی',
        sku: 'SRJ-305',
        category: 'انگشتر و گردنبند شعر طلا',
        priceToman: 2950000,
        oldPriceToman: 3500000,
        imageUrl: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-06.jpg',
        badge: 'هدیه سازمانی و هنری',
        rating: '۴.۸',
        reviewsCount: 132,
        stockCount: 20,
        optionLabel: 'طرح نشانک',
        options: ['طرح پر سیمرغ + اسم شما', 'طرح گل و مرغ قاجاری + اسم شما'],
        specs: ['آبکاری طلا ۲۴ عیار با گواهی اصالت سراج زر', 'بسته‌بندی نفیس کادویی', 'ارسال فوری سراسری'],
      },
      {
        id: 'sz-6',
        title: 'انگشتر طلا ۱۸ عیار تایپوگرافی اسم سفارشی',
        sku: 'SRJ-306',
        category: 'پلاک اسم طلا نستعلیق',
        priceToman: 14600000,
        oldPriceToman: 16100000,
        imageUrl: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-06.jpg',
        badge: 'ساخت سفارشی',
        rating: '۵.۰',
        reviewsCount: 77,
        stockCount: 8,
        optionLabel: 'سایز رکاب',
        options: ['فری‌سایز قابل تنظیم', 'سایز ۵۴', 'سایز ۵۶', 'سایز ۵۸'],
        specs: ['وزن طلا: ۲.۶۰ گرم طلای ۱۸ عیار', 'طراحی سه‌بعدی اسم مورد نظر شما', 'ضمانت عیار ۷۵۰ اتحادیه طلا و جواهر'],
        goldWeightGrams: 2.6,
        goldWagePercent: 16,
      },
    ],
    dmText: `سلام و عرض ادب خدمت مدیریت محترم گالری طلای سراج زر (@seraj_zar) 🌹
با توجه به تخصص شما در طراحی پلاک اسم طلا، وب‌سایت رسمی «طلای سراج زر» رو همراه با «ابزار آنلاین طراحی و محاسبه قیمت پلاک اسم طلا ۱۸ عیار» (که مشتری اسمش رو تایپ می‌کنه، وزن ۲ تا ۵ گرم و نوع زنجیر/چرم رو انتخاب می‌کنه و آنلاین سفارش می‌ده) با لوگوی پیج و شماره‌های شما (۰۲۱۲۲۲۳۸۲۷۶ و ۰۹۱۲۰۳۰۹۰۴۶) آماده کردیم:

لینک پیش‌نمایش زنده سایت اختصاصی طلای سراج زر:
https://pashalan.ir/demo/seraj-zar

در صورت تمایل در ۴۸ ساعت روی دامنه رسمی serajzar.com فعال می‌شود.`,
  },
  {
    slug: 'talashams1',
    index: 5,
    instagramHandle: '@talashams1',
    instagramUrl: 'https://www.instagram.com/talashams1/',
    brandName: 'گالری طلا شمس (Tala Shams Gallery)',
    tagline: 'فروش انواع مصنوعات طلا ۱۸ عیار با کمترین اجرت و ارسال بیمه‌شده به سراسر ایران',
    niche: 'طلای کم‌اجرت، النگو و سرویس طلا ۱۸ عیار',
    realLogoUrl: '/images/real-ig/talashams1.webp',
    heroImageUrl: '/images/ig-demos/ig-demo-06.jpg',
    heroFallbackUrl: '/images/ig-demos/ig-demo-06.jpg',
    realPhone: '+989121192840',
    realPhoneDisplay: '۰۹۱۲۱۱۹۲۸۴۰',
    landlineDisplay: 'واتساپ: ۰۹۱۳۳۳۳۳۲۲۸',
    whatsappUrl: 'https://wa.me/989133333228',
    realAddress: 'ارسال بیمه‌شده با فاکتور رسمی گالری طلا شمس به سراسر ایران (تماس: ۰۹۱۲۱۱۹۲۸۴۰ · واتساپ: ۰۹۱۳۳۳۳۳۲۲۸)',
    realBio:
      'گالری طلا شمس (@talashams1) — فروش انواع مصنوعات طلا ۱۸ عیار، النگو، سرویس، نیم‌ست، دستبند و انگشتر با کمترین اجرت ساخت و فاکتور رسمی.',
    yearsActiveLabel: 'تضمین کمترین اجرت ساخت + فاکتور رسمی',
    suggestedDomain: 'talashams.ir',
    accentHex: '#d97706',
    isGoldGallery: true,
    announcementText:
      '💛 گالری طلا شمس | فروش طلا ۱۸ عیار با کمترین اجرت (شروع اجرت از ۵٪) | تماس مستقیم: ۰۹۱۲۱۱۹۲۸۴۰ | واتساپ: ۰۹۱۳۳۳۳۳۲۲۸',
    categories: ['همه مصنوعات طلا', 'النگو و تک‌پوش کم‌اجرت', 'نیم‌ست و سرویس عروس', 'زنجیر و گردنبند طلا', 'طلای سرمایه‌ای و سکه پارسیان'],
    products: [
      {
        id: 'ts-1',
        title: 'النگو طلا ۱۸ عیار آینه‌ای دامله کم‌اجرت (اجرت فقط ۶٪)',
        sku: 'SHM-501',
        category: 'النگو و تک‌پوش کم‌اجرت',
        priceToman: 21400000,
        oldPriceToman: 22900000,
        imageUrl: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-06.jpg',
        badge: 'اجرت ۶٪ استثنایی',
        rating: '۵.۰',
        reviewsCount: 194,
        stockCount: 8,
        optionLabel: 'سایز النگو',
        options: ['سایز ۱', 'سایز ۲', 'سایز ۳', 'سایز ۴'],
        specs: ['وزن خالص: ۴.۱۰ گرم طلای ۱۸ عیار', 'اجرت ساخت فقط ۶٪ بدون مالیات اضافی', 'فاکتور رسمی ممهور گالری طلا شمس'],
        goldWeightGrams: 4.1,
        goldWagePercent: 6,
      },
      {
        id: 'ts-2',
        title: 'نیم‌ست طلا ۱۸ عیار تراش لیزری ایتالیایی بدون نگین',
        sku: 'SHM-502',
        category: 'نیم‌ست و سرویس عروس',
        priceToman: 32600000,
        oldPriceToman: 35200000,
        imageUrl: '/images/ig-demos/ig-demo-06.jpg',
        fallbackImageUrl: '/images/ig-demos/ig-demo-06.jpg',
        badge: 'بدون وزن نگین',
        rating: '۴.۹',
        reviewsCount: 112,
        stockCount: 3,
        optionLabel: 'رنگ طلا',
        options: ['طلای زرد ۱۸ عیار', 'دو رنگ زرد و سفید'],
        specs: ['وزن خالص: ۶.۱۰ گرم طلای ۱۸ عیار', 'تراش الماسه درخشان بدون هیچ‌گونه نگین', 'مناسب سرمایه‌گذاری و استفاده مجلسی'],
        goldWeightGrams: 6.1,
        goldWagePercent: 8.5,
      },
      {
        id: 'ts-3',
        title: 'زنجیر طنابی و کارتیه طلا ۱۸ عیار توپر',
        sku: 'SHM-503',
        category: 'زنجیر و گردنبند طلا',
        priceToman: 18900000,
        oldPriceToman: 20400000,
        imageUrl: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-06.jpg',
        badge: 'مناسب سرمایه‌گذاری',
        rating: '۴.۹',
        reviewsCount: 148,
        stockCount: 6,
        optionLabel: 'طول زنجیر',
        options: ['۴۵ سانتی‌متر', '۵۰ سانتی‌متر', '۵۵ سانتی‌متر'],
        specs: ['وزن طلا: ۳.۶۰ گرم عیار ۷۵۰', 'اجرت ساخت ۷٪', 'قفل طوطی محکم ایتالیایی'],
        goldWeightGrams: 3.6,
        goldWagePercent: 7,
      },
      {
        id: 'ts-4',
        title: 'تک‌پوش طلا ۱۸ عیار سیاه‌قلم و تراش البرنادو',
        sku: 'SHM-504',
        category: 'النگو و تک‌پوش کم‌اجرت',
        priceToman: 46800000,
        oldPriceToman: 49900000,
        imageUrl: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-06.jpg',
        badge: 'پرفروش‌ترین تک‌پوش',
        rating: '۵.۰',
        reviewsCount: 83,
        stockCount: 4,
        optionLabel: 'سایز تک‌پوش',
        options: ['سایز ۱', 'سایز ۲', 'سایز ۳'],
        specs: ['وزن طلا: ۸.۹۰ گرم طلای ۱۸ عیار', 'مقاوم و فنری ضدضربه', 'ارسال بیمه‌شده به سراسر کشور'],
        goldWeightGrams: 8.9,
        goldWagePercent: 7.5,
      },
      {
        id: 'ts-5',
        title: 'انگشتر طلا ۱۸ عیار بافت حصیری بدون نگین کم‌اجرت',
        sku: 'SHM-505',
        category: 'زنجیر و گردنبند طلا',
        priceToman: 12400000,
        oldPriceToman: 13500000,
        imageUrl: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-06.jpg',
        badge: 'اجرت ۷٪',
        rating: '۴.۸',
        reviewsCount: 95,
        stockCount: 7,
        optionLabel: 'سایز انگشتر',
        options: ['سایز ۵۳', 'سایز ۵۵', 'سایز ۵۷', 'سایز ۵۹'],
        specs: ['وزن طلا: ۲.۳۵ گرم طلای ۱۸ عیار', 'بدون نگین و کسر وزن هنگام فروش', 'فاکتور رسمی طلا شمس'],
        goldWeightGrams: 2.35,
        goldWagePercent: 7,
      },
      {
        id: 'ts-6',
        title: 'پک شمش و سکه پارسیان طلا ۱۸ عیار وکیوم هولوگرام‌دار (۱ گرمی)',
        sku: 'SHM-506',
        category: 'طلای سرمایه‌ای و سکه پارسیان',
        priceToman: 4820000,
        oldPriceToman: 4990000,
        imageUrl: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-06.jpg',
        badge: 'اجرت فقط ۳٪',
        rating: '۵.۰',
        reviewsCount: 267,
        stockCount: 25,
        optionLabel: 'وزن پارسیان',
        options: ['۱۰۰۰ سوت (۱ گرم)', '۵۰۰ سوت (نیم گرم)', '۱۵۰۰ سوت (۱.۵ گرم)'],
        specs: ['وکیوم ضدجعل با کد استاندارد اتحادیه', 'بهترین گزینه پس‌انداز و هدیه', 'بازخرید تضمین‌شده در گالری شمس'],
        goldWeightGrams: 1.0,
        goldWagePercent: 3,
      },
    ],
    dmText: `سلام و عرض ادب خدمت مدیریت محترم گالری طلا شمس (@talashams1) 🌹
وب‌سایت رسمی و اختصاصی «گالری طلا شمس» رو با سیستم محاسبه خودکار قیمت طلا ۱۸ عیار + جدول شفاف وزن و اجرت هر محصول، لوگوی اصلی پیج و شماره‌های مستقیم شما (۰۹۱۲۱۱۹۲۸۴۰ و واتساپ ۰۹۱۳۳۳۳۳۲۲۸) آماده کردیم تا مشتری بدون نیاز به استعلام قیمت در دایرکت، لحظه‌ای قیمت دقیق رو ببینه و خرید کنه:

لینک پیش‌نمایش زنده سایت اختصاصی طلا شمس:
https://pashalan.ir/demo/talashams1

در صورت تمایل در ۴۸ ساعت روی دامنه رسمی talashams.ir فعال می‌شود.`,
  },
  {
    slug: 'kifokafshtork1',
    index: 6,
    instagramHandle: '@kifokafshtork1',
    instagramUrl: 'https://www.instagram.com/kifokafshtork1/',
    secondaryHandle: '@torkie_online',
    brandName: 'فروشگاه کیف و کفش ترک (Kif o Kafsh Tork)',
    tagline: '۹ سال سابقه فروش آنلاین کیف، کفش مجلسی، بوت و صندل وارداتی ترک',
    niche: 'کیف و کفش زنانه وارداتی ترک',
    realLogoUrl: '/images/real-ig/kifokafshtork1.webp',
    heroImageUrl: '/images/ig-demos/ig-demo-10.jpg',
    heroFallbackUrl: '/images/ig-demos/ig-demo-10.jpg',
    realPhone: '+989197254078',
    realPhoneDisplay: 'ثبت سفارش مستقیم در سایت و دایرکت @kifokafshtork1',
    whatsappUrl: 'https://www.instagram.com/kifokafshtork1/',
    realAddress: 'واردات مستقیم از استانبول و ارسال فوری به سراسر کشور (۹ سال سابقه فروش در @kifokafshtork1 و @torkie_online)',
    realBio:
      'فروشگاه کیف و کفش ترک (@kifokafshtork1) — ۹ سال سابقه فروش آنلاین جدیدترین مدل‌های کیف زنانه، کفش مجلسی پاشنه‌دار، نیم‌بوت و صندل اورجینال ترک.',
    yearsActiveLabel: '۹ سال سابقه واردات مستقیم کیف و کفش ترک',
    suggestedDomain: 'kifokafshtork.ir',
    accentHex: '#78350f',
    announcementText:
      '👜 فروشگاه کیف و کفش ترک (@kifokafshtork1) | ۹ سال سابقه فروش آنلاین | خرید ۴ قسطه بدون سود با اسنپ‌پی + ضمانت تعویض سایز',
    sizeGuideTitle: 'جدول استاندارد قالب کفش‌های ترک (سایز ۳۶ تا ۴۱)',
    sizeGuideRows: [
      { size: 'سایز ۳۶ ترک', chestOrLength: 'طول پا ۲۳ سانتی‌متر', fitNote: 'قالب استاندارد اروپایی' },
      { size: 'سایز ۳۷ ترک', chestOrLength: 'طول پا ۲۳.۶ سانتی‌متر', fitNote: 'قالب استاندارد اروپایی' },
      { size: 'سایز ۳۸ ترک', chestOrLength: 'طول پا ۲۴.۳ سانتی‌متر', fitNote: 'پرفروش‌ترین سایز' },
      { size: 'سایز ۳۹ - ۴۰ ترک', chestOrLength: 'طول پا ۲۵ تا ۲۵.۷ سانتی‌متر', fitNote: 'پاشنه طبی ضدخستگی' },
    ],
    categories: ['همه محصولات ترک', 'کیف دستی و دوشی ترک', 'کفش مجلسی پاشنه‌دار', 'ست کیف و کفش', 'نیم‌بوت و لوفر زنانه'],
    products: [
      {
        id: 'kk-1',
        title: 'کیف دوشی و دستی زنانه چرم صنعتی ترک یراق طلایی رنگ‌ثابت',
        sku: 'TRK-601',
        category: 'کیف دستی و دوشی ترک',
        priceToman: 1480000,
        oldPriceToman: 1850000,
        imageUrl: '/images/ig-demos/ig-demo-10.jpg',
        fallbackImageUrl: '/images/ig-demos/ig-demo-10.jpg',
        badge: 'وارداتی استانبول',
        rating: '۴.۹',
        reviewsCount: 176,
        stockCount: 5,
        optionLabel: 'انتخاب رنگ کیف',
        options: ['مشکی کلاسیک', 'کرم نسکافه‌ای', 'عسلی تیره'],
        specs: ['یراق‌آلات استیل رنگ‌ثابت ترک', 'دارای بند بلند زنجیردار قابل تنظیم', '۳ طبقه مجزا با آستر ساتن ترک'],
      },
      {
        id: 'kk-2',
        title: 'کفش مجلسی زنانه ترک پاشنه ۷ سانتی مدل اسلینگ‌بک نگین‌دار',
        sku: 'TRK-602',
        category: 'کفش مجلسی پاشنه‌دار',
        priceToman: 1790000,
        oldPriceToman: 2250000,
        imageUrl: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-10.jpg',
        badge: 'پاشنه طبی راحت',
        rating: '۵.۰',
        reviewsCount: 129,
        stockCount: 4,
        optionLabel: 'انتخاب سایز کفش',
        options: ['سایز ۳۷', 'سایز ۳۸', 'سایز ۳۹', 'سایز ۴۰'],
        specs: ['کفی پددار ژله‌ای ضدخستگی پا در تالار', 'قالب استاندارد ترک', 'ضمانت تعویض سایز تا ۷۲ ساعت'],
      },
      {
        id: 'kk-3',
        title: 'ست کیف و کفش لوفر چرم ورنی ترک سگک طلایی',
        sku: 'TRK-603',
        category: 'ست کیف و کفش',
        priceToman: 2680000,
        oldPriceToman: 3200000,
        imageUrl: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-10.jpg',
        badge: '۱۰٪ تخفیف خرید ست',
        rating: '۴.۹',
        reviewsCount: 91,
        stockCount: 3,
        optionLabel: 'انتخاب سایز کفش ست',
        options: ['سایز ۳۷ + کیف ست', 'سایز ۳۸ + کیف ست', 'سایز ۳۹ + کیف ست', 'سایز ۴۰ + کیف ست'],
        specs: ['خرید ۴ قسطه بدون سود اسنپ‌پی', 'چرم ورنی ضدترک', 'ارسال رایگان با بسته‌بندی ضدضربه'],
      },
      {
        id: 'kk-4',
        title: 'کیف باگت زنانه ترک مدل زارا با دو بند کوتاه و بلند',
        sku: 'TRK-604',
        category: 'کیف دستی و دوشی ترک',
        priceToman: 1190000,
        oldPriceToman: 1490000,
        imageUrl: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-10.jpg',
        badge: 'پرفروش هفته',
        rating: '۴.۸',
        reviewsCount: 154,
        stockCount: 9,
        optionLabel: 'انتخاب رنگ',
        options: ['مشکی مات', 'سفید شیری', 'زرشکی مجلسی'],
        specs: ['سایز استاندارد ۲۶×۱۵ سانتی‌متر', 'قفل مگنتی مخفی', 'ساخت ترکیه (Made in Turkey)'],
      },
      {
        id: 'kk-5',
        title: 'نیم‌بوت چرم زنانه ترک پاشنه مکعبی ۵ سانتی زیپ‌دار',
        sku: 'TRK-605',
        category: 'نیم‌بوت و لوفر زنانه',
        priceToman: 2150000,
        oldPriceToman: 2650000,
        imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-02.jpg',
        badge: 'کالکشن چهارفصل',
        rating: '۴.۹',
        reviewsCount: 68,
        stockCount: 6,
        optionLabel: 'انتخاب سایز',
        options: ['سایز ۳۷', 'سایز ۳۸', 'سایز ۳۹', 'سایز ۴۰'],
        specs: ['آستر داخلی ضدحساسیت و گرم', 'زیره ترمو ضدلغزش', 'واردات مستقیم از استانبول'],
      },
      {
        id: 'kk-6',
        title: 'صندل مجلسی بندی ترک پاشنه شیشه‌ای',
        sku: 'TRK-606',
        category: 'کفش مجلسی پاشنه‌دار',
        priceToman: 1390000,
        oldPriceToman: 1720000,
        imageUrl: 'https://images.unsplash.com/photo-1515347619362-7dd1422940f9?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-10.jpg',
        badge: 'ارسال فوری',
        rating: '۴.۸',
        reviewsCount: 82,
        stockCount: 7,
        optionLabel: 'انتخاب سایز',
        options: ['سایز ۳۶', 'سایز ۳۷', 'سایز ۳۸', 'سایز ۳۹'],
        specs: ['بند سیلیکونی نرم بدون زدگی پا', 'پاشنه ۶ سانتی نشکن', 'همراه با کاور پارچه‌ای اختصاصی'],
      },
    ],
    dmText: `سلام و وقت بخیر خدمت مدیریت محترم فروشگاه کیف و کفش ترک (@kifokafshtork1) 🌹
با توجه به ۹ سال سابقه درخشان شما در فروش آنلاین کیف و کفش وارداتی ترک، نسخه زنده و کامل وب‌سایت رسمی «کیف و کفش ترک» رو با لوگوی اصلی پیج، جدول سایزبندی ۳۶ تا ۴۰ و درگاه خرید ۴ قسطه اسنپ‌پی آماده کردیم تا مشتری‌ها بتونن ۲۴ ساعته موجودی سایز و رنگ رو ببینند و آنلاین خرید کنند:

لینک پیش‌نمایش زنده سایت اختصاصی شما:
https://pashalan.ir/demo/kifokafshtork1

در صورت تمایل در ۴۸ ساعت روی دامنه رسمی kifokafshtork.ir فعالش می‌کنیم.`,
  },
  {
    slug: 'majlesi-arzan',
    index: 7,
    instagramHandle: '@majlesi_arzan',
    instagramUrl: 'https://www.instagram.com/majlesi_arzan/',
    brandName: 'مزون لباس مجلسی ارزان (تولیدی مستقیم لباس مجلسی)',
    tagline: 'خرید لباس مجلسی زنانه و دخترانه به قیمت تولیدی با ارسال پیشتاز رایگان به سراسر کشور',
    niche: 'لباس مجلسی، ماکسی و پیراهن شب زنانه',
    realLogoUrl: '/images/real-ig/majlesi_arzan.webp',
    heroImageUrl: '/images/ig-demos/ig-demo-01.jpg',
    heroFallbackUrl: '/images/ig-demos/ig-demo-01.jpg',
    realPhone: '+989933925154',
    realPhoneDisplay: '۰۹۹۳۳۹۲۵۱۵۴',
    whatsappUrl: 'https://wa.me/989933925154',
    realAddress: 'ارسال مستقیم از تولیدی با پست پیشتاز رایگان به سراسر ایران (پشتیبانی واتساپ و تماس: ۰۹۹۳۳۹۲۵۱۵۴)',
    realBio:
      'مزون لباس مجلسی ارزان (@majlesi_arzan) — تولید و پخش مستقیم جدیدترین مدل‌های لباس مجلسی زنانه و دخترانه، ماکسی، میدی و سرهمی مجلسی به قیمت تولیدی با ارسال رایگان پست پیشتاز.',
    yearsActiveLabel: 'قیمت مستقیم تولیدی + ارسال پیشتاز رایگان',
    suggestedDomain: 'majlesiarzan.ir',
    accentHex: '#9333ea',
    announcementText:
      '👗 مزون لباس مجلسی ارزان | قیمت مستقیم تولیدی + ارسال رایگان پست پیشتاز به کل ایران + خرید ۴ قسطه اسنپ‌پی | تماس: ۰۹۹۳۳۹۲۵۱۵۴',
    sizeGuideTitle: 'جدول دقیق سایزبندی لباس مجلسی (سایز ۳۶ تا ۵۰)',
    sizeGuideRows: [
      { size: 'سایز ۱ (۳۶-۳۸)', chestOrLength: 'دور سینه ۸۸-۹۲ · دور کمر ۷۲', fitNote: 'قد ماکسی ۱۵۰ سانتی‌متر' },
      { size: 'سایز ۲ (۴۰-۴۲)', chestOrLength: 'دور سینه ۹۶-۱۰۰ · دور کمر ۸۰', fitNote: 'قد ماکسی ۱۵۲ سانتی‌متر' },
      { size: 'سایز ۳ (۴۴-۴۶)', chestOrLength: 'دور سینه ۱۰۴-۱۱۰ · دور کمر ۸۸', fitNote: 'پارچه دارای کشسانی ۲ سانت' },
      { size: 'سایز ۴ (۴۸-۵۰)', chestOrLength: 'دور سینه ۱۱۶-۱۲۲ · دور کمر ۹۸', fitNote: 'قواره استاندارد سایز بزرگ' },
    ],
    categories: ['همه مدل‌های مجلسی', 'ماکسی بلند تالاری', 'پیراهن کوتاه و میدی دخترانه', 'اورال و سرهمی مجلسی', 'سایز بزرگ مجلسی (۴۶ تا ۵۲)'],
    products: [
      {
        id: 'ma-1',
        title: 'پیراهن ماکسی مجلسی ساتن آمریکایی و دانتل سنگ‌دوزی دست‌دوز',
        sku: 'MJL-801',
        category: 'ماکسی بلند تالاری',
        priceToman: 1690000,
        oldPriceToman: 2350000,
        imageUrl: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-01.jpg',
        badge: 'ارسال پیشتاز رایگان',
        rating: '۴.۹',
        reviewsCount: 218,
        stockCount: 6,
        optionLabel: 'انتخاب سایز لباس',
        options: ['سایز ۳۸', 'سایز ۴۰', 'سایز ۴۲', 'سایز ۴۴', 'سایز ۴۶'],
        specs: ['کاپ‌دوزی و فنردوزی کامل بالاتنه', 'پارچه ساتن آمریکایی درجه یک', 'ارسال رایگان با پست پیشتاز به سراسر کشور'],
      },
      {
        id: 'ma-2',
        title: 'لباس مجلسی میدی دخترانه کرپ باربی آستین پفی چاک‌دار',
        sku: 'MJL-802',
        category: 'پیراهن کوتاه و میدی دخترانه',
        priceToman: 1180000,
        oldPriceToman: 1590000,
        imageUrl: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-01.jpg',
        badge: 'قیمت مستقیم تولیدی',
        rating: '۴.۸',
        reviewsCount: 164,
        stockCount: 11,
        optionLabel: 'انتخاب سایز لباس',
        options: ['سایز ۳۶', 'سایز ۳۸', 'سایز ۴۰', 'سایز ۴۲'],
        specs: ['پارچه کرپ باربی گرم بالا بدون دید', 'زیپ مخفی پشت', 'تنخور فوق‌العاده شیک برای تولد و نامزدی'],
      },
      {
        id: 'ma-3',
        title: 'اورال (سرهمی) مجلسی کرپ کش و گیپور ترک کمربنددار',
        sku: 'MJL-803',
        category: 'اورال و سرهمی مجلسی',
        priceToman: 1390000,
        oldPriceToman: 1850000,
        imageUrl: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-04.jpg',
        badge: 'پرفروش هفته',
        rating: '۴.۹',
        reviewsCount: 137,
        stockCount: 8,
        optionLabel: 'انتخاب سایز',
        options: ['سایز ۱ (۳۸-۴۰)', 'سایز ۲ (۴۲-۴۴)', 'سایز ۳ (۴۶-۴۸)'],
        specs: ['دمپا واید قد ۱۱۰', 'خرج‌کار گیپور برجسته ترک', 'ارسال رایگان پست پیشتاز'],
      },
      {
        id: 'ma-4',
        title: 'ماکسی مجلسی مخمل پولکی لمه دنباله‌دار (سایز بزرگ تا ۵۲)',
        sku: 'MJL-804',
        category: 'سایز بزرگ مجلسی (۴۶ تا ۵۲)',
        priceToman: 1750000,
        oldPriceToman: 2290000,
        imageUrl: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-01.jpg',
        badge: 'ویژه سایز بزرگ',
        rating: '۵.۰',
        reviewsCount: 92,
        stockCount: 5,
        optionLabel: 'انتخاب سایز بزرگ',
        options: ['سایز ۴۶', 'سایز ۴۸', 'سایز ۵۰', 'سایز ۵۲'],
        specs: ['برش عمودی لاغرکننده اندام', 'مخمل کشی بدون ریزش پولک', 'خرید ۴ قسطه بدون سود اسنپ‌پی'],
      },
      {
        id: 'ma-5',
        title: 'پیراهن مجلسی حریر شاین پلیسه یقه رومی',
        sku: 'MJL-805',
        category: 'ماکسی بلند تالاری',
        priceToman: 1490000,
        oldPriceToman: 1950000,
        imageUrl: 'https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-04.jpg',
        badge: 'کالکشن تالار',
        rating: '۴.۸',
        reviewsCount: 109,
        stockCount: 7,
        optionLabel: 'انتخاب سایز',
        options: ['سایز ۳۸', 'سایز ۴۰', 'سایز ۴۲', 'سایز ۴۴'],
        specs: ['آسترکشی کامل ژرسه', 'پلیسه حرارتی دائمی', 'در ۴ رنگ مشکی، سبز زمردی، زرشکی و سورمه‌ای'],
      },
      {
        id: 'ma-6',
        title: 'کت و دامن مجلسی ژاکارد لمه طلایی',
        sku: 'MJL-806',
        category: 'پیراهن کوتاه و میدی دخترانه',
        priceToman: 1580000,
        oldPriceToman: 2050000,
        imageUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-01.jpg',
        badge: 'ارسال رایگان',
        rating: '۴.۹',
        reviewsCount: 78,
        stockCount: 6,
        optionLabel: 'انتخاب سایز',
        options: ['سایز ۳۸-۴۰', 'سایز ۴۲-۴۴', 'سایز ۴۶-۴۸'],
        specs: ['ژاکارد درجه یک', 'دامن کلوش قد ۹۰', 'پشتیبانی سایز در واتساپ ۰۹۹۳۳۹۲۵۱۵۴'],
      },
    ],
    dmText: `سلام و خداقوت خدمت مدیریت محترم مزون لباس مجلسی ارزان (@majlesi_arzan) 🌹
وب‌سایت رسمی و اختصاصی «مزون لباس مجلسی ارزان» رو با لوگوی پیج شما، شماره تماس مستقیم (۰۹۹۳۳۹۲۵۱۵۴)، جدول سایزبندی دقیق ۳۶ تا ۵۲، ارسال رایگان پست پیشتاز و درگاه خرید ۴ قسطه اسنپ‌پی آماده کردیم:

لینک پیش‌نمایش زنده سایت اختصاصی شما:
https://pashalan.ir/demo/majlesi-arzan

اگر مایل باشید در ۴۸ ساعت روی دامنه رسمی majlesiarzan.ir با اینماد و درگاه پرداخت فعالش می‌کنیم.`,
  },
  {
    slug: 'mantomodel',
    index: 8,
    instagramHandle: '@mantomodel',
    instagramUrl: 'https://www.instagram.com/mantomodel/',
    secondaryHandle: '@majlese',
    brandName: 'گالری مانتو مدل (Manto Model Official)',
    tagline: 'فروش آنلاین جدیدترین مدل‌های مانتو شیک، کت و پالتو با ارسال رایگان به سراسر کشور',
    niche: 'مانتو، کت و پالتو زنانه',
    realLogoUrl: '/images/real-ig/mantomodel.webp',
    heroImageUrl: '/images/ig-demos/ig-demo-04.jpg',
    heroFallbackUrl: '/images/ig-demos/ig-demo-04.jpg',
    realPhone: '+989056995094',
    realPhoneDisplay: '۰۹۰۵۶۹۹۵۰۹۴',
    whatsappUrl: 'https://wa.me/989056995094',
    realAddress: 'ارسال رایگان با پست پیشتاز به سراسر ایران (پیج اول: @mantomodel · پیج دوم: @majlese · واتساپ: ۰۹۰۵۶۹۹۵۰۹۴)',
    realBio:
      'گالری مانتو مدل (@mantomodel) — فروش آنلاین جدیدترین مدل‌های مانتو شیک، مانتو کتی، پالتو و ست مجلسی زنانه با ارسال رایگان به سراسر کشور.',
    yearsActiveLabel: 'ارسال رایگان سراسر کشور · ۲ پیج فعال',
    suggestedDomain: 'mantomodel.ir',
    accentHex: '#db2777',
    announcementText:
      '✨ گالری مانتو مدل (@mantomodel) | ارسال رایگان به سراسر ایران + خرید ۴ قسطه اسنپ‌پی | پشتیبانی و سفارش: ۰۹۰۵۶۹۹۵۰۹۴',
    sizeGuideTitle: 'راهنمای انتخاب سایز مانتو مدل (سایز ۳۶ تا ۴۸)',
    sizeGuideRows: [
      { size: 'سایز ۱ (۳۶ تا ۳۸)', chestOrLength: 'دور سینه ۹۶ سانتی‌متر', fitNote: 'قد کت ۷۸ سانتی‌متر' },
      { size: 'سایز ۲ (۴۰ تا ۴۲)', chestOrLength: 'دور سینه ۱۰۴ سانتی‌متر', fitNote: 'قد کت ۸۰ سانتی‌متر' },
      { size: 'سایز ۳ (۴۴ تا ۴۸)', chestOrLength: 'دور سینه ۱۱۲ سانتی‌متر', fitNote: 'قد کت ۸۲ سانتی‌متر' },
    ],
    categories: ['همه مدل‌ها', 'مانتو کتی و سوزن‌دوزی', 'پالتو و کاپشن زنانه', 'ست مانتو و شلوار', 'مانتو دانشجویی و اداری'],
    products: [
      {
        id: 'mm-1',
        title: 'مانتو کتی سوزن‌دوزی ابریشمی یقه بلیزر آستردار',
        sku: 'MMD-901',
        category: 'مانتو کتی و سوزن‌دوزی',
        priceToman: 1450000,
        oldPriceToman: 1820000,
        imageUrl: '/images/ig-demos/ig-demo-01.jpg',
        fallbackImageUrl: '/images/ig-demos/ig-demo-01.jpg',
        badge: 'ارسال رایگان',
        rating: '۴.۹',
        reviewsCount: 156,
        stockCount: 7,
        optionLabel: 'انتخاب سایز',
        options: ['سایز ۱ (۳۶-۳۸)', 'سایز ۲ (۴۰-۴۲)', 'سایز ۳ (۴۴-۴۶)'],
        specs: ['پارچه کرپ کنزو درجه یک', 'سوزن‌دوزی متراکم بدون نخ‌کش شدن', 'ارسال رایگان پست پیشتاز'],
      },
      {
        id: 'mm-2',
        title: 'پالتو فوتر کوبیده ترک یقه انگلیسی بلند کمربنددار',
        sku: 'MMD-902',
        category: 'پالتو و کاپشن زنانه',
        priceToman: 1980000,
        oldPriceToman: 2490000,
        imageUrl: '/images/ig-demos/ig-demo-04.jpg',
        fallbackImageUrl: '/images/ig-demos/ig-demo-04.jpg',
        badge: '۴ قسطه اسنپ‌پی',
        rating: '۵.۰',
        reviewsCount: 118,
        stockCount: 5,
        optionLabel: 'انتخاب سایز',
        options: ['سایز ۳۸-۴۰', 'سایز ۴۲-۴۴', 'سایز ۴۶-۴۸'],
        specs: ['فوتر کوبیده ضدپرز', 'آسترکشی کامل ساتن', 'در ۳ رنگ شتری، مشکی و طوسی'],
      },
      {
        id: 'mm-3',
        title: 'ست مانتو کتی و شلوار مازراتی خط‌اتودار اداری و رسمی',
        sku: 'MMD-903',
        category: 'ست مانتو و شلوار',
        priceToman: 1650000,
        oldPriceToman: 2050000,
        imageUrl: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-01.jpg',
        badge: 'پرفروش اداری',
        rating: '۴.۹',
        reviewsCount: 143,
        stockCount: 9,
        optionLabel: 'انتخاب سایز ست',
        options: ['سایز ۳۸', 'سایز ۴۰', 'سایز ۴۲', 'سایز ۴۴', 'سایز ۴۶'],
        specs: ['بدون چروک و پرزدهی', 'دوخت صنعتی با ضمانت', 'ارسال رایگان به سراسر کشور'],
      },
      {
        id: 'mm-4',
        title: 'کاپشن پافر و کت مموری آستر پشم‌شیشه کلاه‌دار',
        sku: 'MMD-904',
        category: 'پالتو و کاپشن زنانه',
        priceToman: 1590000,
        oldPriceToman: 1990000,
        imageUrl: 'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-04.jpg',
        badge: 'ضدآب و گرم',
        rating: '۴.۸',
        reviewsCount: 87,
        stockCount: 6,
        optionLabel: 'انتخاب سایز',
        options: ['فری‌سایز ۱ (۳۶-۴۰)', 'فری‌سایز ۲ (۴۲-۴۶)'],
        specs: ['رویه مموری ضدآب', 'کلاه جداشونده زیپ‌دار', 'ارسال رایگان'],
      },
      {
        id: 'mm-5',
        title: 'مانتو دانشجویی کتان تنسل جیب‌پاکتی قد ۹۰',
        sku: 'MMD-905',
        category: 'مانتو دانشجویی و اداری',
        priceToman: 1120000,
        oldPriceToman: 1390000,
        imageUrl: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-01.jpg',
        badge: 'محبوب دانشجویان',
        rating: '۴.۹',
        reviewsCount: 204,
        stockCount: 14,
        optionLabel: 'انتخاب سایز',
        options: ['سایز ۱ (۳۶-۴۰)', 'سایز ۲ (۴۲-۴۶)'],
        specs: ['پارچه تنسل خنک و سبک', 'قد استاندارد ۹۰ سانتی‌متر', 'ارسال رایگان سراسری'],
      },
      {
        id: 'mm-6',
        title: 'مانتو ژاکارد مجلسی خرج‌کار مروارید دوزی',
        sku: 'MMD-906',
        category: 'مانتو کتی و سوزن‌دوزی',
        priceToman: 1690000,
        oldPriceToman: 2150000,
        imageUrl: 'https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-04.jpg',
        badge: 'کالکشن @majlese',
        rating: '۵.۰',
        reviewsCount: 64,
        stockCount: 4,
        optionLabel: 'انتخاب سایز',
        options: ['سایز ۱ (۳۸-۴۰)', 'سایز ۲ (۴۲-۴۴)'],
        specs: ['مروارید پرچ‌شده بدون ریزش', 'لایی‌کشی کامل', 'خرید ۴ قسطه اسنپ‌پی'],
      },
    ],
    dmText: `سلام و وقت بخیر خدمت مدیریت محترم گالری مانتو مدل (@mantomodel) 🌹
وب‌سایت رسمی و اختصاصی «مانتو مدل» رو با لوگوی اصلی پیج شما، شماره تماس و واتساپ مستقیم (۰۹۰۵۶۹۹۵۰۹۴)، جدول سایزبندی ۳۶ تا ۴۸، ارسال رایگان و درگاه خرید ۴ قسطه اسنپ‌پی آماده کردیم:

لینک پیش‌نمایش زنده سایت اختصاصی مانتو مدل:
https://pashalan.ir/demo/mantomodel

در صورت تمایل در ۴۸ ساعت روی دامنه رسمی mantomodel.ir فعال می‌شود.`,
  },
  {
    slug: 'zarvan-gallery021',
    index: 9,
    instagramHandle: '@zarvan_gallery021',
    instagramUrl: 'https://www.instagram.com/zarvan_gallery021/',
    brandName: 'گالری زیورآلات و بدلیجات زروان ۰۲۱ (Zarvan Gallery 021)',
    tagline: 'عرضه انواع زیورآلات، بدلیجات رنگ‌ثابت و ژوپینگ اورجینال از برندهای معتبر دنیا',
    niche: 'زیورآلات، بدلیجات رنگ‌ثابت و ژوپینگ',
    realLogoUrl: '/images/real-ig/zarvan_gallery021.webp',
    heroImageUrl: '/images/ig-demos/ig-demo-07.jpg',
    heroFallbackUrl: '/images/ig-demos/ig-demo-07.jpg',
    realPhone: '+989192702366',
    realPhoneDisplay: '۰۹۱۹۲۷۰۲۳۶۶',
    whatsappUrl: 'https://wa.me/989192702366',
    realAddress: 'تهران (۰۲۱) — ارسال سریع به سراسر ایران با پست پیشتاز و پیک تهران (پشتیبانی واتساپ، تلگرام و ایتا: ۰۹۱۹۲۷۰۲۳۶۶)',
    realBio:
      'گالری زیورآلات زروان ۰۲۱ (@zarvan_gallery021) — عرضه انواع زیورآلات، بدلیجات استیل ۳۱۶ و ژوپینگ اورجینال با آبکاری طلا و ضمانت ثبات رنگ.',
    yearsActiveLabel: 'ضمانت کتبی ثبات رنگ · ارسال فوری از تهران',
    suggestedDomain: 'zarvangallery.ir',
    accentHex: '#e11d48',
    announcementText:
      '💎 گالری زیورآلات زروان ۰۲۱ | ژوپینگ و استیل رنگ‌ثابت با آبکاری طلا | ارسال رایگان برای سبدهای بالای ۷۰۰ هزار تومان | تماس: ۰۹۱۹۲۷۰۲۳۶۶',
    categories: ['همه زیورآلات', 'نیم‌ست و سرویس ژوپینگ', 'دستبند و بنگل کارتیر استیل', 'گوشواره و پیرسینگ ضدحساسیت', 'انگشتر و پابند رنگ‌ثابت'],
    products: [
      {
        id: 'zv-1',
        title: 'نیم‌ست ژوپینگ اورجینال آبکاری طلا ۱۸ عیار نگین اتریشی',
        sku: 'ZRV-401',
        category: 'نیم‌ست و سرویس ژوپینگ',
        priceToman: 540000,
        oldPriceToman: 690000,
        imageUrl: '/images/ig-demos/ig-demo-07.jpg',
        fallbackImageUrl: '/images/ig-demos/ig-demo-07.jpg',
        badge: 'حک برند Xuping',
        rating: '۴.۹',
        reviewsCount: 198,
        stockCount: 14,
        optionLabel: 'رنگ آبکاری',
        options: ['طلایی (کپی طلا)', 'رزگلد', 'سفید رادیوم'],
        specs: ['حک لوگوی Xuping داخل قفل', 'ضدحساسیت و کاملاً مشابه طلا', 'همراه با جعبه کادویی زروان گالری'],
      },
      {
        id: 'zv-2',
        title: 'پک دستبند بنگل کارتیه پیچ و میخ استیل ۳۱۶ رنگ‌ثابت',
        sku: 'ZRV-402',
        category: 'دستبند و بنگل کارتیر استیل',
        priceToman: 480000,
        oldPriceToman: 620000,
        imageUrl: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-07.jpg',
        badge: 'پرفروش‌ترین ست',
        rating: '۵.۰',
        reviewsCount: 254,
        stockCount: 18,
        optionLabel: 'سایز دور مچ',
        options: ['سایز ظریف (۵.۸ سانت)', 'سایز استاندارد (۶.۲ سانت)'],
        specs: ['استیل ۳۱۶ جراحی ضدآب و استخر', 'پیچ‌گوشتی مخصوص برای مدل کارتیه پیچ', 'ضمانت ثبات رنگ ۲ ساله'],
      },
      {
        id: 'zv-3',
        title: 'گوشواره آویزی جواهری یاقوت کبود و زیرکونیا',
        sku: 'ZRV-403',
        category: 'گوشواره و پیرسینگ ضدحساسیت',
        priceToman: 390000,
        oldPriceToman: 490000,
        imageUrl: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-07.jpg',
        badge: 'ضدحساسیت',
        rating: '۴.۸',
        reviewsCount: 132,
        stockCount: 11,
        optionLabel: 'رنگ نگین مرکزی',
        options: ['آبی یاقوتی', 'سبز زمردی', 'سفید برلیانی'],
        specs: ['میخ نقره ۹۲۵ ضدحساسیت گوش', 'مخراج‌کاری ظریف جواهری', 'مناسب مجالس و مهمانی'],
      },
      {
        id: 'zv-4',
        title: 'گردنبند دو لاین ماری و سکه الیزابت استیل طلایی',
        sku: 'ZRV-404',
        category: 'نیم‌ست و سرویس ژوپینگ',
        priceToman: 345000,
        oldPriceToman: 450000,
        imageUrl: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-06.jpg',
        badge: 'ترند اینستاگرام',
        rating: '۴.۹',
        reviewsCount: 171,
        stockCount: 22,
        optionLabel: 'طول زنجیر',
        options: ['۴۰ + ۵ سانتی‌متر زنجیر رگلاژ'],
        specs: ['استیل ۳۱۶ رنگ‌ثابت', 'بدون تغییر رنگ در برابر عطر و رطوبت', 'ارسال فوری از تهران'],
      },
      {
        id: 'zv-5',
        title: 'انگشتر سولیتر تک‌نگین ژوپینگ مشابه جواهر',
        sku: 'ZRV-405',
        category: 'انگشتر و پابند رنگ‌ثابت',
        priceToman: 295000,
        oldPriceToman: 390000,
        imageUrl: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-07.jpg',
        badge: 'موهبت درخشش',
        rating: '۴.۹',
        reviewsCount: 146,
        stockCount: 16,
        optionLabel: 'سایز انگشتر',
        options: ['سایز ۶', 'سایز ۷', 'سایز ۸', 'سایز ۹'],
        specs: ['نگین اتریشی با تراش برلیان', 'آبکاری رادیوم و طلا', 'تشخیص غیرقابل تفکیک از طلای سفید'],
      },
      {
        id: 'zv-6',
        title: 'سرویس کامل عروس تیتانیوم و ژوپینگ (گردنبند، دستبند، گوشواره و انگشتر)',
        sku: 'ZRV-406',
        category: 'نیم‌ست و سرویس ژوپینگ',
        priceToman: 1290000,
        oldPriceToman: 1650000,
        imageUrl: '/images/ig-demos/ig-demo-06.jpg',
        fallbackImageUrl: '/images/ig-demos/ig-demo-06.jpg',
        badge: 'ارسال رایگان + ۴ قسطه',
        rating: '۵.۰',
        reviewsCount: 89,
        stockCount: 5,
        optionLabel: 'رنگ سرویس',
        options: ['سفید جواهری', 'طلایی کلاسیک'],
        specs: ['۴ تکه کامل با جعبه چرمی لوکس', 'ارسال رایگان به سراسر کشور', 'خرید ۴ قسطه اسنپ‌پی'],
      },
    ],
    dmText: `سلام و وقت بخیر خدمت مدیریت محترم گالری زیورآلات زروان ۰۲۱ (@zarvan_gallery021) 🌹
چون سفارش‌های زیورآلات و ژوپینگ معمولاً چندقلمی هستند و جمع زدن قیمت‌ها در دایرکت وقت زیادی می‌گیره، وب‌سایت فروشگاهی اختصاصی «گالری زروان ۰۲۱» رو با لوگوی پیج شما، شماره تماس مستقیم (۰۹۱۹۲۷۰۲۳۶۶)، سبد خرید چندقلمی و نوار ارسال رایگان بالای ۷۰۰ هزار تومان آماده کردیم:

لینک پیش‌نمایش زنده سایت اختصاصی گالری زروان ۰۲۱:
https://pashalan.ir/demo/zarvan-gallery021

در صورت تمایل در ۴۸ ساعت روی دامنه رسمی zarvangallery.ir فعالش می‌کنیم.`,
  },
  {
    slug: 'fashion-zivaralat',
    index: 10,
    instagramHandle: '@fashion_zivaralat',
    instagramUrl: 'https://www.instagram.com/fashion_zivaralat/',
    brandName: 'گالری فشن زیورآلات و نقره مارک (Fashion Zivaralat)',
    tagline: 'فروش آنلاین زیورآلات، بدلیجات استیل و سرویس نقره ۹۲۵ مارک با آبکاری طلا',
    niche: 'زیورآلات مارک و سرویس نقره ۹۲۵',
    realLogoUrl: '/images/real-ig/fashion_zivaralat.webp',
    heroImageUrl: '/images/ig-demos/ig-demo-07.jpg',
    heroFallbackUrl: '/images/ig-demos/ig-demo-07.jpg',
    realPhone: '+989351146181',
    realPhoneDisplay: '۰۹۳۵۱۱۴۶۱۸۱',
    whatsappUrl: 'https://wa.me/989351146181',
    realAddress: 'ارسال فوری با پست پیشتاز به سراسر ایران (ثبت سفارش و پشتیبانی واتساپ: ۰۹۳۵۱۱۴۶۱۸۱)',
    realBio:
      'گالری فشن زیورآلات (@fashion_zivaralat) — فروش آنلاین جدیدترین کلکسیون‌های نقره ۹۲۵ ایتالیایی و تایلندی، نیم‌ست‌های مارک (ونکلیف، کارتیه، تیفانی، بولگاری) و بدلیجات رنگ‌ثابت.',
    yearsActiveLabel: 'تضمین عیار ۹۲۵ نقره و آبکاری طلای سفید',
    suggestedDomain: 'fashionzivaralat.ir',
    accentHex: '#0f172a',
    announcementText:
      '✨ گالری فشن زیورآلات و نقره مارک (@fashion_zivaralat) | نقره عیار ۹۲۵ با فاکتور اصالت + خرید ۴ قسطه اسنپ‌پی | تماس: ۰۹۳۵۱۱۴۶۱۸۱',
    categories: ['همه محصولات', 'سرویس و نیم‌ست نقره ۹۲۵', 'کالکشن برند (ونکلیف و تیفانی)', 'ساعت و دستبند ست', 'انگشتر نقره جواهری'],
    products: [
      {
        id: 'fz-1',
        title: 'سرویس نقره ۹۲۵ ایتالیایی طرح جواهر برلیان با آبکاری طلا سفید',
        sku: 'FSH-101',
        category: 'سرویس و نیم‌ست نقره ۹۲۵',
        priceToman: 3450000,
        oldPriceToman: 4200000,
        imageUrl: '/images/ig-demos/ig-demo-06.jpg',
        fallbackImageUrl: '/images/ig-demos/ig-demo-06.jpg',
        badge: 'نقره ۹۲۵ با فاکتور',
        rating: '۵.۰',
        reviewsCount: 124,
        stockCount: 4,
        optionLabel: 'نوع آبکاری',
        options: ['آبکاری طلا سفید (رادیوم)', 'آبکاری طلا زرد ۱۸ عیار'],
        specs: ['حک عیار S925 ایتالیا', 'مخراج‌کاری میکرو زیرکونیا سوئیسی', 'غیرقابل تشخیص از سرویس جواهر ۲۰۰ میلیونی'],
      },
      {
        id: 'fz-2',
        title: 'دستبند و گردنبند ست ونکلیف ۵ گل نقره ۹۲۵ صدف و اونیکس',
        sku: 'FSH-102',
        category: 'کالکشن برند (ونکلیف و تیفانی)',
        priceToman: 1890000,
        oldPriceToman: 2350000,
        imageUrl: '/images/ig-demos/ig-demo-07.jpg',
        fallbackImageUrl: '/images/ig-demos/ig-demo-07.jpg',
        badge: 'کالکشن Van Cleef',
        rating: '۴.۹',
        reviewsCount: 168,
        stockCount: 9,
        optionLabel: 'رنگ سنگ ونکلیف',
        options: ['مشکی اونیکس', 'سفید صدفی', 'سبز مالاکیت'],
        specs: ['نقره عیار ۹۲۵ با آبکاری طلا', 'قفل لوگو حک‌شده Van Cleef', 'جعبه مخمل کادویی'],
      },
      {
        id: 'fz-3',
        title: 'انگشتر نقره ۹۲۵ جواهری یاقوت و باگت اتریشی',
        sku: 'FSH-103',
        category: 'انگشتر نقره جواهری',
        priceToman: 980000,
        oldPriceToman: 1250000,
        imageUrl: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-07.jpg',
        badge: 'پرفروش‌ترین انگشتر',
        rating: '۴.۹',
        reviewsCount: 141,
        stockCount: 12,
        optionLabel: 'سایز انگشتر',
        options: ['سایز ۵۲', 'سایز ۵۴', 'سایز ۵۶', 'سایز ۵۸'],
        specs: ['نقره ۹۲۵ تایلندی اصل', 'تضمین عدم تغییر رنگ', 'ارسال رایگان با پست پیشتاز'],
      },
      {
        id: 'fz-4',
        title: 'نیم‌ست تیفانی هاردویر (Tiffany HardWear) استیل تیتانیوم',
        sku: 'FSH-104',
        category: 'کالکشن برند (ونکلیف و تیفانی)',
        priceToman: 890000,
        oldPriceToman: 1150000,
        imageUrl: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-06.jpg',
        badge: 'کپی ۱:۱ اورجینال',
        rating: '۴.۸',
        reviewsCount: 96,
        stockCount: 7,
        optionLabel: 'رنگ نیم‌ست',
        options: ['طلایی ۱۸ عیار', 'نقره‌ای پلاتینیوم'],
        specs: ['تیتانیوم سنگین وزن مشابه طلا', 'پک و بگ اختصاصی تیفانی', 'ضدآب و ضدحساسیت'],
      },
      {
        id: 'fz-5',
        title: 'گوشواره نقره ۹۲۵ میخی و آویزی بولگاری نگین‌دار',
        sku: 'FSH-105',
        category: 'سرویس و نیم‌ست نقره ۹۲۵',
        priceToman: 760000,
        oldPriceToman: 950000,
        imageUrl: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-07.jpg',
        badge: 'ضدحساسیت',
        rating: '۴.۹',
        reviewsCount: 113,
        stockCount: 10,
        optionLabel: 'رنگ آبکاری',
        options: ['رزگلد بولگاری', 'سفید رادیوم'],
        specs: ['نقره ۹۲۵ خالص', 'قفل محکم بدون افتادن', 'مناسب استفاده روزمره و مجلسی'],
      },
      {
        id: 'fz-6',
        title: 'ست ساعت زنانه و دستبند حصیری نگین‌دار رنگ‌ثابت',
        sku: 'FSH-106',
        category: 'ساعت و دستبند ست',
        priceToman: 1280000,
        oldPriceToman: 1650000,
        imageUrl: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=80',
        fallbackImageUrl: '/images/ig-demos/ig-demo-07.jpg',
        badge: '۴ قسطه اسنپ‌پی',
        rating: '۴.۹',
        reviewsCount: 84,
        stockCount: 6,
        optionLabel: 'رنگ صفحه ساعت',
        options: ['طلایی صفحه صدفی', 'نقره‌ای صفحه مشکی', 'رزگلد صفحه سفید'],
        specs: ['موتور کوارتز ژاپن با ۱ سال گارانتی', 'بند استیل رنگ‌ثابت', 'همراه با دستبند ست و جعبه کادویی'],
      },
    ],
    dmText: `سلام و عرض ادب خدمت مدیریت محترم گالری فشن زیورآلات و نقره مارک (@fashion_zivaralat) 🌹
وب‌سایت فروشگاهی رسمی و اختصاصی «گالری فشن زیورآلات» رو با لوگوی پیج شما، شماره تماس و واتساپ مستقیم (۰۹۳۵۱۱۴۶۱۸۱)، دسته‌بندی سرویس نقره ۹۲۵ و کالکشن‌های برند و درگاه خرید ۴ قسطه اسنپ‌پی آماده کردیم:

لینک پیش‌نمایش زنده سایت اختصاصی شما:
https://pashalan.ir/demo/fashion-zivaralat

در صورت تمایل در ۴۸ ساعت روی دامنه رسمی fashionzivaralat.ir با اینماد و درگاه پرداخت فعال می‌شود.`,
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

  // Live Gold Price Ticker & Custom Name-Pendant Builder State (for @seraj_zar, @bermehgallery, @talashams1)
  const [goldGramPriceToman, setGoldGramPriceToman] = useState<number>(4680000);
  const [customPendantName, setCustomPendantName] = useState<string>('سارا');
  const [customPendantFont, setCustomPendantFont] = useState<string>('خوشنویسی نستعلیق');
  const [customPendantWeight, setCustomPendantWeight] = useState<number>(2.5);
  const [customPendantChain, setCustomPendantChain] = useState<'gold-chain' | 'leather-strap' | 'pendant-only'>('gold-chain');

  useEffect(() => {
    setCurrentSlug(demoSlug || 'hub');
  }, [demoSlug]);

  const activeTarget = useMemo(
    () =>
      REAL_10_INSTAGRAM_SHOPS.find(
        (t) =>
          t.slug === currentSlug ||
          t.instagramHandle.replace('@', '').replace(/\./g, '-') === currentSlug
      ) || null,
    [currentSlug]
  );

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
      document.title = `فروشگاه رسمی ${activeTarget.brandName} | خرید آنلاین با ضمانت اصالت (${activeTarget.suggestedDomain})`;
    } else {
      document.title = 'لیست ۱۰ وب‌سایت واقعی ساخته‌شده برای پیج‌های اینستاگرام (No-Index) — پاشالان';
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
                <span>۱۰ پیج واقعی اینستاگرام ایران بدون سایت + سایت فروشگاهی واقعی اختصاصی (No-Index)</span>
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
              ۱۰ پیج واقعی و پرفروش اینستاگرام ایران (با لوگو، شماره موبایل واقعی و سایت کامل اختصاصی)
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-4xl">
              هر ۱۰ پیج زیر، پیج‌های واقعی و فعال اینستاگرام در ایران هستند که سفارش‌های خود را در دایرکت و واتساپ می‌گیرند و سایت فعال ندارند. برای هر پیج یک{' '}
              <strong className="text-emerald-300">وب‌سایت فروشگاهی ۱۰۰٪ واقعی و تمام‌صفحه</strong> با لوگوی اصلی همان پیج، شماره تماس و آدرس واقعی همان فروشگاه، عکس‌های واقعی محصولات، انتخاب سایز/وزن و سبد خرید ساخته شده است. تمام لینک‌ها دارای تگ{' '}
              <code className="px-1.5 py-0.5 rounded bg-slate-800 text-amber-300 font-mono text-xs">
                noindex, nofollow
              </code>{' '}
              هستند.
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
                            <span className="text-[11px] text-slate-400 font-bold">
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
                        <span className="text-slate-400 font-bold">دامنه پیشنهادی:</span>
                        <span className="font-mono font-black text-amber-300" dir="ltr">
                          {target.suggestedDomain}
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
    'shikopickmantoo',
    'tezz-shoes',
    'bermehgallery',
    'seraj-zar',
    'talashams1',
    'kifokafshtork1',
    'majlesi-arzan',
    'mantomodel',
    'zarvan-gallery021',
    'fashion-zivaralat',
  ];

  if (LIVE_CLONE_SLUGS.includes(activeTarget.slug)) {
    return (
      <div className="w-full h-screen overflow-hidden bg-white">
        <iframe
          key={activeTarget.slug}
          src={`/live-clones/${activeTarget.slug}.html`}
          title={`وب‌سایت رسمی ${activeTarget.brandName}`}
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
