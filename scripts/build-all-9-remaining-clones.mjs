import fs from 'fs';
import path from 'path';

const CLONE_CONFIGS = [
  {
    slug: 'tezz-shoes',
    sourceUrl: 'https://hajamooo.ir/',
    sourceOrigin: 'https://hajamooo.ir',
    brandName: 'تولیدی کتونی دخترانه تِز',
    fullBrandTitle: 'تولیدی و فروشگاه کتونی دخترانه تِز (Tezz Shoes) | بازار بزرگ تهران',
    instagramHandle: '@tezz.shoes',
    instagramUrl: 'https://www.instagram.com/tezz.shoes/',
    phoneDisplay: '۰۹۱۲-۷۳۴۲۲۴۹',
    phoneRaw: '09127342249',
    telHref: 'tel:+989127342249',
    whatsappUrl: 'https://wa.me/989127342249',
    suggestedDomain: 'tezzshoes.ir',
    accentColor: '#2563EB',
    accentLight: '#EFF6FF',
    tagline: 'بروزترین تولیدکننده کتونی دخترونه در بازار بزرگ تهران · ۱۰ سال سابقه فروش تک و عمده',
    address: 'تهران، بازار بزرگ تهران — امکان تسویه درب منزل در تهران و ارسال فوری به سراسر کشور',
    logoFile: 'public/images/real-ig/tezz_shoes.webp',
    logoMime: 'image/webp',
    optionLabel: 'انتخاب سایز کفش (قالب استاندارد):',
    options: ['سایز ۳۷', 'سایز ۳۸', 'سایز ۳۹', 'سایز ۴۰', 'سایز ۴۱'],
    logoPatterns: [
      /https?:\/\/hajamooo\.ir\/wp-content\/uploads\/2023\/05\/hajamooooo\.png/gi,
      /https?:\/\/hajamooo\.ir\/wp-content\/uploads\/2026\/10\/hajamooooo\.png/gi,
    ],
    textReplacements: [
      [/تولید و پخش انواع کتونی ولباس و شلوار\[\s*بروز-ارزان\]/g, 'تولیدی و فروشگاه کتونی دخترانه تِز (Tezz Shoes) | بازار بزرگ تهران'],
      [/فروشگاه حاج عمو/g, 'تولیدی کتونی تِز'],
      [/حاج عمو/g, 'کتونی تِز (Tezz Shoes)'],
      [/hajamooo\.ir/gi, 'tezzshoes.ir'],
      [/hajamooo/gi, 'tezz.shoes'],
      [/028-32828378/g, '۰۹۱۲-۷۳۴۲۲۴۹'],
      [/02832828378/g, '09127342249'],
      [/0123456789/g, '09127342249'],
    ],
  },
  {
    slug: 'bermehgallery',
    sourceUrl: 'https://hoorgold.com/',
    sourceOrigin: 'https://hoorgold.com',
    brandName: 'گالری طلا و جواهرات بِرمِه',
    fullBrandTitle: 'گالری طلا و جواهرات بِرمِه (Bermeh Gallery) | طلای ۱۸ عیار شهرک غرب مجتمع لیدوما',
    instagramHandle: '@bermehgallery',
    instagramUrl: 'https://www.instagram.com/bermehgallery/',
    phoneDisplay: '۰۲۱-۸۶۰۹۱۰۱۲ | ۰۹۳۵۳۶۳۴۳۳۷',
    phoneRaw: '09353634337',
    telHref: 'tel:+989353634337',
    whatsappUrl: 'https://wa.me/989353634337',
    suggestedDomain: 'bermehgallery.com',
    accentColor: '#B45309',
    accentLight: '#FFFBEB',
    tagline: 'طراحی و ساخت طلا و جواهرات ۱۸ عیار با فاکتور رسمی · شهرک غرب، مجتمع تجاری لیدوما، طبقه ۲، واحد ۱۵',
    address: 'تهران، شهرک غرب، بلوار فرحزادی، مجتمع تجاری لیدوما، طبقه تجاری دوم، واحد ۱۵',
    logoFile: 'public/images/real-ig/bermehgallery.webp',
    logoMime: 'image/webp',
    optionLabel: 'انتخاب مشخصات سفارش طلا ۱۸ عیار:',
    options: ['طلای زرد ۱۸ عیار (با فاکتور رسمی)', 'رزگلد ۱۸ عیار', 'سایز استاندارد + بسته‌بندی کادویی برمه'],
    logoPatterns: [
      /https?:\/\/hoorgold\.com\/wp-content\/uploads\/2023\/06\/Hoor-gold-gallery[^\s"'<>]*/gi,
    ],
    textReplacements: [
      [/گالری طلای هور/g, 'گالری طلا و جواهرات بِرمِه'],
      [/طلای هور/g, 'طلا و جواهرات بِرمِه'],
      [/گالری هور/g, 'گالری بِرمِه'],
      [/هور گلد/g, 'گالری بِرمِه'],
      [/هورگلد/g, 'بِرمِه گالری'],
      [/Hoor\s*Gold\s*Gallery/gi, 'Bermeh Gold Gallery'],
      [/Hoor\s*Gold/gi, 'Bermeh Gallery'],
      [/https?:\/\/(www\.)?instagram\.com\/hoorgoldgallery\/?/gi, 'https://www.instagram.com/bermehgallery/'],
    ],
  },
  {
    slug: 'seraj-zar',
    sourceUrl: 'https://seedagold.ir/',
    sourceOrigin: 'https://seedagold.ir',
    brandName: 'گالری طلای سراج زر',
    fullBrandTitle: 'گالری طلای سراج زر (Seraj Zar) | طراحی اختصاصی پلاک اسم طلا ۱۸ عیار',
    instagramHandle: '@seraj_zar',
    instagramUrl: 'https://www.instagram.com/seraj_zar/',
    phoneDisplay: '۰۲۱-۲۲۲۳۸۲۷۶ | ۰۹۱۲۰۳۰۹۰۴۶',
    phoneRaw: '09120309046',
    telHref: 'tel:+989120309046',
    whatsappUrl: 'https://wa.me/989120309046',
    suggestedDomain: 'serajzar.com',
    accentColor: '#92400E',
    accentLight: '#FEF3C7',
    tagline: 'تلفیق هنر خوشنویسی و طلای ۱۸ عیار · انتخاب اول هنرمندان · ساخت سفارشی پلاک اسم طلا',
    address: 'تهران — کارگاه و دفتر مرکزی گالری طلای سراج زر (تلفن ثابت: ۰۲۱-۲۲۲۳۸۲۷۶ · همراه: ۰۹۱۲۰۳۰۹۰۴۶)',
    logoFile: 'public/images/real-ig/seraj_zar.webp',
    logoMime: 'image/webp',
    optionLabel: 'انتخاب وزن و نوع سفارش طلا ۱۸ عیار:',
    options: ['پلاک طلا ۲ گرم (طراحی اسم دلخواه)', 'پلاک طلا ۳ گرم + زنجیر طلا', 'پلاک طلا + دستبند چرم طبیعی'],
    logoPatterns: [
      /https?:\/\/seedagold\.ir\/wp-content\/uploads\/2026\/04\/seeda-final-logo-copy-2[^\s"'<>]*/gi,
    ],
    textReplacements: [
      [/سی دا گلد/g, 'گالری طلای سراج زر'],
      [/سی‌دا گلد/g, 'گالری طلای سراج زر'],
      [/سیدا گلد/g, 'گالری طلای سراج زر'],
      [/سیداگلد/g, 'طلای سراج زر'],
      [/سیدا گالری/g, 'گالری طلای سراج زر'],
      [/گالری سیدا/g, 'گالری طلای سراج زر'],
      [/Seeda\s*Gold/gi, 'Seraj Zar Gold'],
      [/02191690722/g, '02122238276'],
      [/021-91690722/g, '021-22238276'],
      [/09098863328/g, '09120309046'],
      [/\+982191690722/g, '+989120309046'],
    ],
  },
  {
    slug: 'talashams1',
    sourceUrl: 'https://mavigoldgallery.com/',
    sourceOrigin: 'https://mavigoldgallery.com',
    brandName: 'گالری طلا شمس',
    fullBrandTitle: 'گالری طلا شمس (Tala Shams) | فروش آنلاین طلا ۱۸ عیار با کمترین اجرت',
    instagramHandle: '@talashams1',
    instagramUrl: 'https://www.instagram.com/talashams1/',
    phoneDisplay: '۰۹۱۲-۱۱۹۲۸۴۰ | واتساپ: ۰۹۱۳۳۳۳۳۲۲۸',
    phoneRaw: '09121192840',
    telHref: 'tel:+989121192840',
    whatsappUrl: 'https://wa.me/989133333228',
    suggestedDomain: 'talashams.ir',
    accentColor: '#D97706',
    accentLight: '#FFFBEB',
    tagline: 'فروش انواع مصنوعات طلا ۱۸ عیار، النگو، سرویس و زنجیر با کمترین اجرت و ارسال بیمه‌شده',
    address: 'گالری طلا شمس — ارسال بیمه‌شده با فاکتور رسمی اتحادیه به سراسر ایران (تماس: ۰۹۱۲۱۱۹۲۸۴۰)',
    logoFile: 'public/images/real-ig/talashams1.webp',
    logoMime: 'image/webp',
    optionLabel: 'انتخاب سایز / وزن طلا ۱۸ عیار:',
    options: ['سایز ۱ استاندارد (با فاکتور رسمی)', 'سایز ۲ استاندارد', 'سایز ۳ استاندارد'],
    logoPatterns: [
      /https?:\/\/mavigoldgallery\.com\/wp-content\/uploads\/2025\/08\/mavi_logo_40x40[^\s"'<>]*/gi,
      /https?:\/\/mavigoldgallery\.com\/wp-content\/uploads\/2026\/08\/logo-mavi[^\s"'<>]*/gi,
    ],
    textReplacements: [
      [/گالری طلای ماوی/g, 'گالری طلا شمس'],
      [/گالری طلا ماوی/g, 'گالری طلا شمس'],
      [/طلای ماوی/g, 'گالری طلا شمس'],
      [/ماوی گالری/g, 'گالری طلا شمس'],
      [/ماوی گلد/g, 'طلا شمس'],
      [/گالری ماوی/g, 'گالری طلا شمس'],
      [/ماوی/g, 'طلا شمس'],
      [/Mavi\s*Gold\s*Gallery/gi, 'Tala Shams Gallery'],
      [/Mavi\s*Gold/gi, 'Tala Shams'],
      [/https?:\/\/(www\.)?instagram\.com\/mavigoldgallery\/?/gi, 'https://www.instagram.com/talashams1/'],
      [/02122032003/g, '09121192840'],
      [/021-22032003/g, '0912-1192840'],
      [/09368888315/g, '09121192840'],
      [/09368888715/g, '09133333228'],
      [/02122651037/g, '09121192840'],
      [/02122651206/g, '09133333228'],
    ],
  },
  {
    slug: 'kifokafshtork1',
    sourceUrl: 'https://hana-gallery.ir/',
    sourceOrigin: 'https://hana-gallery.ir',
    brandName: 'فروشگاه کیف و کفش ترک',
    fullBrandTitle: 'فروشگاه کیف و کفش ترک (@kifokafshtork1) | ۹ سال سابقه فروش آنلاین کیف و کفش وارداتی',
    instagramHandle: '@kifokafshtork1',
    instagramUrl: 'https://www.instagram.com/kifokafshtork1/',
    phoneDisplay: 'پشتیبانی و سفارش آنلاین @kifokafshtork1',
    phoneRaw: '09197254078',
    telHref: 'tel:+989197254078',
    whatsappUrl: 'https://www.instagram.com/kifokafshtork1/',
    suggestedDomain: 'kifokafshtork.ir',
    accentColor: '#78350F',
    accentLight: '#FEF3C7',
    tagline: '۹ سال سابقه فروش آنلاین کیف دستی، دوشی، کفش مجلسی، بوت و صندل وارداتی ترک',
    address: 'واردات مستقیم از استانبول و ارسال فوری به سراسر کشور (پیج اول: @kifokafshtork1 · پیج دوم: @torkie_online)',
    logoFile: 'public/images/real-ig/kifokafshtork1.webp',
    logoMime: 'image/webp',
    optionLabel: 'انتخاب سایز / رنگ:',
    options: ['سایز ۳۷ ترک', 'سایز ۳۸ ترک', 'سایز ۳۹ ترک', 'سایز ۴۰ ترک', 'مشکی / کرم کلاسیک'],
    logoPatterns: [
      /https?:\/\/hana-gallery\.ir\/wp-content\/uploads\/elementor\/thumbs\/logo-200-px-wbg[^\s"'<>]*/gi,
      /https?:\/\/hana-gallery\.ir\/wp-content\/uploads\/2020\/07\/logo-200-px-wbg[^\s"'<>]*/gi,
      /https?:\/\/hana-gallery\.ir\/wp-content\/uploads\/2020\/07\/elementor\/thumbs\/logo-200-px-wbg[^\s"'<>]*/gi,
    ],
    textReplacements: [
      [/فروشگاه هانا گالری/g, 'فروشگاه کیف و کفش ترک'],
      [/هانا گالری/g, 'فروشگاه کیف و کفش ترک'],
      [/گالری هانا/g, 'کیف و کفش ترک'],
      [/هاناگالری/g, 'کیف و کفش ترک'],
      [/Hana\s*Gallery/gi, 'Kif o Kafsh Tork'],
      [/https?:\/\/(www\.)?instagram\.com\/hana___gallery\/?/gi, 'https://www.instagram.com/kifokafshtork1/'],
      [/02133708801/g, '09197254078'],
      [/021-33708801/g, '0919-7254078'],
      [/09960111342/g, '09197254078'],
    ],
  },
  {
    slug: 'majlesi-arzan',
    sourceUrl: 'https://billionrose.ir/',
    sourceOrigin: 'https://billionrose.ir',
    brandName: 'مزون لباس مجلسی ارزان',
    fullBrandTitle: 'مزون لباس مجلسی ارزان (@majlesi_arzan) | خرید مستقیم از تولیدی با ارسال پیشتاز رایگان',
    instagramHandle: '@majlesi_arzan',
    instagramUrl: 'https://www.instagram.com/majlesi_arzan/',
    phoneDisplay: '۰۹۹۳-۳۹۲۵۱۵۴',
    phoneRaw: '09933925154',
    telHref: 'tel:+989933925154',
    whatsappUrl: 'https://wa.me/989933925154',
    suggestedDomain: 'majlesiarzan.ir',
    accentColor: '#9333EA',
    accentLight: '#FAF5FF',
    tagline: 'خرید لباس مجلسی زنانه و دخترانه به قیمت تولیدی با ارسال پیشتاز رایگان به سراسر کشور',
    address: 'تولیدی و پخش مستقیم مزون لباس مجلسی ارزان — ارسال رایگان با پست پیشتاز به سراسر ایران (۰۹۹۳۳۹۲۵۱۵۴)',
    logoFile: 'public/images/real-ig/majlesi_arzan.webp',
    logoMime: 'image/webp',
    optionLabel: 'انتخاب سایز لباس مجلسی:',
    options: ['سایز ۱ (۳۶-۳۸)', 'سایز ۲ (۴۰-۴۲)', 'سایز ۳ (۴۴-۴۶)', 'سایز ۴ (۴۸-۵۰)'],
    logoPatterns: [
      /https?:\/\/billionrose\.ir\/wp-content\/uploads\/2025\/11\/Signboard-Fa-copy3-copy2[^\s"'<>]*/gi,
    ],
    textReplacements: [
      [/مزون بیلیون رز/g, 'مزون لباس مجلسی ارزان'],
      [/فروشگاه بیلیون رز/g, 'مزون لباس مجلسی ارزان'],
      [/بیلیون رز/g, 'مزون لباس مجلسی ارزان'],
      [/بیلیون‌رز/g, 'مزون لباس مجلسی ارزان'],
      [/Billion\s*Rose/gi, 'Majlesi Arzan Mezon'],
      [/https?:\/\/(www\.)?instagram\.com\/billionrose\.mezon\/?/gi, 'https://www.instagram.com/majlesi_arzan/'],
      [/09136409474/g, '09933925154'],
      [/09136409074/g, '09933925154'],
    ],
  },
  {
    slug: 'mantomodel',
    sourceUrl: 'https://selinshops.ir/',
    sourceOrigin: 'https://selinshops.ir',
    brandName: 'گالری مانتو مدل',
    fullBrandTitle: 'گالری مانتو مدل (@mantomodel) | فروش آنلاین مانتو، کت و پالتو با ارسال رایگان',
    instagramHandle: '@mantomodel',
    instagramUrl: 'https://www.instagram.com/mantomodel/',
    phoneDisplay: '۰۹۰۵-۶۹۹۵۰۹۴',
    phoneRaw: '09056995094',
    telHref: 'tel:+989056995094',
    whatsappUrl: 'https://wa.me/989056995094',
    suggestedDomain: 'mantomodel.ir',
    accentColor: '#DB2777',
    accentLight: '#FDF2F8',
    tagline: 'فروش آنلاین جدیدترین مدل‌های مانتو شیک، مانتو کتی و پالتو با ارسال رایگان به سراسر کشور',
    address: 'ارسال رایگان با پست پیشتاز به سراسر ایران (پیج اول: @mantomodel · پیج دوم: @majlese · واتساپ: ۰۹۰۵۶۹۹۵۰۹۴)',
    logoFile: 'public/images/real-ig/mantomodel.webp',
    logoMime: 'image/webp',
    optionLabel: 'انتخاب سایز مانتو:',
    options: ['سایز ۱ (۳۶-۳۸)', 'سایز ۲ (۴۰-۴۲)', 'سایز ۳ (۴۴-۴۸)', 'فری‌سایز'],
    logoPatterns: [
      /https?:\/\/selinshops\.ir\/wp-content\/uploads\/2025\/11\/InShot_[^\s"'<>]*/gi,
    ],
    textReplacements: [
      [/سلین شاپس/g, 'گالری مانتو مدل'],
      [/سلین شاپ/g, 'گالری مانتو مدل'],
      [/فروشگاه سلین/g, 'گالری مانتو مدل'],
      [/مزون سلین/g, 'گالری مانتو مدل'],
      [/سلین/g, 'مانتو مدل'],
      [/Selin\s*Shops/gi, 'Manto Model'],
      [/https?:\/\/(www\.)?instagram\.com\/selinshopss[^\s"'<>]*/gi, 'https://www.instagram.com/mantomodel/'],
      [/02166490238/g, '09056995094'],
      [/021-66490238/g, '0905-6995094'],
      [/09124293792/g, '09056995094'],
    ],
  },
  {
    slug: 'zarvan-gallery021',
    sourceUrl: 'https://negar-gallery.com/',
    sourceOrigin: 'https://negar-gallery.com',
    brandName: 'گالری زیورآلات زروان ۰۲۱',
    fullBrandTitle: 'گالری زیورآلات و بدلیجات زروان ۰۲۱ (@zarvan_gallery021) | ژوپینگ و استیل رنگ‌ثابت',
    instagramHandle: '@zarvan_gallery021',
    instagramUrl: 'https://www.instagram.com/zarvan_gallery021/',
    phoneDisplay: '۰۹۱۹-۲۷۰۲۳۶۶',
    phoneRaw: '09192702366',
    telHref: 'tel:+989192702366',
    whatsappUrl: 'https://wa.me/989192702366',
    suggestedDomain: 'zarvangallery.ir',
    accentColor: '#E11D48',
    accentLight: '#FFF1F2',
    tagline: 'عرضه انواع زیورآلات، بدلیجات استیل رنگ‌ثابت و ژوپینگ اورجینال از برندهای معتبر دنیا',
    address: 'تهران (۰۲۱) — ارسال سریع به سراسر ایران با پست پیشتاز و پیک تهران (پشتیبانی واتساپ و تلگرام: ۰۹۱۹۲۷۰۲۳۶۶)',
    logoFile: 'public/images/real-ig/zarvan_gallery021.webp',
    logoMime: 'image/webp',
    optionLabel: 'انتخاب رنگ آبکاری / سایز:',
    options: ['آبکاری طلایی (کپی طلا)', 'آبکاری رزگلد', 'سفید رادیوم'],
    logoPatterns: [
      /https?:\/\/negar-gallery\.com\/wp-content\/uploads\/2023\/12\/logo-divider-negar[^\s"'<>]*/gi,
      /https?:\/\/negar-gallery\.com\/wp-content\/uploads\/2023\/12\/mobile-logo-1[^\s"'<>]*/gi,
      /https?:\/\/negar-gallery\.com\/wp-content\/uploads\/2023\/12\/hz-negar-gl-logo[^\s"'<>]*/gi,
    ],
    textReplacements: [
      [/نگار گالری در اصفهان/g, 'گالری زیورآلات زروان ۰۲۱ تهران'],
      [/در اصفهان/g, 'با ارسال فوری سراسری'],
      [/نگار گالری/g, 'گالری زیورآلات زروان ۰۲۱'],
      [/گالری نگار/g, 'گالری زروان ۰۲۱'],
      [/نگارگالری/g, 'گالری زروان ۰۲۱'],
      [/Negar\s*Gallery/gi, 'Zarvan Gallery 021'],
      [/https?:\/\/(www\.)?instagram\.com\/negar\.gallery\.esff\/?/gi, 'https://www.instagram.com/zarvan_gallery021/'],
      [/09138021014/g, '09192702366'],
      [/0913-8021014/g, '0919-2702366'],
    ],
  },
  {
    slug: 'fashion-zivaralat',
    sourceUrl: 'https://jorvajoor.com/',
    sourceOrigin: 'https://jorvajoor.com',
    brandName: 'گالری فشن زیورآلات و نقره',
    fullBrandTitle: 'گالری فشن زیورآلات و نقره مارک (@fashion_zivaralat) | نقره ۹۲۵ و اکسسوری برند',
    instagramHandle: '@fashion_zivaralat',
    instagramUrl: 'https://www.instagram.com/fashion_zivaralat/',
    phoneDisplay: '۰۹۳۵-۱۱۴۶۱۸۱',
    phoneRaw: '09351146181',
    telHref: 'tel:+989351146181',
    whatsappUrl: 'https://wa.me/989351146181',
    suggestedDomain: 'fashionzivaralat.ir',
    accentColor: '#0F172A',
    accentLight: '#F8FAFC',
    tagline: 'فروش آنلاین زیورآلات، بدلیجات استیل و سرویس نقره ۹۲۵ مارک با آبکاری طلا و ضمانت ثبات رنگ',
    address: 'ارسال فوری با پست پیشتاز به سراسر ایران (ثبت سفارش و پشتیبانی واتساپ: ۰۹۳۵۱۱۴۶۱۸۱)',
    logoFile: 'public/images/real-ig/fashion_zivaralat.webp',
    logoMime: 'image/webp',
    optionLabel: 'انتخاب آبکاری / سایز:',
    options: ['نقره ۹۲۵ آبکاری طلا سفید', 'آبکاری طلا زرد ۱۸ عیار', 'سایز استاندارد + جعبه کادویی'],
    logoPatterns: [
      /https?:\/\/jorvajoor\.com\/wp-content\/uploads\/2026\/06\/png-1-1[^\s"'<>]*/gi,
      /https?:\/\/jorvajoor\.com\/wp-content\/uploads\/elementor\/thumbs\/56995-[^\s"'<>]*/gi,
    ],
    heroBannerPatterns: [
      /https?:\/\/jorvajoor\.com\/wp-content\/uploads\/2026\/12\/jorvajoor-sage-jewelry-hero-desktop-1440x300-1[^\s"'<>]*/gi,
      /https?:\/\/jorvajoor\.com\/wp-content\/uploads\/2026\/10\/jorvajoor-1440x300-1[^\s"'<>]*/gi,
    ],
    textReplacements: [
      [/فروشگاه اینترنتی جورواجور/g, 'گالری فشن زیورآلات و نقره مارک'],
      [/فروشگاه جورواجور/g, 'گالری فشن زیورآلات'],
      [/گالری جورواجور/g, 'گالری فشن زیورآلات'],
      [/جورواجور/g, 'گالری فشن زیورآلات'],
      [/Jorvajoor/gi, 'Fashion Zivaralat'],
      [/https?:\/\/(www\.)?instagram\.com\/jorvajoor_com[^\s"'<>]*/gi, 'https://www.instagram.com/fashion_zivaralat/'],
      [/09121506069/g, '09351146181'],
      [/0912-1506069/g, '0935-1146181'],
    ],
  },
];

function createBrandLogoSvg(cfg, logoDataUri) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 160" width="580" height="160">
  <defs>
    <clipPath id="clip-${cfg.slug}">
      <rect x="430" y="14" width="132" height="132" rx="28" />
    </clipPath>
  </defs>
  <rect width="580" height="160" rx="24" fill="#FFFFFF" />
  <rect x="428" y="12" width="136" height="136" rx="30" fill="none" stroke="${cfg.accentColor}" stroke-width="4" />
  <image href="${logoDataUri}" x="430" y="14" width="132" height="132" preserveAspectRatio="xMidYMid slice" clip-path="url(#clip-${cfg.slug})" />
  <text x="410" y="62" text-anchor="end" direction="rtl" font-family="Tahoma, Arial, sans-serif" font-size="33" font-weight="900" fill="#111827">${cfg.brandName}</text>
  <text x="410" y="100" text-anchor="end" font-family="Arial, sans-serif" font-size="20" font-weight="800" fill="${cfg.accentColor}">${cfg.instagramHandle} · ${cfg.suggestedDomain}</text>
  <rect x="90" y="114" width="320" height="32" rx="16" fill="${cfg.accentLight}" stroke="${cfg.accentColor}" stroke-width="1.2" />
  <text x="250" y="135" text-anchor="middle" direction="rtl" font-family="Tahoma, Arial, sans-serif" font-size="14" font-weight="800" fill="#111827">${cfg.phoneDisplay}</text>
</svg>`;
}

function createHeroBannerSvg(cfg, logoDataUri) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" width="1440" height="320">
  <defs>
    <linearGradient id="hbg-${cfg.slug}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0F172A" />
      <stop offset="50%" stop-color="${cfg.accentColor}" />
      <stop offset="100%" stop-color="#1E1B4B" />
    </linearGradient>
    <clipPath id="hclip-${cfg.slug}">
      <rect x="90" y="40" width="240" height="240" rx="40" />
    </clipPath>
  </defs>
  <rect width="1440" height="320" rx="24" fill="url(#hbg-${cfg.slug})" />
  <rect x="86" y="36" width="248" height="248" rx="44" fill="none" stroke="#FDE68A" stroke-width="5" />
  <image href="${logoDataUri}" x="90" y="40" width="240" height="240" preserveAspectRatio="xMidYMid slice" clip-path="url(#hclip-${cfg.slug})" />
  <text x="1360" y="105" text-anchor="end" direction="rtl" font-family="Tahoma, Arial, sans-serif" font-size="46" font-weight="900" fill="#FFFFFF">${cfg.brandName} (${cfg.instagramHandle})</text>
  <text x="1360" y="168" text-anchor="end" direction="rtl" font-family="Tahoma, Arial, sans-serif" font-size="26" font-weight="800" fill="#FDE68A">${cfg.tagline}</text>
  <rect x="980" y="205" width="380" height="64" rx="18" fill="#10B981" />
  <text x="1170" y="246" text-anchor="middle" direction="rtl" font-family="Tahoma, Arial, sans-serif" font-size="24" font-weight="900" fill="#FFFFFF">پشتیبانی و سفارش: ${cfg.phoneDisplay}</text>
  <rect x="570" y="205" width="390" height="64" rx="18" fill="#2563EB" />
  <text x="765" y="246" text-anchor="middle" direction="rtl" font-family="Tahoma, Arial, sans-serif" font-size="24" font-weight="900" fill="#FFFFFF">خرید ۴ قسطه بدون سود اسنپ‌پی</text>
</svg>`;
}

fs.mkdirSync(path.resolve('public/live-clones'), { recursive: true });

async function buildOneClone(cfg) {
  console.log(`\n---> Building clone for ${cfg.slug} from ${cfg.sourceUrl} ...`);
  const logoB64 = fs.readFileSync(path.resolve(cfg.logoFile)).toString('base64');
  const logoDataUri = `data:${cfg.logoMime};base64,${logoB64}`;

  const logoSvgPath = `/live-clones/${cfg.slug}-logo.svg`;
  const heroSvgPath = `/live-clones/${cfg.slug}-hero.svg`;
  fs.writeFileSync(path.resolve(`public${logoSvgPath}`), createBrandLogoSvg(cfg, logoDataUri), 'utf8');
  fs.writeFileSync(path.resolve(`public${heroSvgPath}`), createHeroBannerSvg(cfg, logoDataUri), 'utf8');

  const res = await fetch(cfg.sourceUrl, {
    headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
  });
  let html = await res.text();

  // 1. Remove any existing <base> tags
  html = html.replace(/<base\b[^>]*>/gi, '');

  // 2. Enforce strict noindex, nofollow, noarchive
  if (/<meta\s+name=['"]robots['"][^>]*>/i.test(html)) {
    html = html.replace(
      /<meta\s+name=['"]robots['"][^>]*>/gi,
      '<meta name="robots" content="noindex, nofollow, noarchive" />\n<meta name="googlebot" content="noindex, nofollow, noarchive" />'
    );
  } else {
    html = html.replace(
      '<head>',
      '<head>\n<meta name="robots" content="noindex, nofollow, noarchive" />\n<meta name="googlebot" content="noindex, nofollow, noarchive" />'
    );
  }

  // 3. Rewrite protocol-relative and root-relative WordPress URLs to full origin URLs
  const hostNoProto = cfg.sourceOrigin.replace(/^https?:\/\//, '');
  html = html.replace(new RegExp(`(['"(])//${hostNoProto.replace(/\./g, '\\.')}`, 'gi'), `$1${cfg.sourceOrigin}`);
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
    // Remove lazyload classes that hide images until JS runs (e.g. opacity:0)
    updated = updated.replace(/\blazyload\b/g, 'lazyloaded');
    return updated;
  });

  // 6. Replace logo image URLs with our custom SVG brand logo
  for (const pat of cfg.logoPatterns || []) {
    html = html.replace(pat, logoSvgPath);
  }
  for (const pat of cfg.heroBannerPatterns || []) {
    html = html.replace(pat, heroSvgPath);
  }

  // 7. Replace <title> and favicons
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${cfg.fullBrandTitle}</title>`);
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

  // 9. Apply brand name, phone number, and Instagram link replacements
  for (const [pattern, replacement] of cfg.textReplacements) {
    html = html.replace(pattern, replacement);
  }
  // Replace any remaining tel: links with the page owner's real phone
  html = html.replace(/href=["']tel:[^"']+["']/gi, `href="${cfg.telHref}"`);

  // 10. Inject Head CSS (same-origin fonts, favicon, zero-jump header stabilization, lazy image visibility)
  const publicLogoPath = cfg.logoFile.replace(/^public/, '');
  const headInjection = `
<link rel="icon" href="${publicLogoPath}" />
<link rel="apple-touch-icon" href="${publicLogoPath}" />
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css" />
<style id="pashalan-rebrand-stability">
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
  /* Prevent any lazy-load CSS or Elementor entrance animation from hiding content */
  img[data-src], img[data-lazy-src], img.lazyloaded, .woocommerce-product-gallery, .elementor-invisible {
    opacity: 1 !important;
    visibility: visible !important;
  }
  /* Hide any full-screen theme preloader overlay so page renders immediately without jump */
  .wd-preloader, .preloader, #preloader, .page-loader, .site-loader {
    display: none !important;
    opacity: 0 !important;
    pointer-events: none !important;
  }
  /* Prevent sticky header clone jump */
  .whb-clone {
    display: none !important;
  }
  img[src*="${cfg.slug}-logo.svg"] {
    max-height: 62px !important;
    width: auto !important;
    object-fit: contain !important;
  }
</style>
`;
  html = html.replace(/\belementor-invisible\b/g, '');
  html = html.replace(/<\/head>/i, `${headInjection}\n</head>`);

  // 11. Inject Official Top Brand Identity Header Bar right after <body ...> so the page owner's real logo, brand name, handle, phone, and WhatsApp are 100% visible at the top of the page with zero jump
  const topBrandBarHtml = `
<div id="pashalan-official-brand-top" dir="rtl" style="background:#ffffff;border-bottom:2px solid ${cfg.accentColor};box-shadow:0 4px 20px rgba(15,23,42,0.07);position:relative;z-index:99990;font-family:'yekanbakh',Tahoma,sans-serif;">
  <div style="background:${cfg.accentColor};color:#ffffff;padding:7px 16px;font-size:12px;font-weight:800;">
    <div style="max-width:1360px;margin:0 auto;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
      <div>✨ وب‌سایت رسمی ${cfg.brandName} — ${cfg.tagline}</div>
      <div style="display:flex;align-items:center;gap:14px;">
        <a href="${cfg.instagramUrl}" target="_blank" rel="noopener noreferrer" style="color:#ffffff;text-decoration:none;font-family:monospace;font-weight:900;" dir="ltr">${cfg.instagramHandle}</a>
        <span>|</span>
        <a href="${cfg.telHref}" style="color:#ffffff;text-decoration:none;font-weight:900;">📞 ${cfg.phoneDisplay}</a>
      </div>
    </div>
  </div>
  <div style="max-width:1360px;margin:0 auto;padding:10px 16px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
    <div style="display:flex;align-items:center;gap:12px;">
      <img src="${publicLogoPath}" alt="${cfg.brandName}" style="width:52px;height:52px;border-radius:14px;object-fit:cover;border:2px solid ${cfg.accentColor};box-shadow:0 4px 10px rgba(0,0,0,0.1);background:#fff;" />
      <div>
        <div style="display:flex;align-items:center;gap:6px;">
          <span style="font-size:17px;font-weight:900;color:#0f172a;">${cfg.brandName}</span>
          <span style="background:#dbeafe;color:#1d4ed8;font-size:10px;font-weight:900;padding:2px 8px;border-radius:99px;">✓ تاییدشده</span>
        </div>
        <div style="font-size:11.5px;color:#475569;font-weight:700;margin-top:2px;">
          دامنه رسمی پیشنهادی: <strong style="color:${cfg.accentColor};font-family:monospace;" dir="ltr">www.${cfg.suggestedDomain}</strong> · پیج اینستاگرام: <a href="${cfg.instagramUrl}" target="_blank" rel="noopener noreferrer" style="color:#db2777;font-family:monospace;text-decoration:none;font-weight:900;" dir="ltr">${cfg.instagramHandle}</a>
        </div>
      </div>
    </div>
    <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
      <span style="background:#eff6ff;border:1px solid #bfdbfe;color:#1e40af;padding:7px 12px;border-radius:12px;font-size:11.5px;font-weight:800;">
        💳 خرید ۴ قسطه بدون سود اسنپ‌پی فعال است
      </span>
      <a href="${cfg.whatsappUrl}" target="_blank" rel="noopener noreferrer" style="background:#059669;color:#ffffff;padding:8px 14px;border-radius:12px;font-size:12px;font-weight:900;text-decoration:none;display:inline-flex;align-items:center;gap:6px;">
        <span>💬 سفارش در واتساپ / دایرکت</span>
      </a>
      <a href="${cfg.telHref}" style="background:${cfg.accentColor};color:#ffffff;padding:8px 14px;border-radius:12px;font-size:12px;font-weight:900;text-decoration:none;display:inline-flex;align-items:center;gap:6px;">
        <span>📞 تماس: ${cfg.phoneDisplay}</span>
      </a>
    </div>
  </div>
</div>
`;

  html = html.replace(/(<body\b[^>]*>)/i, `$1\n${topBrandBarHtml}`);

  // 12. Inject Interactive Product Quick-View Modal + Owner Floating Activation Badge before </body>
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
<!-- Interactive Product Quick-View Modal & Owner Activation Badge -->
<div id="clone-quick-modal" dir="rtl" style="display:none;position:fixed;inset:0;z-index:999999;background:rgba(15,23,42,0.75);backdrop-filter:blur(4px);align-items:center;justify-content:center;padding:16px;font-family:'yekanbakh',Tahoma,sans-serif;">
  <div style="background:#fff;border-radius:24px;max-width:680px;width:100%;overflow:hidden;box-shadow:0 25px 50px -12px rgba(0,0,0,0.45);border:1px solid #e2e8f0;">
    <div style="display:flex;align-items:center;justify-content:space-between;padding:16px 20px;border-bottom:1px solid #f1f5f9;background:${cfg.accentLight};">
      <div style="display:flex;align-items:center;gap:10px;">
        <img src="${publicLogoPath}" alt="${cfg.brandName}" style="width:40px;height:40px;border-radius:10px;object-fit:cover;border:2px solid ${cfg.accentColor};" />
        <div>
          <div style="font-size:14px;font-weight:900;color:#111827;">${cfg.brandName} (${cfg.instagramHandle})</div>
          <div style="font-size:11px;font-weight:700;color:${cfg.accentColor};">ثبت سفارش آنلاین (نقدی با درگاه شاپرک یا ۴ قسطه اسنپ‌پی)</div>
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
        <div id="clone-modal-price" style="font-size:19px;font-weight:900;color:${cfg.accentColor};">استعلام و خرید آنلاین</div>
        <div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:12px;padding:10px 12px;font-size:12px;font-weight:800;color:#1e3a8a;">
          💳 امکان خرید ۴ قسطه بدون سود با اسنپ‌پی + ضمانت اصالت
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
            💬 ثبت سفارش مستقیم در واتساپ (${cfg.phoneDisplay})
          </a>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- Subtle Collapsible Owner Floating Badge (Bottom-Left) -->
<div id="clone-owner-pill" dir="rtl" style="position:fixed;bottom:16px;left:16px;z-index:999990;max-width:370px;background:rgba(15,23,42,0.96);color:#fff;border:1px solid rgba(52,211,153,0.45);border-radius:20px;padding:14px 16px;box-shadow:0 20px 40px rgba(0,0,0,0.45);font-family:'yekanbakh',Tahoma,sans-serif;">
  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;">
    <span style="font-size:12px;font-weight:900;color:#6ee7b7;">✨ پیش‌نمایش اختصاصی ${cfg.brandName}</span>
    <button type="button" onclick="document.getElementById('clone-owner-pill').style.display='none'" style="background:rgba(255,255,255,0.12);border:none;color:#cbd5e1;width:24px;height:24px;border-radius:8px;cursor:pointer;font-size:12px;">✕</button>
  </div>
  <div style="font-size:11.5px;line-height:1.65;color:#e2e8f0;margin-bottom:10px;">
    این وب‌سایت فروشگاهی با لوگو و مشخصات واقعی پیج <strong style="color:#f472b6;" dir="ltr">${cfg.instagramHandle}</strong> آماده شده و در ۴۸ ساعت روی دامنه رسمی <strong style="color:#fcd34d;" dir="ltr">${cfg.suggestedDomain}</strong> با اینماد و اسنپ‌پی فعال می‌شود.
  </div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
    <a href="tel:+989197254078" style="background:#10b981;color:#022c22;text-align:center;padding:8px 10px;border-radius:12px;font-size:11.5px;font-weight:900;text-decoration:none;">📞 فعال‌سازی: ۰۹۱۹۷۲۵۴۰۷۸</a>
    <a href="https://pashalan.ir/" target="_top" style="background:rgba(255,255,255,0.12);color:#fff;text-align:center;padding:8px 10px;border-radius:12px;font-size:11.5px;font-weight:800;text-decoration:none;">سایت پاشالان</a>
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

  // Intercept internal store links to keep visitor on the rebranded preview and open the product Quick-View modal
  document.addEventListener('click', function(e) {
    var a = e.target.closest('a, button.single_add_to_cart_button, .add_to_cart_button');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (href.indexOf('instagram.com') !== -1 || href.indexOf('wa.me') !== -1 || href.indexOf('tel:') === 0 || href.indexOf('pashalan.ir') !== -1) {
      return;
    }
    e.preventDefault();
    e.stopPropagation();

    var card = a.closest('.wd-product, .product-grid-item, .product, .type-product, .c-product-box, .item, .elementor-widget-wrap');
    var imgEl = (card && card.querySelector('img')) || a.querySelector('img');
    var titleEl = (card && card.querySelector('.wd-entities-title, .woocommerce-loop-product__title, h3, h2, .product-title, .title')) || a;
    var priceEl = card && card.querySelector('.price, .woocommerce-Price-amount, .amount');

    var imgSrc = (imgEl && (imgEl.getAttribute('data-src') || imgEl.getAttribute('data-lazy-src') || imgEl.currentSrc || imgEl.src)) || '${publicLogoPath}';
    if (imgSrc.indexOf('data:') === 0) imgSrc = '${publicLogoPath}';
    var titleTxt = (titleEl && titleEl.innerText && titleEl.innerText.trim()) || (imgEl && imgEl.getAttribute('alt')) || 'محصول منتخب ${cfg.brandName}';
    var priceTxt = (priceEl && priceEl.innerText && priceEl.innerText.replace(/\\s+/g, ' ').trim()) || 'موجود در فروشگاه (خرید نقدی و اقساطی)';

    document.getElementById('clone-modal-img').src = imgSrc;
    document.getElementById('clone-modal-title').innerText = titleTxt;
    document.getElementById('clone-modal-price').innerText = priceTxt;
    document.getElementById('clone-order-feedback').style.display = 'none';
    document.getElementById('clone-wa-link').href = '${cfg.whatsappUrl.includes('wa.me') ? cfg.whatsappUrl + '?text=' : cfg.whatsappUrl}' + ${
      cfg.whatsappUrl.includes('wa.me')
        ? "encodeURIComponent('سلام ' + '" + cfg.brandName + "' + '، برای سفارش «' + titleTxt + '» از سایت پیام می‌دم.')"
        : "''"
    };
    document.getElementById('clone-quick-modal').style.display = 'flex';
  }, true);
</script>
`;

  html = html.replace(/<\/body>/i, `${bodyEndInjection}\n</body>`);

  const outPath = path.resolve(`public/live-clones/${cfg.slug}.html`);
  fs.writeFileSync(outPath, html, 'utf8');
  console.log(`  ✓ Saved ${outPath} (${(html.length / 1024).toFixed(1)} KB)`);
}

async function runAll() {
  for (const cfg of CLONE_CONFIGS) {
    await buildOneClone(cfg);
  }
  console.log('\nALL 9 REMAINING LIVE CLONES BUILT SUCCESSFULLY!');
}

runAll().catch((err) => {
  console.error(err);
  process.exit(1);
});
