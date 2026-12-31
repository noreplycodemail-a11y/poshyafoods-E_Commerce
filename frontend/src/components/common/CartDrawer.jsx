import { AnimatePresence, motion } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';

const FREE_SHIPPING_THRESHOLD = 499;

export default function CartDrawer({
  open,
  onClose,
  items = [],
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
            className="fixed inset-0 z-50 bg-[#3F2C1E]/40 backdrop-blur-[2px]"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-white shadow-2xl flex flex-col"
          >
            <div className="px-5 py-4 border-b border-[#ECEFF3] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#3F2C1E]" />
                <h3 className="text-[17px] font-extrabold text-[#3F2C1E]">
                  Your Cart ({items.reduce((s, i) => s + i.qty, 0)})
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close cart"
                className="w-8 h-8 rounded-full hover:bg-[#F7F8FA] flex items-center justify-center text-[#6F5A4C] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-5 py-3 bg-[#F7F3EC] border-b border-[#E2D6C7]">
              <p className="text-[12.5px] font-semibold text-[#3F2C1E]">
                {remaining === 0
                  ? 'You unlocked Free Pan-India Shipping!'
                  : `Add ₹${remaining} more for Free Shipping`}
              </p>
              <div className="mt-1.5 h-1.5 rounded-full bg-[#E2D6C7] overflow-hidden">
                <div
                  className="h-full bg-[#3F2C1E] transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <ShoppingBag className="w-12 h-12 text-[#DCE2E8] mb-3" />
                  <p className="text-[15px] font-bold text-[#3F2C1E]">Your cart is empty</p>
                  <p className="text-[13px] text-[#6F5A4C] mt-1">
                    Add dips, lavash, or crispy sticks to get started.
                  </p>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={`${item.id}-${item.weight}`}
                    className="flex gap-3.5 p-3 rounded-lg border border-[#ECEFF3] bg-[#FAFBFC]"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 rounded-md object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-[14px] font-bold text-[#3F2C1E] truncate">{item.name}</h4>
                      <p className="text-[12px] text-[#6F5A4C]">{item.weight}</p>
                      <div className="mt-2 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#DCE2E8] rounded-md bg-white">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, item.weight, -1)}
                            className="p-1.5 text-[#564031] hover:text-[#3F2C1E] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2.5 text-[12.5px] font-bold">{item.qty}</span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, item.weight, 1)}
                            className="p-1.5 text-[#564031] hover:text-[#3F2C1E] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <span className="text-[14px] font-extrabold text-[#3F2C1E]">
                          ₹{item.price * item.qty}
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemove(item.id, item.weight)}
                      aria-label={`Remove ${item.name}`}
                      className="text-[#8C7768] hover:text-[#C92A2A] self-start cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-5 border-t border-[#ECEFF3] bg-white space-y-3">
                <div className="flex items-center justify-between text-[15px] font-extrabold text-[#3F2C1E]">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                <a
                  // href={`https://wa.me/919892460926?text=${encodeURIComponent(
                  //   `Hi Poshya Foods! I would like to order:\n${items
                  //     .map((i) => `- ${i.name} (${i.weight}) x ${i.qty} = ₹${i.price * i.qty}`)
                  //     .join('\n')}\nTotal: ₹${subtotal}`,
                  // )}`}
                  // target="_blank"
                  // rel="noreferrer"
                  className="w-full py-3 rounded-lg bg-[#3F2C1E] hover:bg-[#2A1C12] text-white font-semibold text-[14px] flex items-center justify-center gap-2 transition-colors"
                >
                  <span>CheckOut</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
