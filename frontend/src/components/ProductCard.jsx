import { motion } from 'framer-motion';
import { Eye, ShoppingCart, Heart } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function ProductCard({ product, index = 0 }) {
  const {
    selectedWeights,
    wishlist,
    toggleWishlist,
    addToCart,
    setQuickViewProduct,
  } = useStore();

  const activeWeight = selectedWeights[product.id];
  const isWished = wishlist.includes(product.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.2) }}
      onClick={() => setQuickViewProduct(product)}
      className="group min-w-0 w-full h-full rounded-lg bg-white border border-[#E8ECEF] overflow-hidden hover:-translate-y-1.5 hover:border-[#2563EB]/65 hover:shadow-[0_18px_38px_rgba(37,99,235,0.13)] transition-all duration-300 cursor-pointer"
    >
      {/* Clean Uncluttered Image Container — Proportional height scales with wider 1440px cards */}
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

        {/* Subtle Shimmer Sweep on Hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent"
        />

        {/* Hover-Only Circular Action Trio */}
        <div className="absolute inset-0 flex items-center justify-center gap-1.5 sm:gap-3 bg-[#0C1B22]/15 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setQuickViewProduct(product);
            }}
            aria-label={`Quick view ${product.name}`}
            className="w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-white text-[#0C1B22] shadow-[0_8px_20px_rgba(12,27,34,0.16)] flex items-center justify-center translate-y-2 group-hover:translate-y-0 hover:bg-[#2563EB] hover:text-white hover:scale-110 transition-all duration-200 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 sm:w-[18px] sm:h-[18px]" strokeWidth={1.8} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product, activeWeight);
            }}
            aria-label={`Add ${product.name} to cart`}
            className="w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-white text-[#0C1B22] shadow-[0_8px_20px_rgba(12,27,34,0.16)] flex items-center justify-center translate-y-2 group-hover:translate-y-0 hover:bg-[#2563EB] hover:text-white hover:scale-110 transition-all duration-200 delay-[35ms] cursor-pointer"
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
                : 'text-[#0C1B22] hover:bg-[#2563EB] hover:text-white'
            }`}
          >
            <Heart
              className={`w-3.5 h-3.5 sm:w-[18px] sm:h-[18px] ${isWished ? 'fill-[#C92A2A]' : ''}`}
              strokeWidth={1.8}
            />
          </button>
        </div>
      </div>

      {/* Minimalist Centered Name & Price */}
      <div className="min-w-0 py-2.5 px-2 sm:py-4 sm:px-3.5 text-center">
        <h3 className="text-[13px] sm:text-[15px] font-bold text-[#0C1B22] group-hover:text-[#2563EB] truncate transition-colors">
          {product.name}
        </h3>
        <p className="text-[13.5px] sm:text-[16px] font-extrabold text-[#2563EB] mt-0.5 sm:mt-1">
          ₹{product.price}
        </p>
      </div>
    </motion.div>
  );
}
