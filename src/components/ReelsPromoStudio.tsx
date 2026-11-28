import React, { useEffect, useRef, useState } from 'react';
import {
  Download,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Copy,
  Check,
  Sparkles,
  Film,
  ArrowRight,
  RotateCcw,
} from 'lucide-react';

interface ReelsPromoStudioProps {
  onBackHome: () => void;
}

const REELS_CAPTION = `هنوز نصفه‌شب تو دایرکت جواب «قیمت چنده؟» می‌دی؟ 😅
وقتی خوابی، مشتری‌هات می‌رن سراغ رقیبی که سایت فروشگاهی ۲۴ ساعته داره!

با پاشالان، پیج اینستاگرامت رو در ۴۸ تا ۷۲ ساعت تبدیل کن به یک فروشگاه واقعی و خودکار:
✅ بیش از ۱۴۰ طرح زنده ایرانی (تست رایگان نام برند و لوگوی خودت قبل از سفارش)
✅ درگاه پرداخت مستقیم بله و شاپرک + فروش اقساطی اسنپ‌پی
✅ اتصال خودکار به ترب، سئو گوگل، اینماد و پست پیشتاز/تیپاکس
✅ پکیج ویژه کامل فقط ۲۰ میلیون تومان با دامنه .com رایگان و هاست ابری رایگان! (طرح‌های آماده از ۸ میلیون)

👇 کلمه «سایت» رو همین پایین کامنت کن تا لینک ۱۴۰ نمونه زنده شغل خودت برات ارسال بشه!
🌐 یا همین الان وارد pashalan.ir شو و اسم برندت رو رایگان روی سایتت ببین.

#طراحی_سایت #فروشگاه_اینترنتی #تبدیل_پیج_به_سایت #فروش_اینستاگرامی #پاشالان #سایت_فروشگاهی #کسب_و_کار_اینترنتی #دامنه_رایگان #سئو_گوگل #اسنپ_پی`;

const TIMELINE_SCENES = [
  {
    time: '۰۰:۰۰ تا ۰۴:۰۰',
    title: 'هوک و درد دایرکت',
    desc: 'شلوغی پیام‌های تکراری «قیمت چنده؟» و از دست رفتن مشتری در نیمه‌شب',
  },
  {
    time: '۰۴:۰۰ تا ۱۱:۰۰',
    title: 'تبدیل پیج به سایت ۲۴ ساعته',
    desc: 'نمایش واقعی نمونه‌سایت‌های طلا، پوشاک، عطر و آرایشی + اعلان ثبت سفارش خودکار',
  },
  {
    time: '۱۱:۰۰ تا ۱۷:۳۰',
    title: 'خدمات کامل و مهندسی',
    desc: 'درگاه بله و شاپرک، اقساطی اسنپ‌پی، ترب و سئو، اینماد، پست آنلاین، تحویل ۴۸ تا ۷۲ ساعته',
  },
  {
    time: '۱۷:۳۰ تا ۲۴:۳۰',
    title: 'قیمت رقابتی + آفرهای رایگان',
    desc: 'خط خوردن تعرفه ۴۵ تا ۸۰ میلیونی بازار، نمایش پکیج ۲۰ میلیونی + دامنه .com و هاست رایگان',
  },
  {
    time: '۲۴:۳۰ تا ۳۰:۰۰',
    title: 'دعوت به اقدام دوگانه (CTA)',
    desc: 'کامنت کلمه «سایت» برای دریافت ۱۴۰ دمو + ورود مستقیم به pashalan.ir',
  },
];

const HIGHLIGHT_PACK = [
  {
    id: 'demos',
    name: 'نمونه‌کارها',
    stickerUrl: 'https://pashalan.ir/templates',
    cover: '/videos/highlights/cover-1-demos.jpg',
    story: '/videos/highlights/story-1-demos.jpg',
    desc: 'نمایش ۱۴۰ طرح زنده ایرانی + تست رایگان نام برند و لوگو',
  },
  {
    id: 'pricing',
    name: 'تعرفه و آفر',
    stickerUrl: 'https://pashalan.ir',
    cover: '/videos/highlights/cover-2-pricing.jpg',
    story: '/videos/highlights/story-2-pricing.jpg',
    desc: 'پکیج ویژه ۲۰ میلیونی با دامنه .com و هاست رایگان + طرح از ۸ میلیون',
  },
  {
    id: 'services',
    name: 'خدمات ما',
    stickerUrl: 'https://pashalan.ir/tools',
    cover: '/videos/highlights/cover-3-services.jpg',
    story: '/videos/highlights/story-3-services.jpg',
    desc: 'درگاه بله/شاپرک، اسنپ‌پی اقساطی، ترب، سئو، اینماد و تحویل ۴۸ ساعته',
  },
  {
    id: 'order',
    name: 'نحوه سفارش',
    stickerUrl: 'https://pashalan.ir',
    cover: '/videos/highlights/cover-4-order.jpg',
    story: '/videos/highlights/story-4-order.jpg',
    desc: '۳ قدم ساده تا راه‌اندازی فروشگاه اینترنتی آماده فروش',
  },
];

export const ReelsPromoStudio: React.FC<ReelsPromoStudioProps> = ({ onBackHome }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [copiedCaption, setCopiedCaption] = useState(false);

  // Keep this private marketing studio out of Google Search index
  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'استودیو ریلز و هایلایت اینستاگرام پاشالان';
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    return () => {
      document.title = prevTitle;
      meta.remove();
    };
  }, []);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setIsPlaying(true);
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  };

  const replayVideo = () => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = 0;
    v.play().catch(() => {});
    setIsPlaying(true);
  };

  const handleCopyCaption = async () => {
    try {
      await navigator.clipboard.writeText(REELS_CAPTION);
      setCopiedCaption(true);
      setTimeout(() => setCopiedCaption(false), 2500);
    } catch {
      setCopiedCaption(false);
    }
  };

  return (
    <section
      dir="rtl"
      className="min-h-screen bg-[#060B17] text-white py-10 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-600 to-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Film className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-white">
                پک کامل راه‌اندازی اینستاگرام پاشالان (ریلز + ۴ هایلایت)
              </h1>
              <p className="text-xs sm:text-sm text-slate-400">
                کیفیت Full HD عمودی (1080×1920) — آماده آپلود مستقیم در ریلز و استوری
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-sm font-bold text-slate-200 transition cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
            بازگشت به سایت pashalan.ir
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* 9:16 Reels Mobile Frame Player */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-[360px] rounded-[2.25rem] p-2.5 bg-gradient-to-b from-slate-700/80 to-slate-900 border border-white/15 shadow-2xl shadow-blue-950/60">
              <div className="relative aspect-[9/16] w-full rounded-[1.75rem] overflow-hidden bg-black">
                <video
                  ref={videoRef}
                  src="/videos/pashalan-reels-promo.mp4"
                  poster="/videos/pashalan-reels-poster.jpg"
                  playsInline
                  controls
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onEnded={() => setIsPlaying(false)}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex items-center justify-between gap-2 mt-3 px-1">
                <button
                  type="button"
                  onClick={togglePlay}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm transition cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  {isPlaying ? 'توقف' : 'پخش با صدا'}
                </button>
                <button
                  type="button"
                  onClick={replayVideo}
                  title="پخش از ابتدا"
                  className="p-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-slate-200 transition cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={toggleMute}
                  title={isMuted ? 'وصل صدا' : 'بی‌صدا'}
                  className="p-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-slate-200 transition cursor-pointer"
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <a
              href="/videos/pashalan-reels-promo.mp4"
              download="pashalan-instagram-reels-1080x1920.mp4"
              className="mt-5 w-full max-w-[360px] inline-flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-2xl bg-gradient-to-l from-amber-400 via-amber-500 to-orange-500 hover:brightness-110 text-slate-950 font-black text-base shadow-xl shadow-amber-500/25 transition"
            >
              <Download className="w-5 h-5" />
              دانلود مستقیم فایل MP4 ریلز
            </a>
          </div>

          {/* Right Column: Storyboard + Ready Caption */}
          <div className="lg:col-span-7 space-y-6">
            {/* Storyboard Breakdown */}
            <div className="rounded-3xl bg-slate-900/80 border border-white/10 p-6">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-emerald-400" />
                <h2 className="text-lg font-black text-white">
                  ساختار ۵ سکانس ترکیبی ویدیو (۳۰ ثانیه)
                </h2>
              </div>
              <div className="space-y-3">
                {TIMELINE_SCENES.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 p-3.5 rounded-2xl bg-white/[0.04] border border-white/10"
                  >
                    <span className="inline-flex items-center justify-center px-3 py-1 rounded-xl bg-blue-500/20 border border-blue-400/30 text-blue-300 font-bold text-xs shrink-0">
                      {item.time}
                    </span>
                    <div>
                      <div className="font-extrabold text-sm text-white">{item.title}</div>
                      <div className="text-xs text-slate-400 mt-0.5">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Ready-to-Post Instagram Caption */}
            <div className="rounded-3xl bg-slate-900/80 border border-white/10 p-6">
              <div className="flex items-center justify-between gap-3 mb-3">
                <h2 className="text-lg font-black text-white">
                  کپشن و هشتگ آماده انتشار در اینستاگرام
                </h2>
                <button
                  type="button"
                  onClick={handleCopyCaption}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/40 text-emerald-300 text-xs font-extrabold transition cursor-pointer"
                >
                  {copiedCaption ? (
                    <>
                      <Check className="w-4 h-4" />
                      کپی شد!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      کپی کل کپشن
                    </>
                  )}
                </button>
              </div>
              <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm leading-7 text-slate-300 bg-slate-950/80 border border-white/10 rounded-2xl p-4">
                {REELS_CAPTION}
              </pre>
            </div>
          </div>
        </div>

        {/* 4 Ready-to-Upload Instagram Highlights (Covers + Story Slides) */}
        <div className="mt-12 rounded-3xl bg-slate-900/80 border border-white/10 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div>
              <h2 className="text-xl font-black text-white">
                کاورها و استوری‌های آماده ۴ هایلایت اصلی پیج
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                ابتدا هر استوری را در اینستاگرام منتشر کن (با استیکر لینک سایت) و بعد در بخش Edit Cover کاور گردِ خودش را بگذار.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {HIGHLIGHT_PACK.map((hl) => (
              <div
                key={hl.id}
                className="rounded-2xl bg-slate-950/80 border border-white/10 p-4 flex flex-col gap-3"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={hl.cover}
                    alt={`کاور هایلایت ${hl.name}`}
                    className="w-14 h-14 rounded-full object-cover border-2 border-emerald-400/70 shrink-0"
                  />
                  <div>
                    <div className="font-black text-sm text-white">{hl.name}</div>
                    <div className="text-[11px] text-slate-400 mt-0.5 leading-5">{hl.desc}</div>
                  </div>
                </div>

                <div className="aspect-[9/16] rounded-xl overflow-hidden border border-white/10 bg-black">
                  <img
                    src={hl.story}
                    alt={`استوری هایلایت ${hl.name}`}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2 mt-auto">
                  <a
                    href={hl.cover}
                    download={`pashalan-highlight-cover-${hl.id}.jpg`}
                    className="inline-flex items-center justify-center gap-1 py-2 px-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-extrabold text-white transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    دانلود کاور
                  </a>
                  <a
                    href={hl.story}
                    download={`pashalan-highlight-story-${hl.id}.jpg`}
                    className="inline-flex items-center justify-center gap-1 py-2 px-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-xs font-black text-slate-950 transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    دانلود استوری
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
