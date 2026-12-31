import { useState, useEffect } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Leaf,
  ShieldCheck,
  Star,
} from 'lucide-react';
import slide1Img from '../../assets/imgs/hero/slide-1.jpg';
import slide2Img from '../../assets/imgs/hero/slide-2.jpg';
import slide3Img from '../../assets/imgs/hero/slide-3.jpg';

const SLIDE_DURATION_MS = 5200;

const SLIDES = [
  {
    id: 'pantry',
    badge: '100% Pure & Natural',
    titleLine1: 'Pure Pantry.',
    titleLine2: 'Crafted',
    accentWord: 'Fresh.',
    subtitle:
      'Stone-ground spreads & single-origin whole spices crafted for everyday kitchens.',
    doodleNote: 'Goodness\nin Every Bite',
    ctaLabel: 'Shop Now',
    ctaHref: '#products',
    image: slide1Img,
    alt: 'Poshya Foods pantry jars, matte pouches, and whole spices',
    highlights: ['100% Veg', 'Zero Preservatives', '4.9 ★ Rated'],
  },
  {
    id: 'jars',
    badge: 'Stone-Ground • Glass Jars',
    titleLine1: 'Stone-Ground',
    titleLine2: 'Artisan',
    accentWord: 'Spreads.',
    subtitle:
      'Creamy classic hummus & smoky chipotle dip sealed fresh in recyclable glass jars.',
    doodleNote: 'Small-Batch\nFreshness',
    ctaLabel: 'Shop Jars',
    ctaHref: '#products',
    image: slide2Img,
    alt: 'Poshya Foods classic hummus and peri peri hummus jars',
    highlights: ['Stone-Ground', 'No Palm Oil', 'Small-Batch'],
  },
  {
    id: 'pouches',
    badge: 'Oven-Baked • Retail & Bulk',
    titleLine1: 'Crispy Lavash',
    titleLine2: '& Baked',
    accentWord: 'Sticks.',
    subtitle:
      'Resealable matte freshness pouches & 875g+ packs built for homes and cafes.',
    doodleNote: 'Crispy Baked\nCrunch',
    ctaLabel: 'Explore Snacks',
    ctaHref: '#products',
    image: slide3Img,
    alt: 'Poshya Foods matte lavash and baked stick pouches with dip bowl',
    highlights: ['Single Origin', 'Airtight Matte', 'Pan-India Delivery'],
  },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 110, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 110, damping: 22 });
  const bgX = useTransform(smoothX, [-0.5, 0.5], [10, -10]);
  const bgY = useTransform(smoothY, [-0.5, 0.5], [6, -6]);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, [paused]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    setPaused(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const slide = SLIDES[current];

  return (
    <section
      id="home"
      onMouseEnter={() => setPaused(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full overflow-hidden border-b border-[#E6EAEF] bg-[#F6F3EC]"
    >
      {/* Desktop & Tablet Full-Bleed Studio Background Scene */}
      <div className="hidden sm:block absolute inset-0 overflow-hidden pointer-events-none">
        <AnimatePresence initial={false} mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1.02 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            style={{ x: bgX, y: bgY }}
            className="absolute inset-0"
          >
            <img
              src={slide.image}
              alt={slide.alt}
              className="w-full h-full object-cover object-center brightness-[1.07] contrast-[1.08] saturate-[1.18]"
            />
          </motion.div>
        </AnimatePresence>

        {/* Sunlit Highlight Glow & Subtle Diagonal Light Sheen */}
        <div
          aria-hidden="true"
          className="absolute right-[4%] top-[8%] w-[52%] h-[82%] rounded-full bg-[radial-gradient(circle,rgba(255,252,240,0.42)_0%,rgba(255,252,240,0)_68%)] mix-blend-soft-light"
        />
        <motion.div
          aria-hidden="true"
          animate={{ x: ['-120%', '140%'] }}
          transition={{ duration: 7.5, repeat: Infinity, repeatDelay: 3.5, ease: 'easeInOut' }}
          className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/22 to-transparent skew-x-[-18deg]"
        />

        {/* Crisp Left-Only Contrast Scrim */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#F9F6EE]/70 via-[#F9F6EE]/20 via-40% to-transparent" />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-3.5 sm:px-14 lg:px-16 pt-4 pb-2 sm:py-12 lg:py-14 sm:min-h-[520px] lg:h-[calc(100vh-120px)] lg:min-h-[540px] flex items-center">
        <AnimatePresence initial={false} mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="w-full relative"
          >
            {/* Handwritten Editorial Doodle Callout (Desktop Only) */}
            <motion.div
              initial={{ opacity: 0, rotate: -8, scale: 0.92 }}
              animate={{ opacity: 1, rotate: -6, scale: 1 }}
              transition={{ duration: 0.45, delay: 0.16 }}
              className="hidden lg:flex flex-col items-center pointer-events-none select-none absolute left-[46%] xl:left-[47%] -top-2"
            >
              <span
                className="whitespace-pre-line text-center text-[22px] leading-[1.05] text-[#3F2C1E]"
                style={{ fontFamily: "'Caveat', var(--font-serif), cursive" }}
              >
                {slide.doodleNote}
              </span>
              <svg width="42" height="46" viewBox="0 0 42 46" fill="none" className="mt-1 text-[#3F2C1E]">
                <path
                  d="M8 3C11 19 20 31 35 39M35 39L26 41M35 39L32 30"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.div>

            {/* Accent Rays Next to Hero Products */}
            <svg
              width="28"
              height="28"
              viewBox="0 0 28 28"
              fill="none"
              aria-hidden="true"
              className="hidden xl:block pointer-events-none absolute left-[49.5%] top-[39%] text-[#3F2C1E]"
            >
              <path
                d="M15 22L8 12M21 16L17 4M24 23L26 16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>

            {/* Left Editorial Copy */}
            <div className="max-w-[490px]">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FBF7F0]/95 border border-[#E5C9A8] text-[#3F2C1E] text-[10.5px] sm:text-[11.5px] font-bold tracking-wide mb-2.5 sm:mb-4 shadow-xs backdrop-blur-xs">
                <Leaf className="w-3.5 h-3.5 text-[#C26518]" strokeWidth={2.2} />
                <span>• {slide.badge}</span>
              </div>

              <h1 className="text-[29px] sm:text-[50px] xl:text-[56px] font-extrabold text-[#3F2C1E] leading-[1.06] tracking-[-0.03em]">
                {slide.titleLine1}
                <br />
                {slide.titleLine2}{' '}
                <span className="relative inline-block">
                  <span
                    className="italic font-semibold pr-1.5 bg-gradient-to-r from-[#9A3412] via-[#C26518] to-[#D97706] bg-clip-text text-transparent"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    {slide.accentWord}
                  </span>
                  <svg
                    viewBox="0 0 180 14"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="absolute left-0 -bottom-1 sm:-bottom-1.5 w-full h-2.5 sm:h-3"
                  >
                    <defs>
                      <linearGradient id="poshya-brush" x1="0" y1="0" x2="180" y2="0" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#9A3412" />
                        <stop offset="55%" stopColor="#C26518" />
                        <stop offset="100%" stopColor="#D97706" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M3 9C48 2.5 118 2 177 8.5"
                      stroke="url(#poshya-brush)"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>

              <p className="mt-2.5 sm:mt-4 text-[13px] sm:text-[15.5px] leading-snug sm:leading-relaxed text-[#564031] max-w-[410px] line-clamp-2 sm:line-clamp-none">
                {slide.subtitle}
              </p>

              <div className="mt-4 sm:mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3.5">
                <button
                  type="button"
                  onClick={() => scrollTo(slide.ctaHref)}
                  className="group inline-flex items-center gap-2 px-5 py-2.5 sm:px-7 sm:py-3.5 rounded-full bg-gradient-to-r from-[#3F2C1E] via-[#6D3F1C] to-[#B45309] hover:brightness-110 text-white text-[13px] sm:text-[14.5px] font-semibold shadow-[0_10px_24px_rgba(148,76,20,0.28)] hover:shadow-[0_14px_30px_rgba(148,76,20,0.38)] active:scale-[0.98] transition-all cursor-pointer"
                >
                  <span>{slide.ctaLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollTo('#horeca')}
                  className="hidden sm:inline-flex items-center px-6 py-3.5 rounded-full bg-white/90 hover:bg-white border border-[#E5C9A8] text-[#3F2C1E] text-[14px] font-semibold shadow-xs transition-colors cursor-pointer"
                >
                  HoReCa Bulk
                </button>
              </div>

              <div className="mt-6 hidden sm:flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] font-semibold text-[#564031]">
                {slide.highlights.map((item, i) => (
                  <span key={item} className="inline-flex items-center gap-1.5">
                    {i === 0 ? (
                      <Leaf className="w-3.5 h-3.5 text-[#2F7A4D]" />
                    ) : i === 2 ? (
                      <Star className="w-3.5 h-3.5 text-[#D97706] fill-[#D97706]" />
                    ) : (
                      <ShieldCheck className="w-3.5 h-3.5 text-[#C26518]" />
                    )}
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Mobile Seamless Visual Strip */}
      <div className="sm:hidden relative w-full h-[185px] overflow-hidden">
        <AnimatePresence initial={false} mode="wait">
          <motion.img
            key={slide.id}
            src={slide.image}
            alt={slide.alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="w-full h-full object-cover object-[76%_58%] brightness-[1.07] contrast-[1.08] saturate-[1.18]"
          />
        </AnimatePresence>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[#F6F3EC] to-transparent" />
      </div>

      {/* Carousel Controls */}
      <button
        type="button"
        onClick={() => setCurrent((p) => (p - 1 + SLIDES.length) % SLIDES.length)}
        aria-label="Previous slide"
        className="hidden sm:flex absolute left-4 lg:left-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 hover:bg-[#3F2C1E] text-[#3F2C1E] hover:text-white border border-[#E3E7EE] shadow-md items-center justify-center transition-all hover:scale-105 cursor-pointer z-20"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        type="button"
        onClick={() => setCurrent((p) => (p + 1) % SLIDES.length)}
        aria-label="Next slide"
        className="hidden sm:flex absolute right-4 lg:right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 hover:bg-[#3F2C1E] text-[#3F2C1E] hover:text-white border border-[#E3E7EE] shadow-md items-center justify-center transition-all hover:scale-105 cursor-pointer z-20"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Progress Dots */}
      <div className="absolute bottom-2.5 sm:bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
        {SLIDES.map((s, idx) => {
          const isActive = idx === current;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setCurrent(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`relative h-2 sm:h-2.5 rounded-full overflow-hidden transition-all cursor-pointer ${isActive
                  ? 'w-7 sm:w-9 bg-[#E2D6C7]'
                  : 'w-2 sm:w-2.5 bg-white/90 border border-[#B8C2CC] hover:border-[#3F2C1E]'
                }`}
            >
              {isActive && (
                <motion.span
                  key={`${current}-${paused ? 'p' : 'r'}`}
                  initial={{ width: '0%' }}
                  animate={{ width: paused ? '45%' : '100%' }}
                  transition={{
                    duration: paused ? 0.2 : SLIDE_DURATION_MS / 1000,
                    ease: 'linear',
                  }}
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#C26518] to-[#3F2C1E] rounded-full"
                />
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
