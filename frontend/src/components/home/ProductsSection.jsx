import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Utensils,
  Eye,
  ShoppingCart,
  Heart,
  X,
} from 'lucide-react';
import QuickViewModal from '../common/QuickViewModal';

import imgPeriPeriHummus from '../../assets/imgs/products/product1.jpeg';
import imgClassicHummus from '../../assets/imgs/products/product2.jpeg';
import imgChipotleDip from '../../assets/imgs/products/product3.jpeg';
import imgNachosCheeseDip from '../../assets/imgs/products/product4.jpeg';
import imgHerbLavash from '../../assets/imgs/products/product9.jpeg';
import imgMultigrainLavash from '../../assets/imgs/products/product10.jpeg';
import imgPizzaStick from '../../assets/imgs/products/product11.jpeg';
import imgChilliFlaxLavash from '../../assets/imgs/products/product12.jpeg';
import imgSoupStick from '../../assets/imgs/products/product13.jpeg';
import imgChilliGarlicSticks from '../../assets/imgs/products/product14.jpeg';
import imgWholeWheatLavash from '../../assets/imgs/products/product16.jpeg';
import imgSuperSeedLavash from '../../assets/imgs/products/product17.jpeg';

export const PRODUCTS = [
  {
    id: 'peri-peri-hummus',
    name: 'Peri Peri Hummus',
    category: 'Dips & Hummus',
    price: 249,
    weights: ['180g', '350g', '875g'],
    rating: 5.0,
    reviews: 184,
    image: imgPeriPeriHummus,
    description: 'Creamy chickpea hummus blended with real peri-peri peppers, herbs, and olive oil.',
  },
  {
    id: 'classic-hummus',
    name: 'Classic Hummus',
    category: 'Dips & Hummus',
    price: 229,
    weights: ['180g', '350g', '875g'],
    rating: 4.9,
    reviews: 219,
    image: imgClassicHummus,
    description: 'Velvety traditional hummus crafted with roasted chickpeas, tahini, lemon, and olive oil.',
  },
  {
    id: 'chipotle-dip',
    name: 'Chipotle Dip',
    category: 'Dips & Hummus',
    price: 199,
    weights: ['180g', '350g', '875g'],
    rating: 4.9,
    reviews: 176,
    image: imgChipotleDip,
    description: 'Smoky roasted chipotle peppers and herbs whipped into a rich, versatile dipping sauce.',
  },
  {
    id: 'nachos-cheese-dip',
    name: 'Nachos Cheese Jalapeno Dip',
    category: 'Dips & Hummus',
    price: 219,
    weights: ['180g', '350g', '875g'],
    rating: 4.8,
    reviews: 162,
    image: imgNachosCheeseDip,
    description: 'Real aged cheese blended with crisp jalapenos — made for nachos, wraps, and fries.',
  },
  {
    id: 'multigrain-lavash',
    name: 'Multigrain Lavash',
    category: 'Lavash',
    price: 159,
    weights: ['150g', '300g', '500g'],
    rating: 4.9,
    reviews: 198,
    image: imgMultigrainLavash,
    description: 'Crisp oven-baked multigrain lavash flatbread crackers topped with toasted seeds.',
  },
  {
    id: 'herb-lavash',
    name: 'Herb Lavash',
    category: 'Lavash',
    price: 149,
    weights: ['150g', '300g', '500g'],
    rating: 4.8,
    reviews: 152,
    image: imgHerbLavash,
    description: 'Fragrant oregano and garden-herb crisp lavash crackers — pairs perfectly with hummus.',
  },
  {
    id: 'whole-wheat-lavash',
    name: 'Whole Wheat Lavash',
    category: 'Lavash',
    price: 149,
    weights: ['150g', '300g', '500g'],
    rating: 4.9,
    reviews: 133,
    image: imgWholeWheatLavash,
    description: 'Wholesome 100% whole-wheat baked lavash strips with light sesame crunch.',
  },
  {
    id: 'super-seed-lavash',
    name: 'Super Seed Lavash',
    category: 'Lavash',
    price: 169,
    weights: ['150g', '300g', '500g'],
    rating: 5.0,
    reviews: 121,
    image: imgSuperSeedLavash,
    description: 'Loaded with flax, sesame, pumpkin, and chia seeds for guilt-free snacking.',
  },
  {
    id: 'chilli-flax-lavash',
    name: 'Chilli Flax Lavash',
    category: 'Lavash',
    price: 159,
    weights: ['150g', '300g', '500g'],
    rating: 4.8,
    reviews: 109,
    image: imgChilliFlaxLavash,
    description: 'Fiery crushed red chilli and roasted flaxseed lavash crackers with bold crunch.',
  },
  {
    id: 'pizza-stick',
    name: 'Pizza Stick',
    category: 'Sticks',
    price: 139,
    weights: ['150g', '300g', '500g'],
    rating: 4.9,
    reviews: 147,
    image: imgPizzaStick,
    description: 'Crunchy baked breadsticks infused with Italian herbs, tomato, and garlic.',
  },
  {
    id: 'soup-stick',
    name: 'Soup Stick',
    category: 'Sticks',
    price: 129,
    weights: ['150g', '300g', '500g'],
    rating: 4.8,
    reviews: 165,
    image: imgSoupStick,
    description: 'Light, golden baked sticks crafted with real flour and extra virgin olive oil.',
  },
  {
    id: 'chilli-garlic-sticks',
    name: 'Chilli Garlic Sticks',
    category: 'Sticks',
    price: 149,
    weights: ['150g', '300g', '500g'],
    rating: 4.9,
    reviews: 118,
    image: imgChilliGarlicSticks,
    description: 'Crispy roasted garlic and red chilli baked sticks — bold evening snack.',
  },
];

const PAIRINGS = [
  { dip: 'Peri Peri Hummus', snack: 'Multigrain Lavash' },
  { dip: 'Chipotle Dip', snack: 'Pizza Stick' },
  { dip: 'Classic Hummus', snack: 'Herb Lavash' },
  { dip: 'Nachos Cheese Dip', snack: 'Super Seed Lavash' },
  { dip: 'Sour Cream Dip', snack: 'Soup Stick' },
  { dip: 'Peri Peri Hummus', snack: 'Chilli Garlic Sticks' },
];

const ITEMS_PER_VIEW = 4;

export default function ProductsSection({
  products = PRODUCTS,
  pairings = PAIRINGS,
}) {
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const [wishlist, setWishlist] = useState([]);
  const [quickView, setQuickView] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    const onQuickView = (e) => {
      if (e.detail) setQuickView(e.detail);
    };
    const onFilterCategory = (e) => {
      setActiveCategory(e.detail || 'All');
      setPage(0);
    };
    window.addEventListener('poshya:quick-view', onQuickView);
    window.addEventListener('poshya:filter-category', onFilterCategory);
    return () => {
      window.removeEventListener('poshya:quick-view', onQuickView);
      window.removeEventListener('poshya:filter-category', onFilterCategory);
    };
  }, []);

  const addToCart = (product, weight) => {
    window.dispatchEvent(
      new CustomEvent('poshya:add-to-cart', { detail: { product, weight } }),
    );
  };

  const toggleWishlist = (id) => {
    setWishlist((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      window.dispatchEvent(new CustomEvent('poshya:wishlist-sync', { detail: { count: next.length } }));
      return next;
    });
  };

  const visibleProducts =
    activeCategory === 'All'
      ? products
      : products.filter((p) => p.category === activeCategory);

  const totalPages = Math.max(1, Math.ceil(visibleProducts.length / ITEMS_PER_VIEW));
  const safePage = page % totalPages;

  useEffect(() => {
    if (paused || totalPages <= 1) return;
    const timer = setInterval(() => {
      setDirection(1);
      setPage((prev) => (prev + 1) % totalPages);
    }, 5200);
    return () => clearInterval(timer);
  }, [paused, totalPages]);

  const startIdx =
    visibleProducts.length <= ITEMS_PER_VIEW
      ? 0
      : Math.min(safePage * ITEMS_PER_VIEW, visibleProducts.length - ITEMS_PER_VIEW);

  const currentItems = visibleProducts.slice(startIdx, startIdx + ITEMS_PER_VIEW);

  const handlePrev = () => {
    setDirection(-1);
    setPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const handleNext = () => {
    setDirection(1);
    setPage((prev) => (prev + 1) % totalPages);
  };

  return (
    <section id="products" className="w-full py-7 sm:py-14 scroll-mt-28">
      <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between gap-4 mb-4 sm:mb-9">
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5">
            <h2 className="text-[20px] sm:text-[34px] font-extrabold text-[#3F2C1E] tracking-tight">
              Our Products
            </h2>
            {activeCategory !== 'All' && (
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All');
                  setPage(0);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7F3EC] border border-[#E2D6C7] hover:border-[#C26518] text-[11.5px] sm:text-[12.5px] font-bold text-[#3F2C1E] transition-colors cursor-pointer"
              >
                <span>{activeCategory}</span>
                <X className="w-3.5 h-3.5 text-[#C26518]" />
              </button>
            )}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous products"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#DCE2E8] bg-white hover:bg-[#3F2C1E] hover:border-[#3F2C1E] text-[#3F2C1E] hover:text-white flex items-center justify-center transition-all cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next products"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#DCE2E8] bg-white hover:bg-[#3F2C1E] hover:border-[#3F2C1E] text-[#3F2C1E] hover:text-white flex items-center justify-center transition-all cursor-pointer"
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
              {currentItems.map((product, idx) => {
                const isWished = wishlist.includes(product.id);
                return (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: Math.min(idx * 0.04, 0.2) }}
                    onClick={() => setQuickView(product)}
                    className="group min-w-0 w-full h-full rounded-lg bg-white border border-[#E8ECEF] overflow-hidden hover:-translate-y-1.5 hover:border-[#3F2C1E]/65 hover:shadow-[0_18px_38px_rgba(63,44,30,0.13)] transition-all duration-300 cursor-pointer"
                  >
                    <div className="relative aspect-square sm:aspect-[10/11] bg-[#F7F3EC] overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        style={{
                          objectPosition:
                            product.category === 'Dips & Hummus' ? '50% 76%' : '50% 25%',
                        }}
                        className="w-full h-full object-cover group-hover:scale-[1.06] transition-transform duration-500 ease-out"
                      />

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                      />

                      {/* Hover Quick Actions */}
                      <div className="absolute inset-0 flex items-center justify-center gap-1.5 sm:gap-3 bg-[#3F2C1E]/15 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setQuickView(product);
                          }}
                          aria-label={`Quick view ${product.name}`}
                          className="w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-white text-[#3F2C1E] shadow-[0_8px_20px_rgba(12,27,34,0.16)] flex items-center justify-center translate-y-2 group-hover:translate-y-0 hover:bg-[#3F2C1E] hover:text-white hover:scale-110 transition-all duration-200 cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5 sm:w-[18px] sm:h-[18px]" strokeWidth={1.8} />
                        </button>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            addToCart(product);
                          }}
                          aria-label={`Add ${product.name} to cart`}
                          className="w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-white text-[#3F2C1E] shadow-[0_8px_20px_rgba(12,27,34,0.16)] flex items-center justify-center translate-y-2 group-hover:translate-y-0 hover:bg-[#3F2C1E] hover:text-white hover:scale-110 transition-all duration-200 delay-[35ms] cursor-pointer"
                        >
                          <ShoppingCart className="w-3.5 h-3.5 sm:w-[18px] sm:h-[18px]" strokeWidth={1.8} />
                        </button>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleWishlist(product.id);
                          }}
                          aria-label={`Save ${product.name} to wishlist`}
                          className={`w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-white shadow-[0_8px_20px_rgba(12,27,34,0.16)] flex items-center justify-center translate-y-2 group-hover:translate-y-0 hover:scale-110 transition-all duration-200 delay-[70ms] cursor-pointer ${
                            isWished
                              ? 'text-[#C92A2A]'
                              : 'text-[#3F2C1E] hover:bg-[#3F2C1E] hover:text-white'
                          }`}
                        >
                          <Heart
                            className={`w-3.5 h-3.5 sm:w-[18px] sm:h-[18px] ${
                              isWished ? 'fill-[#C92A2A]' : ''
                            }`}
                            strokeWidth={1.8}
                          />
                        </button>
                      </div>
                    </div>

                    <div className="min-w-0 py-2.5 px-2 sm:py-4 sm:px-3.5 text-center">
                      <h3 className="text-[13px] sm:text-[15px] font-bold text-[#3F2C1E] group-hover:text-[#B45309] truncate transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-[13.5px] sm:text-[16px] font-extrabold text-[#B45309] mt-0.5 sm:mt-1">
                        ₹{product.price}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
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
                    idx === safePage ? 'w-7 bg-[#C26518]' : 'w-2 bg-[#DCE2E8] hover:bg-[#C26518]/60'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Full-Width Pairing Marquee Strip */}
      {pairings.length > 0 && (
        <div className="mt-7 sm:mt-12 w-full bg-[#F7F3EC] border-y border-[#E2D6C7] py-2 sm:py-3.5 overflow-hidden">
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
            className="flex items-center gap-2.5 sm:gap-4 whitespace-nowrap w-max"
          >
            {[...pairings, ...pairings].map((pair, i) => (
              <div
                key={i}
                className="inline-flex items-center gap-1.5 sm:gap-2.5 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-white border border-[#E2D6C7] shadow-[0_2px_8px_rgba(63,44,30,0.06)] text-[11px] sm:text-[13px]"
              >
                <Utensils className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#C26518] shrink-0" />
                <span className="font-bold text-[#3F2C1E]">{pair.dip}</span>
                <span className="text-[#C26518] font-extrabold">×</span>
                <span className="font-medium text-[#6F5A4C]">{pair.snack}</span>
              </div>
            ))}
          </motion.div>
        </div>
      )}

      <QuickViewModal
        product={quickView}
        initialWeight={quickView?.weights?.[0]}
        isWished={quickView ? wishlist.includes(quickView.id) : false}
        onClose={() => setQuickView(null)}
        onAddToCart={addToCart}
        onToggleWishlist={toggleWishlist}
      />
    </section>
  );
}
