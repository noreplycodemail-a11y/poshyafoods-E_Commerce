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
import { useStore } from '../context/StoreContext';
import slide1Img from '../assets/imgs/hero/slide-1.jpg';
import slide2Img from '../assets/imgs/hero/slide-2.jpg';
import slide3Img from '../assets/imgs/hero/slide-3.jpg';

const SLIDE_DURATION_MS = 5200;

export default function Hero() {
  const { navigateTo, setSelectedTab } = useStore();
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const slides = [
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
      ctaPage: 'shop',
      tabFilter: 'All',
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
      ctaPage: 'shop',
      tabFilter: 'Dips & Hummus',
      image: slide2Img,
      alt: 'Poshya Foods hummus and smoky chipotle dip glass jars',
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
      ctaPage: 'shop',
      tabFilter: 'Lavash',
      image: slide3Img,
      alt: 'Poshya Foods matte lavash and baked stick pouches with dip bowl',
      highlights: ['Single Origin', 'Airtight Matte', 'Pan-India Delivery'],
    },
  ];

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 110, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 110, damping: 22 });
  const bgX = useTransform(smoothX, [-0.5, 0.5], [10, -10]);
  const bgY = useTransform(smoothY, [-0.5, 0.5], [6, -6]);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, [paused, slides.length]);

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

  const goPrev = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  const goNext = () => setCurrent((prev) => (prev + 1) % slides.length);

  const slide = slides[current];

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
              className="w-full h-full object-cover object-[center_62%] brightness-[1.07] contrast-[1.08] saturate-[1.18]"
            />
          </motion.div>
        </AnimatePresence>

        {/* Soft Sunlit Highlight Glow Over Products + Subtle Diagonal Light Sheen */}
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

        {/* Crisp Left-Only Ivory Contrast Scrim (Products on Right Stay 100% Un-Hazed & Vivid) */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#F9F6EE]/70 via-[#F9F6EE]/20 via-40% to-transparent" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-3.5 sm:px-14 lg:px-16 pt-4 pb-2 sm:py-12 lg:py-14 sm:min-h-[500px] lg:h-[min(calc(100vh-74px),610px)] flex items-center">
        <AnimatePresence initial={false} mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="w-full relative"
          >
            {/* Handwritten Editorial Doodle Callout (Desktop Only, positioned cleanly between text and products) */}
            <motion.div
              initial={{ opacity: 0, rotate: -8, scale: 0.92 }}
              animate={{ opacity: 1, rotate: -6, scale: 1 }}
              transition={{ duration: 0.45, delay: 0.16 }}
              className="hidden lg:flex flex-col items-center pointer-events-none select-none absolute left-[46%] xl:left-[47%] -top-2"
            >
              <span
                className="whitespace-pre-line text-center text-[22px] leading-[1.05] text-[#0C1B22]"
                style={{ fontFamily: "'Caveat', var(--font-serif), cursive" }}
              >
                {slide.doodleNote}
              </span>
              <svg
                width="42"
                height="46"
                viewBox="0 0 42 46"
                fill="none"
                className="mt-1 text-[#0C1B22]"
              >
                <path
                  d="M8 3C11 19 20 31 35 39M35 39L26 41M35 39L32 30"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.div>

            {/* Small Doodle Rays Accent beside product jar (XL screens) */}
            <svg
              width="28"
              height="28"
              viewBox="0 0 28 28"
              fill="none"
              aria-hidden="true"
              className="hidden xl:block pointer-events-none absolute left-[49.5%] top-[39%] text-[#0C1B22]"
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
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: 0.04 }}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFF6FF]/95 border border-[#BFDBFE] text-[#1E40AF] text-[10.5px] sm:text-[11.5px] font-bold tracking-wide mb-2.5 sm:mb-4 shadow-xs backdrop-blur-xs"
              >
                <Leaf className="w-3.5 h-3.5 text-[#2563EB]" strokeWidth={2.2} />
                <span>• {slide.badge}</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.34, delay: 0.08 }}
                className="text-[29px] sm:text-[50px] xl:text-[56px] font-extrabold text-[#0C1B22] leading-[1.06] tracking-[-0.03em]"
              >
                {slide.titleLine1}
                <br />
                {slide.titleLine2}{' '}
                <span className="relative inline-block">
                  <span
                    className="italic font-semibold text-[#2563EB]"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    {slide.accentWord}
                  </span>
                  <svg
                    viewBox="0 0 180 14"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="absolute left-0 -bottom-1 sm:-bottom-1.5 w-full h-2.5 sm:h-3 text-[#2563EB]"
                  >
                    <path
                      d="M3 9C48 2.5 118 2 177 8.5"
                      stroke="currentColor"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.34, delay: 0.13 }}
                className="mt-2.5 sm:mt-4 text-[13px] sm:text-[15.5px] leading-snug sm:leading-relaxed text-[#3B4850] max-w-[410px] line-clamp-2 sm:line-clamp-none"
              >
                {slide.subtitle}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.36, delay: 0.18 }}
                className="mt-4 sm:mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3.5"
              >
                <button
                  type="button"
                  onClick={() => {
                    setSelectedTab(slide.tabFilter);
                    navigateTo(slide.ctaPage);
                  }}
                  className="group inline-flex items-center gap-2 px-5 py-2.5 sm:px-7 sm:py-3.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[13px] sm:text-[14.5px] font-semibold shadow-[0_10px_24px_rgba(37,99,235,0.28)] hover:shadow-[0_14px_30px_rgba(37,99,235,0.38)] active:scale-[0.98] transition-all cursor-pointer"
                >
                  <span>{slide.ctaLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  type="button"
                  onClick={() => navigateTo('horeca')}
                  className="hidden sm:inline-flex items-center px-6 py-3.5 rounded-full bg-white/90 hover:bg-white border border-[#DCE2E8] text-[#0C1B22] text-[14px] font-semibold shadow-xs transition-colors cursor-pointer"
                >
                  HoReCa Bulk
                </button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.38, delay: 0.23 }}
                className="mt-6 hidden sm:flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] font-semibold text-[#2E3B42]"
              >
                {slide.highlights.map((item, i) => (
                  <span key={item} className="inline-flex items-center gap-1.5">
                    {i === 0 ? (
                      <Leaf className="w-3.5 h-3.5 text-[#2563EB]" />
                    ) : i === 2 ? (
                      <Star className="w-3.5 h-3.5 text-[#2563EB] fill-[#2563EB]" />
                    ) : (
                      <ShieldCheck className="w-3.5 h-3.5 text-[#2563EB]" />
                    )}
                    <span>{item}</span>
                  </span>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Mobile Seamless Visual Strip (Focused Right-Side Pantry Products, Zero Text Overlap) */}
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

      {/* Carousel Arrows (Tablet & Desktop) */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous slide"
        className="hidden sm:flex absolute left-4 lg:left-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 hover:bg-[#2563EB] text-[#0C1B22] hover:text-white border border-[#E3E7EE] shadow-md items-center justify-center transition-all hover:scale-105 cursor-pointer z-20"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        type="button"
        onClick={goNext}
        aria-label="Next slide"
        className="hidden sm:flex absolute right-4 lg:right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 hover:bg-[#2563EB] text-[#0C1B22] hover:text-white border border-[#E3E7EE] shadow-md items-center justify-center transition-all hover:scale-105 cursor-pointer z-20"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Animated Progress Indicator Dots */}
      <div className="absolute bottom-2.5 sm:bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
        {slides.map((s, idx) => {
          const isActive = idx === current;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setCurrent(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`relative h-2 sm:h-2.5 rounded-full overflow-hidden transition-all cursor-pointer ${
                isActive
                  ? 'w-7 sm:w-9 bg-[#BFDBFE]'
                  : 'w-2 sm:w-2.5 bg-white/90 border border-[#B8C2CC] hover:border-[#2563EB]'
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
                  className="absolute inset-y-0 left-0 bg-[#2563EB] rounded-full"
                />
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
