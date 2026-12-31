import { AnimatePresence, motion } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';

const FREE_SHIPPING_THRESHOLD = 499;

export default function CartDrawer({
  open,
  onClose,
  items,
  onUpdateQty,
  onRemove,
}) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[#1A261E]/40 backdrop-blur-[2px]"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-white shadow-2xl flex flex-col border-l border-[#E6EAEF]"
          >
            {/* Header */}
            <div className="px-6 py-4 bg-white border-b border-[#ECEFF3] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#2563EB]" />
                <h2 className="text-[17px] font-bold text-[#0C1B22]">
                  Your Pantry Cart ({items.reduce((s, i) => s + i.qty, 0)})
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-[#F7F8FA] text-[#5C676E] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Shipping Progress */}
            <div className="px-6 py-3.5 bg-[#EFF6FF] border-b border-[#BFDBFE]">
              <p className="text-[12.5px] font-semibold text-[#1E40AF]">
                {remaining === 0
                  ? 'You unlocked FREE Pan-India Delivery!'
                  : `Add ₹${remaining} more for FREE Delivery`}
              </p>
              <div className="mt-2 h-1.5 w-full rounded-full bg-white overflow-hidden">
                <div
                  className="h-full bg-[#2563EB] rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-14 h-14 rounded-full bg-[#EFECE3] flex items-center justify-center mb-3 text-[#647067]">
                    <ShoppingBag className="w-6 h-6" />
                  </div>
                  <p className="text-[15px] font-bold text-[#1A261E]">Your cart is empty</p>
                  <p className="text-[13px] text-[#647067] mt-1 max-w-[240px]">
                    Add small-batch spreads or matte pouches to get started.
                  </p>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={`${item.id}-${item.weight}`}
                    className="p-3.5 rounded-2xl bg-white border border-[#EAE4D7] flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-[14px] font-bold text-[#1A261E] truncate">
                        {item.name}
                      </p>
                      <p className="text-[12px] text-[#647067]">
                        Pack: {item.weight} • ₹{item.price}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <div className="inline-flex items-center rounded-full border border-[#DED7C8] bg-[#FAF8F3]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, item.weight, -1)}
                          className="p-1.5 text-[#2D3A31] hover:text-[#1E5631] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-2 text-[13px] font-bold text-[#1A261E]">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, item.weight, 1)}
                          className="p-1.5 text-[#2D3A31] hover:text-[#1E5631] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(item.id, item.weight)}
                        className="p-1.5 text-[#8A928B] hover:text-[#C92A2A] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 bg-white border-t border-[#EAE4D7] space-y-3">
                <div className="flex items-center justify-between text-[15px]">
                  <span className="font-medium text-[#5B675E]">Subtotal</span>
                  <span className="font-extrabold text-[#1A261E]">₹{subtotal}</span>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full py-3.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[14.5px] font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
