import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Utensils } from 'lucide-react';
import ProductCard from './ProductCard';

const ITEMS_PER_VIEW = 4;

export default function OurProducts({ products = [], pairings = [] }) {
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);

  const totalPages = Math.max(1, Math.ceil(products.length / ITEMS_PER_VIEW));
  const safePage = page % totalPages;

  useEffect(() => {
    if (paused || totalPages <= 1) return;
    const timer = setInterval(() => {
      setDirection(1);
      setPage((prev) => (prev + 1) % totalPages);
    }, 5200);
    return () => clearInterval(timer);
  }, [paused, totalPages]);

  const currentItems = products.slice(
    safePage * ITEMS_PER_VIEW,
    safePage * ITEMS_PER_VIEW + ITEMS_PER_VIEW,
  );

  const handlePrev = () => {
    setDirection(-1);
    setPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const handleNext = () => {
    setDirection(1);
    setPage((prev) => (prev + 1) % totalPages);
  };

  return (
    <section id="featured" className="w-full py-7 sm:py-14">
      <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between gap-4 mb-4 sm:mb-9">
          <h2 className="text-[20px] sm:text-[34px] font-extrabold text-[#0C1B22] tracking-tight">
            Our Products
          </h2>

          {totalPages > 1 && (
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous products"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#DCE2E8] bg-white hover:bg-[#2563EB] hover:border-[#2563EB] text-[#0C1B22] hover:text-white flex items-center justify-center transition-all cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next products"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#DCE2E8] bg-white hover:bg-[#2563EB] hover:border-[#2563EB] text-[#0C1B22] hover:text-white flex items-center justify-center transition-all cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        <div
          className="relative overflow-hidden py-1 sm:py-2"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <AnimatePresence initial={false} mode="wait">
            <motion.div
              key={safePage}
              initial={{ opacity: 0, x: direction * 44 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -44 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6"
            >
              {currentItems.map((product, idx) => (
                <ProductCard key={product.id} product={product} index={idx} />
              ))}
            </motion.div>
          </AnimatePresence>

          {totalPages > 1 && (
            <div className="mt-4 sm:mt-7 flex items-center justify-center gap-2">
              {Array.from({ length: totalPages }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setDirection(idx > safePage ? 1 : -1);
                    setPage(idx);
                  }}
                  aria-label={`Product page ${idx + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === safePage
                      ? 'w-7 bg-[#2563EB]'
                      : 'w-2 bg-[#DCE2E8] hover:bg-[#2563EB]/60'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Full-Width Edge-to-Edge Pairing Marquee Strip */}
      {pairings.length > 0 && (
        <div className="mt-7 sm:mt-12 w-full bg-[#EFF6FF] border-y border-[#BFDBFE] py-2 sm:py-3.5 overflow-hidden">
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
            className="flex items-center gap-2.5 sm:gap-4 whitespace-nowrap w-max"
          >
            {[...pairings, ...pairings].map((pair, i) => (
              <div
                key={i}
                className="inline-flex items-center gap-1.5 sm:gap-2.5 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-white border border-[#BFDBFE] shadow-[0_2px_8px_rgba(37,99,235,0.06)] text-[11px] sm:text-[13px]"
              >
                <Utensils className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#2563EB] shrink-0" />
                <span className="font-bold text-[#0C1B22]">{pair.dip}</span>
                <span className="text-[#2563EB] font-extrabold">×</span>
                <span className="font-medium text-[#5C676E]">{pair.snack}</span>
              </div>
            ))}
          </motion.div>
        </div>
      )}
    </section>
  );
}
