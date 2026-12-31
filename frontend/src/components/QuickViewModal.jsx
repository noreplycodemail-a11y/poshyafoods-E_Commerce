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
  const [weight, setWeight] = useState(initialWeight || '250g');

  useEffect(() => {
    if (initialWeight) setWeight(initialWeight);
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
            className="absolute inset-0 bg-[#1A261E]/45 backdrop-blur-[3px]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-2xl bg-[#FAF8F3] rounded-xl border border-[#E6DFD1] shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close quick view"
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 border border-[#E6DFD1] flex items-center justify-center text-[#2D3A31] hover:text-[#1A261E] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="bg-[#F2EADD] flex items-center justify-center p-6">
              <img
                src={product.image}
                alt={product.name}
                className="w-full max-h-[260px] object-contain"
              />
            </div>

            <div className="p-6 sm:p-7 flex flex-col justify-between bg-white">
              <div>
                <div className="flex items-center gap-2 text-[12px] font-semibold text-[#2563EB]">
                  <span>{product.format}</span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1 text-[#0C1B22]">
                    <Star className="w-3.5 h-3.5 fill-[#F5B041] text-[#F5B041]" />
                    {product.rating.toFixed(1)} ({product.reviews})
                  </span>
                </div>

                <h3 className="text-[22px] font-extrabold text-[#0C1B22] mt-1.5">
                  {product.name}
                </h3>

                <p className="text-[20px] font-extrabold text-[#2563EB] mt-2">
                  ₹{product.price}
                </p>

                <p className="text-[13.5px] text-[#5C676E] leading-relaxed mt-3">
                  {product.description}
                </p>

                <div className="mt-5">
                  <span className="text-[12px] font-bold uppercase tracking-wider text-[#5C676E]">
                    Pack Size
                  </span>
                  <div className="flex items-center gap-2 mt-2">
                    {product.weights.map((w) => (
                      <button
                        key={w}
                        type="button"
                        onClick={() => setWeight(w)}
                        className={`px-3.5 py-1.5 rounded-md text-[12.5px] font-semibold border transition-colors cursor-pointer ${
                          weight === w
                            ? 'bg-[#2563EB] text-white border-[#2563EB]'
                            : 'bg-[#F8F9FA] text-[#3B4850] border-[#E3E7EE] hover:border-[#2563EB]'
                        }`}
                      >
                        {w}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#ECEFF3] space-y-3">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      onAddToCart(product, weight);
                      onClose();
                    }}
                    className="flex-1 py-3 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[14px] font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleWishlist(product.id)}
                    aria-label="Toggle wishlist"
                    className="w-11 h-11 rounded-full border border-[#DED7C8] flex items-center justify-center text-[#3C4A40] hover:border-[#C92A2A] hover:text-[#C92A2A] cursor-pointer"
                  >
                    <Heart
                      className={`w-4 h-4 ${isWished ? 'fill-[#C92A2A] text-[#C92A2A]' : ''}`}
                    />
                  </button>
                </div>

                <div className="flex items-center gap-1.5 text-[11.5px] text-[#5B675E]">
                  <ShieldCheck className="w-4 h-4 text-[#1E5631]" />
                  <span>100% Pure • Zero Added Preservatives</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
