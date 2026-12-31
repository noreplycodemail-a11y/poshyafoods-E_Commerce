import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, ShoppingCart, ArrowRight } from 'lucide-react';
import imgPeriPeriHummus from '../../assets/imgs/products/product1.jpeg';
import imgHerbLavash from '../../assets/imgs/products/product9.jpeg';
import imgChilliGarlicSticks from '../../assets/imgs/products/product14.jpeg';

const FLASH_DEALS = [
  {
    id: 'flash-peri-peri-hummus',
    name: 'Peri Peri Hummus',
    shortName: 'Hummus',
    note: 'Roasted peri-peri peppers, tahini & olive oil.',
    weight: '180g Jar',
    price: 189,
    mrp: 249,
    off: '24% OFF',
    stockLeft: 7,
    stockPct: 78,
    image: imgPeriPeriHummus,
    objectPos: '50% 76%',
  },
  {
    id: 'flash-herb-lavash',
    name: 'Herb Lavash',
    shortName: 'Lavash',
    note: 'Crisp oregano & garden-herb oven-baked crackers.',
    weight: '150g Pouch',
    price: 115,
    mrp: 149,
    off: '23% OFF',
    stockLeft: 5,
    stockPct: 84,
    image: imgHerbLavash,
    objectPos: '50% 25%',
  },
  {
    id: 'flash-chilli-garlic-sticks',
    name: 'Chilli Garlic Sticks',
    shortName: 'Sticks',
    note: 'Bold roasted garlic & crushed chilli crunch.',
    weight: '150g Pouch',
    price: 119,
    mrp: 149,
    off: '20% OFF',
    stockLeft: 9,
    stockPct: 68,
    image: imgChilliGarlicSticks,
    objectPos: '50% 25%',
  },
];

const INITIAL_SECONDS = 4 * 3600 + 28 * 60 + 45;

export default function FlashDealsSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(INITIAL_SECONDS);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : INITIAL_SECONDS));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const hrs = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const deal = FLASH_DEALS[activeIdx];

  const handleGrabDeal = () => {
    window.dispatchEvent(
      new CustomEvent('poshya:add-to-cart', {
        detail: {
          product: { ...deal, weights: [deal.weight] },
          weight: deal.weight,
        },
      }),
    );
  };

  return (
    <section id="flash-deals" className="w-full py-5 sm:py-12 scroll-mt-28">
      <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-10">
        <div className="rounded-xl sm:rounded-2xl overflow-hidden border border-[#E2D2BC] bg-gradient-to-br from-[#FBF7F0] via-[#F7EFE3] to-[#EFE2CE] shadow-[0_14px_34px_rgba(63,44,30,0.08)] grid grid-cols-1 lg:grid-cols-12">
          {/* Dark Espresso Control & Timer Panel */}
          <div className="lg:col-span-5 bg-[#241810] text-white p-3.5 sm:p-8 lg:p-10 flex flex-col justify-between gap-3 sm:gap-6">
            <div>
              {/* Mobile Compact Header + Inline Timer Pill */}
              <div className="flex items-center justify-between gap-2">
                <div className="hidden sm:inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold tracking-wider uppercase text-[#FDE68A]">
                  <Zap className="w-3.5 h-3.5 fill-[#FDE68A]" />
                  <span>Flash Batch Drop</span>
                </div>

                <h2 className="sm:hidden text-[17px] font-extrabold tracking-tight flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-[#FDE68A] fill-[#FDE68A]" />
                  <span>
                    Fresh Batch{' '}
                    <span
                      className="italic font-semibold text-[#F59E0B]"
                      style={{ fontFamily: 'var(--font-serif)' }}
                    >
                      Deals
                    </span>
                  </span>
                </h2>

                <span className="sm:hidden px-2.5 py-1 rounded-full bg-white/10 border border-white/15 font-mono text-[11px] font-bold text-[#FDE68A] shrink-0">
                  {hrs}:{mins}:{secs}
                </span>
              </div>

              <h2 className="hidden sm:block mt-3.5 text-[34px] font-extrabold leading-[1.1] tracking-tight">
                Fresh Batch{' '}
                <span
                  className="italic font-semibold text-[#F59E0B]"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  Deals
                </span>
              </h2>

              {/* Segmented Countdown Tiles (Desktop / Tablet Only) */}
              <div className="hidden sm:grid mt-5 grid-cols-3 gap-2.5 max-w-[270px]">
                {[
                  { val: hrs, label: 'HRS' },
                  { val: mins, label: 'MIN' },
                  { val: secs, label: 'SEC' },
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className="rounded-xl bg-white/8 border border-white/12 py-2.5 px-2 text-center"
                  >
                    <span className="block font-mono text-[24px] font-extrabold text-[#FDE68A] leading-none">
                      {unit.val}
                    </span>
                    <span className="block text-[9.5px] font-bold tracking-widest text-[#CBBBA8] mt-1">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Deal Switcher: 3 Compact Pills on Phone, 3 Rows on Desktop */}
            <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-1 sm:gap-2">
              {FLASH_DEALS.map((item, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`flex items-center justify-center sm:justify-between gap-1 sm:gap-3 px-2 py-1.5 sm:px-3.5 sm:py-2.5 rounded-lg sm:rounded-xl text-left transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#C26518] text-white shadow-sm sm:shadow-md'
                        : 'bg-white/8 hover:bg-white/12 text-[#E7D8C6]'
                    }`}
                  >
                    <div className="flex items-center gap-1 sm:gap-2.5 min-w-0">
                      <span
                        className={`hidden sm:inline text-[11px] font-mono font-bold ${
                          isActive ? 'text-[#FDE68A]' : 'text-[#A69480]'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span className="sm:hidden text-[11.5px] font-bold truncate">
                        {item.shortName}
                      </span>
                      <span className="hidden sm:inline text-[14px] font-bold truncate">
                        {item.name}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[11px] sm:text-[13px] font-extrabold">
                        ₹{item.price}
                      </span>
                      <ArrowRight
                        className={`hidden sm:block w-3.5 h-3.5 transition-transform ${
                          isActive ? 'translate-x-0.5' : 'opacity-50'
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Spotlight Product Showcase (Compact Horizontal on Phone) */}
          <div className="lg:col-span-7 p-3.5 sm:p-8 lg:p-10 flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={deal.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
                className="w-full flex flex-row items-center gap-3.5 sm:gap-8"
              >
                {/* Clean Product Visual */}
                <div className="w-24 h-24 sm:w-64 sm:h-64 rounded-xl sm:rounded-2xl overflow-hidden bg-white border-2 sm:border-4 border-white shadow-[0_14px_30px_rgba(63,44,30,0.12)] shrink-0">
                  <img
                    src={deal.image}
                    alt={deal.name}
                    style={{ objectPosition: deal.objectPos }}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Spotlight Details */}
                <div className="flex-1 min-w-0 text-left">
                  <div className="inline-flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-[11.5px] font-bold uppercase tracking-wider text-[#C26518]">
                    <span>{deal.off}</span>
                    <span className="text-[#CBBBA8]">•</span>
                    <span className="text-[#6F5A4C]">{deal.weight}</span>
                  </div>

                  <h3 className="mt-0.5 sm:mt-1.5 text-[16px] sm:text-[30px] font-extrabold text-[#3F2C1E] leading-tight truncate">
                    {deal.name}
                  </h3>

                  <p className="hidden sm:block mt-1.5 text-[14.5px] text-[#564031]">
                    {deal.note}
                  </p>

                  <div className="mt-1 sm:mt-4 flex items-baseline gap-2 sm:gap-2.5">
                    <span className="text-[20px] sm:text-[34px] font-extrabold text-[#B45309] leading-none">
                      ₹{deal.price}
                    </span>
                    <span className="text-[12px] sm:text-[15px] text-[#8C7768] line-through font-semibold">
                      ₹{deal.mrp}
                    </span>
                  </div>

                  {/* Minimal Stock Progress + CTA */}
                  <div className="mt-2 sm:mt-4 flex sm:block items-center justify-between gap-2.5">
                    <div className="flex-1 max-w-xs">
                      <div className="flex items-center justify-between text-[10px] sm:text-[11.5px] font-bold text-[#6F5A4C] mb-1 sm:mb-1.5">
                        <span className="hidden sm:inline">Batch Availability</span>
                        <span className="text-[#B45309]">Only {deal.stockLeft} left</span>
                      </div>
                      <div className="h-1.5 sm:h-2 w-full rounded-full bg-[#E5D8C7] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#3F2C1E] via-[#C26518] to-[#D97706]"
                          style={{ width: `${deal.stockPct}%` }}
                        />
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleGrabDeal}
                      className="sm:mt-5 inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-6 sm:py-3 rounded-lg sm:rounded-xl bg-gradient-to-r from-[#3F2C1E] via-[#6D3F1C] to-[#C26518] hover:brightness-110 text-white text-[11.5px] sm:text-[14px] font-bold shadow-sm active:scale-[0.98] transition-all shrink-0 cursor-pointer"
                    >
                      <ShoppingCart className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      <span className="sm:hidden">Grab</span>
                      <span className="hidden sm:inline">Grab This Deal</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
