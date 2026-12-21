import { AnimatePresence, motion } from 'framer-motion';
import { LuMinus, LuPlus, LuShoppingBag, LuTrash2, LuTruck, LuX } from 'react-icons/lu';

export default function CartDrawer({ open, items, onClose, onChangeQty, onRemove }) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const remaining = Math.max(0, 75 - subtotal);
  const progress = Math.min(100, (subtotal / 75) * 100);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-cocoa/50"
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-y-0 right-0 z-[90] flex w-[90%] max-w-md flex-col bg-cream shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-cocoa/10 p-6">
              <h3 className="flex items-center gap-2 font-serif text-2xl font-bold">
                <LuShoppingBag size={21} /> Your Bag
              </h3>
              <button className="rounded-full p-2 hover:bg-peach" onClick={onClose} aria-label="Close bag">
                <LuX size={20} />
              </button>
            </div>

            <div className="border-b border-cocoa/10 p-6">
              <p className="flex items-center gap-2 text-sm font-medium">
                <LuTruck size={16} className="text-tan" />
                {remaining > 0
                  ? `Add $${remaining} more for complimentary shipping`
                  : 'You have complimentary shipping'}
              </p>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-peach">
                <div className="h-full rounded-full bg-tan transition-all duration-500" style={{ width: `${progress}%` }} />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <LuShoppingBag size={40} className="text-cocoa/30" />
                  <p className="mt-4 font-serif text-xl font-bold">Your bag is empty</p>
                  <p className="mt-2 text-sm text-cocoa/65">Add a fragrance and it will appear here.</p>
                  <a href="#bestsellers" onClick={onClose} className="btn-filled mt-6">
                    Shop Bestsellers
                  </a>
                </div>
              ) : (
                <div className="space-y-5">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-4 rounded-3xl bg-white p-4 shadow-sm">
                      <img src={item.image} alt={item.name} className="h-24 w-20 rounded-2xl object-cover" />
                      <div className="flex flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-serif text-lg font-bold leading-tight">{item.name}</p>
                            <p className="mt-0.5 text-xs text-cocoa/60">{item.notes}</p>
                          </div>
                          <button
                            onClick={() => onRemove(item.id)}
                            aria-label={`Remove ${item.name}`}
                            className="rounded-full p-1.5 text-cocoa/55 transition hover:bg-peach hover:text-red-600"
                          >
                            <LuTrash2 size={16} />
                          </button>
                        </div>
                        <div className="mt-auto flex items-center justify-between pt-3">
                          <div className="flex items-center gap-3 rounded-full border border-cocoa/15 px-2 py-1">
                            <button onClick={() => onChangeQty(item.id, -1)} aria-label="Decrease quantity" className="p-1">
                              <LuMinus size={14} />
                            </button>
                            <span className="min-w-4 text-center text-sm font-semibold">{item.qty}</span>
                            <button onClick={() => onChangeQty(item.id, 1)} aria-label="Increase quantity" className="p-1">
                              <LuPlus size={14} />
                            </button>
                          </div>
                          <p className="font-semibold">${item.price * item.qty}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-cocoa/10 p-6">
                <div className="flex items-center justify-between text-base">
                  <span className="font-medium">Subtotal</span>
                  <span className="font-serif text-2xl font-bold">${subtotal}</span>
                </div>
                <p className="mt-1 text-xs text-cocoa/60">Shipping and taxes calculated at checkout.</p>
                <button className="btn-filled mt-5 w-full">Checkout</button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
