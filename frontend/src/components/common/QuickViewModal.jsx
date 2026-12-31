import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Star, ShoppingCart, Heart, ShieldCheck } from 'lucide-react';

export default function QuickViewModal({
  product,
  initialWeight,
  isWished,
  onClose,
  onAddToCart,
  onToggleWishlist,
}) {
  const [weight, setWeight] = useState(initialWeight || '180g');

  useEffect(() => {
    if (product) setWeight(initialWeight || product.weights?.[0] || '180g');
  }, [initialWeight, product]);

  return (
    <AnimatePresence>
      {product && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0C1B22]/45 backdrop-blur-[3px]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            className="relative z-10 w-full max-w-2xl rounded-2xl bg-white shadow-2xl overflow-hidden grid grid-cols-1 sm:grid-cols-2"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close quick view"
              className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-white/90 hover:bg-white shadow flex items-center justify-center text-[#0C1B22] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="aspect-square bg-[#F7F3EC]">
              <img
                src={product.image}
                alt={product.name}
                style={{
                  objectPosition: product.category === 'Dips & Hummus' ? '50% 76%' : '50% 25%',
                }}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 flex flex-col justify-between">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#EFF6FF] text-[#1E40AF] text-[11px] font-bold uppercase tracking-wide">
                  {product.category}
                </span>
                <h3 className="mt-2 text-[22px] font-extrabold text-[#0C1B22]">{product.name}</h3>
                <div className="mt-1.5 flex items-center gap-2 text-[13px] text-[#5C676E]">
                  <Star className="w-4 h-4 text-[#2563EB] fill-[#2563EB]" />
                  <span className="font-bold text-[#0C1B22]">{product.rating}</span>
                  <span>({product.reviews} reviews)</span>
                </div>

                <p className="mt-3 text-[22px] font-extrabold text-[#2563EB]">₹{product.price}</p>
                <p className="mt-2 text-[13.5px] text-[#5C676E] leading-relaxed">
                  {product.description}
                </p>

                <div className="mt-4">
                  <p className="text-[12px] font-bold text-[#0C1B22] mb-2">Pack Size</p>
                  <div className="flex flex-wrap gap-2">
                    {(product.weights || ['180g', '350g']).map((w) => (
                      <button
                        key={w}
                        type="button"
                        onClick={() => setWeight(w)}
                        className={`px-3 py-1.5 rounded-lg text-[12.5px] font-semibold border transition-colors cursor-pointer ${
                          weight === w
                            ? 'bg-[#2563EB] border-[#2563EB] text-white'
                            : 'bg-white border-[#DCE2E8] text-[#3B4850] hover:border-[#2563EB]'
                        }`}
                      >
                        {w}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-2.5">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onAddToCart(product, weight);
                      onClose();
                    }}
                    className="flex-1 py-2.5 px-4 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[13.5px] font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleWishlist(product.id)}
                    aria-label="Toggle wishlist"
                    className={`w-10 h-10 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
                      isWished
                        ? 'border-[#C92A2A] text-[#C92A2A] bg-red-50'
                        : 'border-[#DCE2E8] text-[#3B4850] hover:border-[#2563EB]'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isWished ? 'fill-[#C92A2A]' : ''}`} />
                  </button>
                </div>

                <p className="flex items-center gap-1.5 text-[11.5px] text-[#5C676E]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>100% Vegetarian • Zero Preservatives • Small-Batch</span>
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
