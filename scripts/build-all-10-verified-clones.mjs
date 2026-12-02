import fs from 'fs';
import path from 'path';

/**
 * All 10 Instagram pages below have been verified LIVE on Instagram (47K to 291K Followers)
 * and verified to have NO existing website.
 */
const VERIFIED_10_SHOPS = [
  {
    slug: 'pooshake-irani1398',
    sourceUrl: 'https://benicocollection.com/',
    sourceOrigin: 'https://benicocollection.com',
    brandName: 'پوشاک ایرانی',
    heroSubtitle: 'کالکشن جدید مانتو، کت، شومیز و پوشاک زنانه با ارسال فوری به سراسر کشور',
    instagramHandle: '@pooshake_irani1398',
    instagramUrl: 'https://www.instagram.com/pooshake_irani1398/',
    followersCount: '۲۹۱ هزار دنبال‌کننده (291K)',
    phoneDisplay: '۰۹۱۰-۹۷۰۴۵۷۷',
    phoneRaw: '09109704577',
    telHref: 'tel:+989109704577',
    whatsappUrl: 'https://wa.me/989109704577',
    accentColor: '#111827',
    accentLight: '#F3F4F6',
    logoFile: 'public/images/real-ig/pooshake-irani1398.webp',
    logoMime: 'image/webp',
    optionLabel: 'انتخاب سایز:',
    options: ['سایز ۱ (۳۶-۳۸)', 'سایز ۲ (۴۰-۴۲)', 'سایز ۳ (۴۴-۴۶)', 'فری‌سایز'],
    logoPatterns: [
      /https?:\/\/benicocollection\.com\/wp-content\/uploads\/2022\/10\/LOGO2-1-e1666645189788[^\s"'<>]*/gi,
    ],
    heroBannerPatterns: [
      /https?:\/\/benicocollection\.com\/wp-content\/uploads\/2026\/11\/IMG_0664[^\s"'<>]*/gi,
      /https?:\/\/benicocollection\.com\/wp-content\/uploads\/2026\/05\/5bd2f431-bf8e-4afd-ad68-81b83a1ebe9b\.png/gi,
    ],
    textReplacements: [
      [/منوی نادرستی انتخاب شده است/g, 'فروشگاه اینترنتی پوشاک ایرانی'],
      [/\(686\)\s*492-1044/g, '۰۹۱۰-۹۷۰۴۵۷۷'],
      [/مدت زمان ارسال برای تمامی سفارشات 10 روز کاری/g, 'ارسال فوری به تمام نقاط کشور | پشتیبانی: ۰۹۱۰۹۷۰۴۵۷۷'],
      [/مزون بنیکو کالکشن در سال 1397[\s\S]*?تاسیس شده است\./g, 'مجموعه پوشاک ایرانی با عرضه مستقیم جدیدترین مدل‌های مانتو، شومیز، ست و پوشاک زنانه با تضمین کیفیت دوخت و ارسال فوری به تمام نقاط کشور در خدمت شماست.'],
      [/تهران، میدان هروی، خیابان موسوی\s*،\s*مرکز خرید تجاری هدیش مال، طبقه اول، واحد 183، فروشگاه بنیکو/g, 'قم، میدان امینی بیات، ۲۰ متری مطهری، نبش کوچه ۸ — فروشگاه پوشاک ایرانی (ارسال به سراسر کشور)'],
      [/بلک فرایدی مزون بنیکو/g, 'کالکشن ویژه پوشاک ایرانی'],
      [/جشنواره بلک فرایدی مزون بنیکو/g, 'کالکشن جدید پوشاک ایرانی'],
      [/مزون بنیکو کالکشن/g, 'پوشاک ایرانی'],
      [/بنیکو کالکشن/g, 'پوشاک ایرانی'],
      [/مجموعه بنیکو/g, 'پوشاک ایرانی'],
      [/فروشگاه بنیکو/g, 'پوشاک ایرانی'],
      [/مزون بنیکو/g, 'پوشاک ایرانی'],
      [/درباره بنیکو/g, 'درباره پوشاک ایرانی'],
      [/بنیکو/g, 'پوشاک ایرانی'],
      [/0938-4934905/g, '0910-9704577'],
      [/09384934905/g, '09109704577'],
      [/0933-5507754/g, '0910-9704577'],
      [/09335507754/g, '09109704577'],
      [/021-91313857/g, '0910-9704577'],
      [/02191313857/g, '09109704577'],
      [/https?:\/\/(www\.)?instagram\.com\/benico_collection\/?/gi, 'https://www.instagram.com/pooshake_irani1398/'],
    ],
  },
  {
    slug: 'majlesi-arzan',
    sourceUrl: 'https://billionrose.ir/',
    sourceOrigin: 'https://billionrose.ir',
    brandName: 'مزون مجلسی ارزان',
    heroSubtitle: 'خرید مستقیم جدیدترین مدل‌های لباس مجلسی و ماکسی زنانه به قیمت تولیدی',
    instagramHandle: '@majlesi_arzan',
    instagramUrl: 'https://www.instagram.com/majlesi_arzan/',
    followersCount: '۲۱۵ هزار دنبال‌کننده (215K)',
    phoneDisplay: '۰۹۹۳-۳۹۲۵۱۵۴',
    phoneRaw: '09933925154',
    telHref: 'tel:+989933925154',
    whatsappUrl: 'https://wa.me/989933925154',
    accentColor: '#831843',
    accentLight: '#FDF2F8',
    logoFile: 'public/images/real-ig/majlesi-arzan.webp',
    logoMime: 'image/webp',
    optionLabel: 'انتخاب سایز لباس مجلسی:',
    options: ['سایز ۱ (۳۶-۳۸)', 'سایز ۲ (۴۰-۴۲)', 'سایز ۳ (۴۴-۴۶)', 'سایز ۴ (۴۸-۵۰)'],
    logoPatterns: [
      /https?:\/\/billionrose\.ir\/wp-content\/uploads\/2025\/11\/Signboard-Fa-copy3-copy2[^\s"'<>]*/gi,
    ],
    heroBannerPatterns: [],
    textReplacements: [
      [/مزون بیلیون رز/g, 'مزون مجلسی ارزان'],
      [/فروشگاه بیلیون رز/g, 'مزون مجلسی ارزان'],
      [/بیلیون رز/g, 'مزون مجلسی ارزان'],
      [/بیلیون‌رز/g, 'مزون مجلسی ارزان'],
      [/09136409474/g, '09933925154'],
      [/09136409074/g, '09933925154'],
      [/https?:\/\/(www\.)?instagram\.com\/billionrose\.mezon\/?/gi, 'https://www.instagram.com/majlesi_arzan/'],
    ],
  },
  {
    slug: 'boutique-mann',
    sourceUrl: 'https://mezonsadati.com/',
    sourceOrigin: 'https://mezonsadati.com',
    brandName: 'بوتیک من',
    heroSubtitle: 'جدیدترین کالکشن مانتو، کت و شلوار، شومیز و پوشاک زنانه با بالاترین کیفیت',
    instagramHandle: '@boutique_mann',
    instagramUrl: 'https://www.instagram.com/boutique_mann/',
    followersCount: '۱۶۷ هزار دنبال‌کننده (167K)',
    phoneDisplay: '۰۹۰۵-۶۲۳۴۰۲۸',
    phoneRaw: '09056234028',
    telHref: 'tel:+989056234028',
    whatsappUrl: 'https://wa.me/989056234028',
    accentColor: '#1E293B',
    accentLight: '#F8FAFC',
    logoFile: 'public/images/real-ig/boutique-mann.webp',
    logoMime: 'image/webp',
    optionLabel: 'انتخاب سایز:',
    options: ['سایز ۱ (۳۶-۳۸)', 'سایز ۲ (۴۰-۴۲)', 'سایز ۳ (۴۴-۴۶)', 'فری‌سایز'],
    logoPatterns: [
      /https?:\/\/mezonsadati\.com\/wp-content\/uploads\/2026\/07\/logocopy[^\s"'<>]*/gi,
    ],
    heroBannerPatterns: [],
    textReplacements: [
      [/مزون ساداتی/g, 'بوتیک من'],
      [/فروشگاه ساداتی/g, 'بوتیک من'],
      [/گالری ساداتی/g, 'بوتیک من'],
      [/ساداتی/g, 'بوتیک من'],
    ],
  },
  {
    slug: 'kifokafshtork1',
    sourceUrl: 'https://hana-gallery.ir/',
    sourceOrigin: 'https://hana-gallery.ir',
    brandName: 'کیف و کفش ترک',
    heroSubtitle: 'فروش آنلاین جدیدترین مدل‌های کیف زنانه، کفش مجلسی، بوت و صندل ترک',
    instagramHandle: '@kifokafshtork1',
    instagramUrl: 'https://www.instagram.com/kifokafshtork1/',
    followersCount: '۱۵۵ هزار دنبال‌کننده (155K)',
    phoneDisplay: '۰۹۱۹-۷۲۵۴۰۷۸',
    phoneRaw: '09197254078',
    telHref: 'tel:+989197254078',
    whatsappUrl: 'https://www.instagram.com/kifokafshtork1/',
    accentColor: '#78350F',
    accentLight: '#FEF3C7',
    logoFile: 'public/images/real-ig/kifokafshtork1.webp',
    logoMime: 'image/webp',
    optionLabel: 'انتخاب سایز / رنگ:',
    options: ['سایز ۳۷', 'سایز ۳۸', 'سایز ۳۹', 'سایز ۴۰', 'مشکی / کرم'],
    logoPatterns: [
      /https?:\/\/hana-gallery\.ir\/wp-content\/uploads\/elementor\/thumbs\/logo-200-px-wbg[^\s"'<>]*/gi,
      /https?:\/\/hana-gallery\.ir\/wp-content\/uploads\/2020\/07\/logo-200-px-wbg[^\s"'<>]*/gi,
      /https?:\/\/hana-gallery\.ir\/wp-content\/uploads\/2020\/07\/elementor\/thumbs\/logo-200-px-wbg[^\s"'<>]*/gi,
    ],
    heroBannerPatterns: [],
    textReplacements: [
      [/فروشگاه هانا گالری/g, 'فروشگاه کیف و کفش ترک'],
      [/هانا گالری/g, 'کیف و کفش ترک'],
      [/گالری هانا/g, 'کیف و کفش ترک'],
      [/هاناگالری/g, 'کیف و کفش ترک'],
      [/02133708801/g, '09197254078'],
      [/021-33708801/g, '0919-7254078'],
      [/09960111342/g, '09197254078'],
      [/https?:\/\/(www\.)?instagram\.com\/hana___gallery\/?/gi, 'https://www.instagram.com/kifokafshtork1/'],
    ],
  },
  {
    slug: 'hooragold',
    sourceUrl: 'https://mavigoldgallery.com/',
    sourceOrigin: 'https://mavigoldgallery.com',
    brandName: 'گالری طلا هوراگلد',
    heroSubtitle: 'فروش آنلاین انواع مصنوعات طلا ۱۸ عیار با فاکتور رسمی و ارسال بیمه‌شده',
    instagramHandle: '@hooragold',
    instagramUrl: 'https://www.instagram.com/hooragold/',
    followersCount: '۱۲۹ هزار دنبال‌کننده (129K)',
    phoneDisplay: '۰۲۱-۳۳۳۶۵۷۸۴',
    phoneRaw: '02133365784',
    telHref: 'tel:+982133365784',
    whatsappUrl: 'https://www.instagram.com/hooragold/',
    accentColor: '#B45309',
    accentLight: '#FFFBEB',
    logoFile: 'public/images/real-ig/hooragold.webp',
    logoMime: 'image/webp',
    optionLabel: 'انتخاب مشخصات سفارش طلا ۱۸ عیار:',
    options: ['طلای ۱۸ عیار (با فاکتور رسمی گالری)', 'سایز استاندارد + جعبه کادویی'],
    logoPatterns: [
      /https?:\/\/mavigoldgallery\.com\/wp-content\/uploads\/2025\/08\/mavi_logo_40x40[^\s"'<>]*/gi,
      /https?:\/\/mavigoldgallery\.com\/wp-content\/uploads\/2026\/08\/logo-mavi[^\s"'<>]*/gi,
    ],
    heroBannerPatterns: [],
    textReplacements: [
      [/گالری طلای ماوی/g, 'گالری طلا هوراگلد'],
      [/گالری طلا ماوی/g, 'گالری طلا هوراگلد'],
      [/طلای ماوی/g, 'طلا هوراگلد'],
      [/ماوی گالری/g, 'گالری طلا هوراگلد'],
      [/ماوی گلد/g, 'هوراگلد'],
      [/گالری ماوی/g, 'گالری هوراگلد'],
      [/ماوی/g, 'هوراگلد'],
      [/02122032003/g, '02133365784'],
      [/021-22032003/g, '021-33365784'],
      [/09368888315/g, '02133365784'],
      [/09368888715/g, '02133365784'],
      [/02122651037/g, '02133365784'],
      [/02122651206/g, '02133365784'],
      [/https?:\/\/(www\.)?instagram\.com\/mavigoldgallery\/?/gi, 'https://www.instagram.com/hooragold/'],
    ],
  },
  {
    slug: 'brand-sport',
    sourceUrl: 'https://shikoset.com/',
    sourceOrigin: 'https://shikoset.com',
    brandName: 'کتونی برند اسپرت',
    heroSubtitle: 'کامل‌ترین ویترین کتونی و کفش اسپرت با ضمانت تعویض و ارسال فوری به سراسر ایران',
    instagramHandle: '@brand_sport',
    instagramUrl: 'https://www.instagram.com/brand_sport/',
    followersCount: '۱۲۰ هزار دنبال‌کننده (120K)',
    phoneDisplay: '۰۹۱۹-۵۴۱۲۱۹۱',
    phoneRaw: '09195412191',
    telHref: 'tel:+989195412191',
    whatsappUrl: 'https://wa.me/989195412191',
    accentColor: '#1D4ED8',
    accentLight: '#EFF6FF',
    logoFile: 'public/images/real-ig/brand-sport.webp',
    logoMime: 'image/webp',
    optionLabel: 'انتخاب سایز کفش:',
    options: ['سایز ۳۸', 'سایز ۳۹', 'سایز ۴۰', 'سایز ۴۱', 'سایز ۴۲', 'سایز ۴۳'],
    logoPatterns: [
      /https?:\/\/cdnfa\.com\/shikoset\/801e\/uploads\/shiko-aoatar\.png/gi,
    ],
    heroBannerPatterns: [
      /https?:\/\/cdnfa\.ir\/shikoset\/801e\/uploads\/blackfriday-shopfa-design\/shikkoblackfriday\.webp/gi,
    ],
    textReplacements: [
      [/فروشگاه کیف و کفش شیکو 3\s*\|\s*Shikoset/gi, 'فروشگاه کتونی برند اسپرت'],
      [/فروشگاه کیف و کفش شیکو 3/g, 'فروشگاه کتونی برند اسپرت'],
      [/بلک فرایدی شیکو شروع شد!/g, 'کالکشن جدید کتونی برند اسپرت'],
      [/شیکو 3/g, 'برند اسپرت'],
      [/شیکوست/g, 'برند اسپرت'],
      [/شیکو/g, 'برند اسپرت'],
      [/09397662539/g, '09195412191'],
      [/09397662558/g, '09175287358'],
    ],
  },
  {
    slug: 'pooshesh-jonoobi',
    sourceUrl: 'https://selinshops.ir/',
    sourceOrigin: 'https://selinshops.ir',
    brandName: 'مزون پوشش جنوبی',
    heroSubtitle: 'طراحی و فروش جدیدترین مدل‌های لباس زنانه، مانتو و پیراهن مجلسی با ارسال سراسری',
    instagramHandle: '@pooshesh__jonoobi',
    instagramUrl: 'https://www.instagram.com/pooshesh__jonoobi/',
    followersCount: '۹۴ هزار دنبال‌کننده (94K)',
    phoneDisplay: '۰۹۳۰-۱۳۰۴۲۵۵',
    phoneRaw: '09301304255',
    telHref: 'tel:+989301304255',
    whatsappUrl: 'https://wa.me/989301304255',
    accentColor: '#BE185D',
    accentLight: '#FDF2F8',
    logoFile: 'public/images/real-ig/pooshesh-jonoobi.webp',
    logoMime: 'image/webp',
    optionLabel: 'انتخاب سایز:',
    options: ['سایز ۱ (۳۶-۳۸)', 'سایز ۲ (۴۰-۴۲)', 'سایز ۳ (۴۴-۴۶)', 'فری‌سایز'],
    logoPatterns: [
      /https?:\/\/selinshops\.ir\/wp-content\/uploads\/2025\/11\/InShot_[^\s"'<>]*/gi,
    ],
    heroBannerPatterns: [],
    textReplacements: [
      [/سلین شاپس/g, 'مزون پوشش جنوبی'],
      [/سلین شاپ/g, 'مزون پوشش جنوبی'],
      [/فروشگاه سلین/g, 'مزون پوشش جنوبی'],
      [/مزون سلین/g, 'مزون پوشش جنوبی'],
      [/سلین/g, 'پوشش جنوبی'],
      [/02166490238/g, '09301304255'],
      [/021-66490238/g, '0930-1304255'],
      [/09124293792/g, '09025743048'],
      [/https?:\/\/(www\.)?instagram\.com\/selinshopss[^\s"'<>]*/gi, 'https://www.instagram.com/pooshesh__jonoobi/'],
    ],
  },
  {
    slug: 'maryammakeup',
    sourceUrl: 'https://jorvajoor.com/',
    sourceOrigin: 'https://jorvajoor.com',
    brandName: 'گالری مریم',
    heroSubtitle: 'فروش آنلاین انواع زیورآلات، بدلیجات، اکسسوری و محصولات مراقبتی به صورت تک و عمده',
    instagramHandle: '@maryammakeup__',
    instagramUrl: 'https://www.instagram.com/maryammakeup__/',
    followersCount: '۸۶ هزار دنبال‌کننده (86K)',
    phoneDisplay: '۰۹۳۸-۱۳۵۲۰۶۰',
    phoneRaw: '09381352060',
    telHref: 'tel:+989381352060',
    whatsappUrl: 'https://wa.me/989381352060',
    accentColor: '#9D174D',
    accentLight: '#FDF2F8',
    logoFile: 'public/images/real-ig/maryammakeup.webp',
    logoMime: 'image/webp',
    optionLabel: 'انتخاب مدل / رنگ:',
    options: ['مدل اصلی (تک)', 'بسته‌بندی کادویی ویژه'],
    logoPatterns: [
      /https?:\/\/jorvajoor\.com\/wp-content\/uploads\/2026\/06\/png-1-1[^\s"'<>]*/gi,
      /https?:\/\/jorvajoor\.com\/wp-content\/uploads\/elementor\/thumbs\/56995-[^\s"'<>]*/gi,
    ],
    heroBannerPatterns: [
      /https?:\/\/jorvajoor\.com\/wp-content\/uploads\/2026\/12\/jorvajoor-sage-jewelry-hero-desktop-1440x300-1[^\s"'<>]*/gi,
      /https?:\/\/jorvajoor\.com\/wp-content\/uploads\/2026\/10\/jorvajoor-1440x300-1[^\s"'<>]*/gi,
    ],
    textReplacements: [
      [/فروشگاه اینترنتی جورواجور/g, 'گالری مریم'],
      [/فروشگاه جورواجور/g, 'گالری مریم'],
      [/گالری جورواجور/g, 'گالری مریم'],
      [/جورواجور/g, 'گالری مریم'],
      [/09121506069/g, '09381352060'],
      [/0912-1506069/g, '0938-1352060'],
      [/https?:\/\/(www\.)?instagram\.com\/jorvajoor_com[^\s"'<>]*/gi, 'https://www.instagram.com/maryammakeup__/'],
    ],
  },
  {
    slug: 'fatima-zivaralat',
    sourceUrl: 'https://negar-gallery.com/',
    sourceOrigin: 'https://negar-gallery.com',
    brandName: 'زیورآلات فاطیما',
    heroSubtitle: 'عرضه زیباترین و جدیدترین بدلیجات و زیورآلات ژوپینگ رنگ‌ثابت با ارسال سراسری',
    instagramHandle: '@fatima.zivaralat',
    instagramUrl: 'https://www.instagram.com/fatima.zivaralat/',
    followersCount: '۵۳ هزار دنبال‌کننده (53K)',
    phoneDisplay: '۰۹۳۳-۲۵۸۵۷۲۹',
    phoneRaw: '09332585729',
    telHref: 'tel:+989332585729',
    whatsappUrl: 'https://wa.me/989332585729',
    accentColor: '#9F1239',
    accentLight: '#FFF1F2',
    logoFile: 'public/images/real-ig/fatima-zivaralat.webp',
    logoMime: 'image/webp',
    optionLabel: 'انتخاب رنگ آبکاری:',
    options: ['آبکاری طلایی (کپی طلا)', 'رزگلد', 'سفید رادیوم'],
    logoPatterns: [
      /https?:\/\/negar-gallery\.com\/wp-content\/uploads\/2023\/12\/logo-divider-negar[^\s"'<>]*/gi,
      /https?:\/\/negar-gallery\.com\/wp-content\/uploads\/2023\/12\/mobile-logo-1[^\s"'<>]*/gi,
      /https?:\/\/negar-gallery\.com\/wp-content\/uploads\/2023\/12\/hz-negar-gl-logo[^\s"'<>]*/gi,
    ],
    heroBannerPatterns: [],
    textReplacements: [
      [/نگار گالری در اصفهان/g, 'گالری زیورآلات فاطیما'],
      [/در اصفهان/g, 'با ارسال به سراسر کشور'],
      [/نگار گالری/g, 'زیورآلات فاطیما'],
      [/گالری نگار/g, 'زیورآلات فاطیما'],
      [/نگارگالری/g, 'زیورآلات فاطیما'],
      [/09138021014/g, '09332585729'],
      [/0913-8021014/g, '0933-2585729'],
      [/https?:\/\/(www\.)?instagram\.com\/negar\.gallery\.esff\/?/gi, 'https://www.instagram.com/fatima.zivaralat/'],
    ],
  },
  {
    slug: 'piano-off2017',
    sourceUrl: 'https://benicocollection.com/',
    sourceOrigin: 'https://benicocollection.com',
    brandName: 'بوتیک پیانو',
    heroSubtitle: 'فروش حضوری و آنلاین جدیدترین مدل‌های شومیز، مانتو، شلوار و ست زنانه',
    instagramHandle: '@piano_off2017',
    instagramUrl: 'https://www.instagram.com/piano_off2017/',
    followersCount: '۴۷ هزار دنبال‌کننده (47K)',
    phoneDisplay: '۰۲۱-۵۵۹۰۰۱۳۲',
    phoneRaw: '02155900132',
    telHref: 'tel:+982155900132',
    whatsappUrl: 'https://www.instagram.com/piano_off2017/',
    accentColor: '#1E1B4B',
    accentLight: '#EEF2FF',
    logoFile: 'public/images/real-ig/piano-off2017.webp',
    logoMime: 'image/webp',
    optionLabel: 'انتخاب سایز:',
    options: ['سایز ۱ (۳۶-۳۸)', 'سایز ۲ (۴۰-۴۲)', 'سایز ۳ (۴۴-۴۶)', 'فری‌سایز'],
    logoPatterns: [
      /https?:\/\/benicocollection\.com\/wp-content\/uploads\/2022\/10\/LOGO2-1-e1666645189788[^\s"'<>]*/gi,
    ],
    heroBannerPatterns: [
      /https?:\/\/benicocollection\.com\/wp-content\/uploads\/2026\/11\/IMG_0664[^\s"'<>]*/gi,
      /https?:\/\/benicocollection\.com\/wp-content\/uploads\/2026\/05\/5bd2f431-bf8e-4afd-ad68-81b83a1ebe9b\.png/gi,
    ],
    textReplacements: [
      [/منوی نادرستی انتخاب شده است/g, 'فروشگاه حضوری و آنلاین بوتیک پیانو'],
      [/\(686\)\s*492-1044/g, '۰۲۱-۵۵۹۰۰۱۳۲'],
      [/مدت زمان ارسال برای تمامی سفارشات 10 روز کاری/g, 'ارسال فوری به سراسر کشور | تلفن بوتیک: ۰۲۱-۵۵۹۰۰۱۳۲'],
      [/مزون بنیکو کالکشن در سال 1397[\s\S]*?تاسیس شده است\./g, 'بوتیک پیانو ارائه‌دهنده انواع شومیز، مانتو، شلوار و ست زنانه به صورت حضوری (شهرری، میدان ساعی، بلوار آوینی، خیابان فدایی، پلاک ۸۹) و آنلاین با ارسال به سراسر کشور است.'],
      [/تهران، میدان هروی، خیابان موسوی\s*،\s*مرکز خرید تجاری هدیش مال، طبقه اول، واحد 183، فروشگاه بنیکو/g, 'تهران، شهرری، میدان ساعی، بلوار آوینی، خیابان فدایی، پلاک ۸۹ — بوتیک پیانو (ساعت کاری ۱۵ الی ۲۱)'],
      [/بلک فرایدی مزون بنیکو/g, 'کالکشن ویژه بوتیک پیانو'],
      [/جشنواره بلک فرایدی مزون بنیکو/g, 'کالکشن جدید بوتیک پیانو'],
      [/مزون بنیکو کالکشن/g, 'بوتیک پیانو'],
      [/بنیکو کالکشن/g, 'بوتیک پیانو'],
      [/مجموعه بنیکو/g, 'بوتیک پیانو'],
      [/فروشگاه بنیکو/g, 'بوتیک پیانو'],
      [/مزون بنیکو/g, 'بوتیک پیانو'],
      [/درباره بنیکو/g, 'درباره بوتیک پیانو'],
      [/بنیکو/g, 'بوتیک پیانو'],
      [/0938-4934905/g, '021-55900132'],
      [/09384934905/g, '02155900132'],
      [/0933-5507754/g, '021-55900132'],
      [/09335507754/g, '02155900132'],
      [/021-91313857/g, '021-55900132'],
      [/02191313857/g, '02155900132'],
      [/https?:\/\/(www\.)?instagram\.com\/benico_collection\/?/gi, 'https://www.instagram.com/piano_off2017/'],
    ],
  },
];

/**
 * Clean, Minimalist Native Brand Logo SVG — ONLY the circular icon + clean Brand Name!
 * No domain names, no @handles, no ugly boxes or cluttered text!
 */
function createCleanHeaderLogoSvg(cfg, logoDataUri) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 120" width="420" height="120">
  <defs>
    <clipPath id="clip-${cfg.slug}">
      <circle cx="356" cy="60" r="46" />
    </clipPath>
  </defs>
  <circle cx="356" cy="60" r="48" fill="none" stroke="${cfg.accentColor}" stroke-width="3" />
  <image href="${logoDataUri}" x="310" y="14" width="92" height="92" preserveAspectRatio="xMidYMid slice" clip-path="url(#clip-${cfg.slug})" />
  <text x="292" y="73" text-anchor="end" direction="rtl" font-family="Tahoma, Arial, sans-serif" font-size="38" font-weight="900" fill="#111827">${cfg.brandName}</text>
</svg>`;
}

/**
 * Clean, Minimalist Hero Banner SVG (Only used when replacing an existing hero banner that had the old store's brand name burned into the image)
 */
function createCleanHeroBannerSvg(cfg, logoDataUri) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 520" width="1600" height="520">
  <defs>
    <linearGradient id="hbg-${cfg.slug}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0F172A" />
      <stop offset="55%" stop-color="${cfg.accentColor}" />
      <stop offset="100%" stop-color="#111827" />
    </linearGradient>
    <clipPath id="hclip-${cfg.slug}">
      <rect x="130" y="90" width="340" height="340" rx="56" />
    </clipPath>
  </defs>
  <rect width="1600" height="520" rx="28" fill="url(#hbg-${cfg.slug})" />
  <circle cx="1420" cy="90" r="260" fill="#FFFFFF" opacity="0.06" />
  <rect x="126" y="86" width="348" height="348" rx="60" fill="none" stroke="#FDE68A" stroke-width="5" />
  <image href="${logoDataUri}" x="130" y="90" width="340" height="340" preserveAspectRatio="xMidYMid slice" clip-path="url(#hclip-${cfg.slug})" />
  <text x="1470" y="215" text-anchor="end" direction="rtl" font-family="Tahoma, Arial, sans-serif" font-size="68" font-weight="900" fill="#FFFFFF">${cfg.brandName}</text>
  <text x="1470" y="305" text-anchor="end" direction="rtl" font-family="Tahoma, Arial, sans-serif" font-size="32" font-weight="700" fill="#FDE68A">${cfg.heroSubtitle}</text>
  <rect x="1110" y="355" width="360" height="72" rx="20" fill="#FFFFFF" />
  <text x="1290" y="402" text-anchor="middle" direction="rtl" font-family="Tahoma, Arial, sans-serif" font-size="26" font-weight="900" fill="#0F172A">مشاهده و خرید آنلاین</text>
</svg>`;
}

fs.mkdirSync(path.resolve('public/live-clones'), { recursive: true });

async function buildVerifiedClone(cfg) {
  console.log(`\n---> Building clean clone for ${cfg.slug} (${cfg.brandName}) from ${cfg.sourceUrl} ...`);
  const logoB64 = fs.readFileSync(path.resolve(cfg.logoFile)).toString('base64');
  const logoDataUri = `data:${cfg.logoMime};base64,${logoB64}`;

  const logoSvgPath = `/live-clones/${cfg.slug}-logo.svg`;
  const heroSvgPath = `/live-clones/${cfg.slug}-hero.svg`;
  fs.writeFileSync(path.resolve(`public${logoSvgPath}`), createCleanHeaderLogoSvg(cfg, logoDataUri), 'utf8');
  fs.writeFileSync(path.resolve(`public${heroSvgPath}`), createCleanHeroBannerSvg(cfg, logoDataUri), 'utf8');

  const res = await fetch(cfg.sourceUrl, {
    headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
  });
  let html = await res.text();

  // 1. Remove any injected hidden spam blocks or <base> tags
  html = html.replace(/<base\b[^>]*>/gi, '');
  html = html.replace(/<div\s+style="position:\s*absolute;left:\s*-[0-9]+px[\s\S]*?<\/div>/gi, '');
  html = html.replace(/<div\s+style="display:\s*none;?">\s*<p>[\s\S]*?<\/p>\s*<\/div>/gi, '');

  // 2. Enforce strict noindex, nofollow, noarchive
  if (/<meta\s+name=['"]robots['"][^>]*>/i.test(html)) {
    html = html.replace(
      /<meta\s+name=['"]robots['"][^>]*>/gi,
      '<meta name="robots" content="noindex, nofollow, noarchive" />\n<meta name="googlebot" content="noindex, nofollow, noarchive" />'
    );
  } else {
    html = html.replace(
      /<head\b[^>]*>/i,
      '$&\n<meta name="robots" content="noindex, nofollow, noarchive" />\n<meta name="googlebot" content="noindex, nofollow, noarchive" />'
    );
  }

  // 3. Rewrite protocol-relative and root-relative WordPress URLs to full origin URLs
  const hostNoProto = cfg.sourceOrigin.replace(/^https?:\/\//, '');
  html = html.replace(
    new RegExp(`(['"(])//${hostNoProto.replace(/\./g, '\\.')}`, 'gi'),
    `$1${cfg.sourceOrigin}`
  );
  html = html.replace(
    /\b(src|href)=(["'])\/(wp-content|wp-includes)\//gi,
    `$1=$2${cfg.sourceOrigin}/$3/`
  );

  // Remove cross-origin font preloads that cause CORS warnings
  html = html.replace(/<link[^>]+as=["']font["'][^>]*>/gi, '');

  // 4. Hoist all <link rel="stylesheet"> from <body> into <head> to eliminate top-of-page FOUC & jump
  const bodyIdx = html.search(/<body\b/i);
  if (bodyIdx !== -1) {
    const headPart = html.slice(0, bodyIdx);
    let bodyPart = html.slice(bodyIdx);
    const hoistedLinks = [];
    bodyPart = bodyPart.replace(/<link\b[^>]*rel=['"]stylesheet['"][^>]*>/gi, (m) => {
      hoistedLinks.push(m);
      return '';
    });
    if (hoistedLinks.length > 0) {
      html = headPart.replace(/<\/head>/i, `${hoistedLinks.join('\n')}\n</head>`) + bodyPart;
      console.log(`  Hoisted ${hoistedLinks.length} stylesheets from <body> to <head>`);
    }
  }

  // 5. Eager-load all lazy images (data-src, data-lazy-src, data-srcset, data-lazy-srcset)
  html = html.replace(/<img\b[^>]*>/gi, (imgTag) => {
    let updated = imgTag;
    const dsMatch =
      updated.match(/\bdata-src=["']([^"']+)["']/i) ||
      updated.match(/\bdata-lazy-src=["']([^"']+)["']/i) ||
      updated.match(/\bdata-original=["']([^"']+)["']/i);
    const dssMatch =
      updated.match(/\bdata-srcset=["']([^"']+)["']/i) ||
      updated.match(/\bdata-lazy-srcset=["']([^"']+)["']/i);

    if (dsMatch && dsMatch[1] && !dsMatch[1].startsWith('data:')) {
      if (/\bsrc=["'][^"']*["']/i.test(updated)) {
        updated = updated.replace(/\bsrc=["'][^"']*["']/i, `src="${dsMatch[1]}"`);
      } else {
        updated = updated.replace(/^<img\b/i, `<img src="${dsMatch[1]}"`);
      }
    }
    if (dssMatch && dssMatch[1]) {
      if (/\bsrcset=["'][^"']*["']/i.test(updated)) {
        updated = updated.replace(/\bsrcset=["'][^"']*["']/i, `srcset="${dssMatch[1]}"`);
      } else {
        updated = updated.replace(/^<img\b/i, `<img srcset="${dssMatch[1]}"`);
      }
    }
    updated = updated.replace(/\blazyload\b/g, 'lazyloaded');
    return updated;
  });

  // 6. Replace native header logo image URLs with our clean minimalist SVG brand logo
  for (const pat of cfg.logoPatterns || []) {
    html = html.replace(pat, logoSvgPath);
  }
  for (const pat of cfg.heroBannerPatterns || []) {
    html = html.replace(pat, heroSvgPath);
  }

  // 7. Replace <title> with ONLY the clean brand name
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${cfg.brandName}</title>`);
  html = html.replace(
    /<link\b[^>]*rel=["'](?:icon|apple-touch-icon|shortcut icon)["'][^>]*>/gi,
    ''
  );

  // 8. Disable WoodMart sticky header scroll-slide jump if WoodMart is used
  html = html.replace(
    /whb-sticky-shadow whb-scroll-slide whb-sticky-real whb-hide-on-scroll/g,
    'whb-sticky-shadow'
  );
  html = html.replace(/whb-scroll-slide/g, '');
  html = html.replace(/whb-hide-on-scroll/g, '');
  html = html.replace(/\belementor-invisible\b/g, '');

  // 9. Apply Persian brand name, phone number, and Instagram link replacements (NEVER touching Latin asset URLs!)
  for (const [pattern, replacement] of cfg.textReplacements) {
    html = html.replace(pattern, replacement);
  }
  html = html.replace(/href=["']tel:[^"']+["']/gi, `href="${cfg.telHref}"`);

  // 10. Inject Head CSS (same-origin fonts, favicon, zero-jump header stabilization, NO ugly top bar!)
  const publicLogoPath = cfg.logoFile.replace(/^public/, '');
  const headInjection = `
<link rel="icon" href="${publicLogoPath}" />
<link rel="apple-touch-icon" href="${publicLogoPath}" />
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css" />
<style id="pashalan-clean-rebrand">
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
    font-family: "IRANYekan";
    src: url("/live-clones/fonts/YekanBakhFaNum-Regular.woff") format("woff");
    font-weight: normal;
    font-style: normal;
    font-display: swap;
  }
  @font-face {
    font-family: "IRANSans";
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
  img[data-src], img[data-lazy-src], img.lazyloaded, .woocommerce-product-gallery, .elementor-invisible {
    opacity: 1 !important;
    visibility: visible !important;
  }
  .wd-preloader, .preloader, #preloader, .page-loader, .site-loader, .whb-clone {
    display: none !important;
    opacity: 0 !important;
    pointer-events: none !important;
  }
  img[src*="${cfg.slug}-logo.svg"] {
    max-height: 58px !important;
    width: auto !important;
    min-width: 145px !important;
    object-fit: contain !important;
    display: inline-block !important;
  }
  img[src*="${cfg.slug}-hero.svg"] {
    width: 100% !important;
    height: auto !important;
    border-radius: 20px !important;
    display: block !important;
  }
  /* Hide empty negative-gap sections above hero banner in WoodMart */
  .elementor-element-ed6bde4,
  .elementor-element-57b9a6b {
    display: none !important;
  }
</style>
`;
  html = html.replace(/<\/head>/i, `${headInjection}\n</head>`);

  // 11. Inject ONLY the clean Interactive Product Quick-View Modal (NO extra top bars, NO floating Pashalan pitch boxes!)
  const optionButtonsHtml = cfg.options
    .map(
      (opt, idx) =>
        `<button type="button" onclick="window.selectCloneOpt(this)" style="padding:7px 12px;border-radius:10px;border:${
          idx === 0 ? `2px solid ${cfg.accentColor}` : '1px solid #cbd5e1'
        };background:${idx === 0 ? cfg.accentColor : '#f8fafc'};color:${
          idx === 0 ? '#fff' : '#334155'
        };font-size:12px;font-weight:800;cursor:pointer;">${opt}</button>`
    )
    .join('\n            ');

  const bodyEndInjection = `
<div id="clone-quick-modal" dir="rtl" style="display:none;position:fixed;inset:0;z-index:999999;background:rgba(15,23,42,0.75);backdrop-filter:blur(4px);align-items:center;justify-content:center;padding:16px;font-family:'yekanbakh',Tahoma,sans-serif;">
  <div style="background:#fff;border-radius:24px;max-width:660px;width:100%;overflow:hidden;box-shadow:0 25px 50px -12px rgba(0,0,0,0.45);border:1px solid #e2e8f0;">
    <div style="display:flex;align-items:center;justify-content:space-between;padding:16px 20px;border-bottom:1px solid #f1f5f9;background:${cfg.accentLight};">
      <div style="display:flex;align-items:center;gap:10px;">
        <img src="${publicLogoPath}" alt="${cfg.brandName}" style="width:40px;height:40px;border-radius:10px;object-fit:cover;border:2px solid ${cfg.accentColor};" />
        <div>
          <div style="font-size:15px;font-weight:900;color:#111827;">${cfg.brandName}</div>
          <div style="font-size:11px;font-weight:700;color:#475569;">خرید آنلاین و ارسال سریع به سراسر کشور</div>
        </div>
      </div>
      <button type="button" onclick="document.getElementById('clone-quick-modal').style.display='none'" style="width:34px;height:34px;border-radius:10px;border:none;background:#fff;color:#334155;font-size:18px;font-weight:900;cursor:pointer;">✕</button>
    </div>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:20px;padding:20px;align-items:center;">
      <div style="text-align:center;">
        <img id="clone-modal-img" src="${publicLogoPath}" alt="" style="width:100%;max-height:320px;object-fit:cover;border-radius:18px;border:1px solid #e2e8f0;" />
      </div>
      <div style="display:flex;flex-direction:column;gap:12px;">
        <div id="clone-modal-title" style="font-size:17px;font-weight:900;color:#0f172a;line-height:1.4;">${cfg.brandName}</div>
        <div id="clone-modal-price" style="font-size:19px;font-weight:900;color:${cfg.accentColor};">موجود در فروشگاه</div>
        <div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:12px;padding:10px 12px;font-size:12px;font-weight:800;color:#1e3a8a;">
          💳 امکان پرداخت نقدی یا ۴ قسطه بدون سود با اسنپ‌پی
        </div>
        <div>
          <div style="font-size:12px;font-weight:800;color:#334155;margin-bottom:6px;">${cfg.optionLabel}</div>
          <div id="clone-opt-chips" style="display:flex;flex-wrap:wrap;gap:6px;">
            ${optionButtonsHtml}
          </div>
        </div>
        <div id="clone-order-feedback" style="display:none;background:#ecfdf5;border:1px solid #6ee7b7;color:#065f46;padding:10px;border-radius:12px;font-size:12px;font-weight:800;text-align:center;">
          ✓ محصول انتخابی شما به سبد خرید اضافه شد!
        </div>
        <div style="display:grid;grid-template-columns:1fr;gap:8px;margin-top:4px;">
          <button type="button" onclick="document.getElementById('clone-order-feedback').style.display='block'" style="padding:12px;border-radius:14px;border:none;background:${cfg.accentColor};color:#fff;font-size:14px;font-weight:900;cursor:pointer;">
            🛒 افزودن به سبد خرید و پرداخت آنلاین
          </button>
          <a id="clone-wa-link" href="${cfg.whatsappUrl}" target="_blank" rel="noopener noreferrer" style="padding:11px;border-radius:14px;background:#059669;color:#fff;font-size:13px;font-weight:900;text-align:center;text-decoration:none;display:block;">
            💬 ثبت سفارش و پشتیبانی (${cfg.phoneDisplay})
          </a>
        </div>
      </div>
    </div>
  </div>
</div>

<script>
  window.selectCloneOpt = function(btn) {
    var parent = document.getElementById('clone-opt-chips');
    if (!parent) return;
    parent.querySelectorAll('button').forEach(function(b) {
      b.style.background = '#f8fafc';
      b.style.color = '#334155';
      b.style.border = '1px solid #cbd5e1';
    });
    btn.style.background = '${cfg.accentColor}';
    btn.style.color = '#fff';
    btn.style.border = '2px solid ${cfg.accentColor}';
  };

  function fixAllLazyImgs() {
    document.querySelectorAll('img').forEach(function(img) {
      var ds = img.getAttribute('data-src') || img.getAttribute('data-lazy-src') || img.getAttribute('data-original');
      if (ds && !ds.startsWith('data:') && (!img.src || img.src.indexOf('data:') === 0 || img.src.indexOf('lazy.svg') !== -1)) {
        img.src = ds;
      }
      var dss = img.getAttribute('data-srcset') || img.getAttribute('data-lazy-srcset');
      if (dss && !img.srcset) {
        img.srcset = dss;
      }
    });
  }
  fixAllLazyImgs();
  window.addEventListener('DOMContentLoaded', fixAllLazyImgs);
  setTimeout(fixAllLazyImgs, 600);

  document.addEventListener('click', function(e) {
    var a = e.target.closest('a, button.single_add_to_cart_button, .add_to_cart_button');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (href.indexOf('instagram.com') !== -1 || href.indexOf('wa.me') !== -1 || href.indexOf('tel:') === 0) {
      return;
    }
    e.preventDefault();
    e.stopPropagation();

    var card = a.closest('.wd-product, .product-grid-item, .product, .type-product, .c-product-box, .item, .product-box, .elementor-widget-wrap');
    var imgEl = (card && card.querySelector('img')) || a.querySelector('img');
    var titleEl = (card && card.querySelector('.wd-entities-title, .woocommerce-loop-product__title, h3, h2, .product-title, .title')) || a;
    var priceEl = card && card.querySelector('.price, .woocommerce-Price-amount, .amount');

    var imgSrc = (imgEl && (imgEl.getAttribute('data-src') || imgEl.getAttribute('data-lazy-src') || imgEl.currentSrc || imgEl.src)) || '${publicLogoPath}';
    if (imgSrc.indexOf('data:') === 0) imgSrc = '${publicLogoPath}';
    var titleTxt = (titleEl && titleEl.innerText && titleEl.innerText.trim()) || (imgEl && imgEl.getAttribute('alt')) || '${cfg.brandName}';
    var priceTxt = (priceEl && priceEl.innerText && priceEl.innerText.replace(/\\s+/g, ' ').trim()) || 'موجود در فروشگاه';

    document.getElementById('clone-modal-img').src = imgSrc;
    document.getElementById('clone-modal-title').innerText = titleTxt;
    document.getElementById('clone-modal-price').innerText = priceTxt;
    document.getElementById('clone-order-feedback').style.display = 'none';
    document.getElementById('clone-quick-modal').style.display = 'flex';
  }, true);
</script>
`;

  html = html.replace(/<\/body>/i, `${bodyEndInjection}\n</body>`);

  const outPath = path.resolve(`public/live-clones/${cfg.slug}.html`);
  fs.writeFileSync(outPath, html, 'utf8');
  console.log(`  ✓ Saved clean clone: ${outPath} (${(html.length / 1024).toFixed(1)} KB)`);
}

async function runAll() {
  for (const cfg of VERIFIED_10_SHOPS) {
    await buildVerifiedClone(cfg);
  }
  console.log('\nALL 10 VERIFIED CLEAN LIVE CLONES BUILT SUCCESSFULLY!');
}

runAll().catch((err) => {
  console.error(err);
  process.exit(1);
});
