import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LuSearch, LuX } from 'react-icons/lu';
import { products } from '../data/products.js';

export default function SearchOverlay({ open, onClose, onAddToBag }) {
  const [query, setQuery] = useState('');
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) => p.name.toLowerCase().includes(q) || p.notes.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[95] bg-cocoa/55 p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.28 }}
            className="mx-auto mt-16 w-full max-w-2xl rounded-[28px] bg-cream p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 rounded-full border border-cocoa/15 bg-white px-5 py-3.5">
              <LuSearch size={19} className="shrink-0 text-cocoa/55" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="LuSearch fragrancesâ€¦"
                className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-cocoa/45"
              />
              <button onClick={onClose} aria-label="Close search" className="rounded-full p-1.5 hover:bg-peach">
                <LuX size={18} />
              </button>
            </div>

            <div className="mt-6 max-h-[50vh] space-y-3 overflow-y-auto">
              {results.length === 0 ? (
                <p className="py-8 text-center text-cocoa/65">No fragrances match â€œ{query}â€.</p>
              ) : (
                results.map((product) => (
                  <div key={product.id} className="flex items-center gap-4 rounded-3xl bg-white p-3.5 shadow-sm">
                    <img src={product.image} alt={product.name} className="h-16 w-16 rounded-2xl object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="font-serif text-lg font-bold leading-tight">{product.name}</p>
                      <p className="text-sm text-cocoa/60">{product.notes}</p>
                    </div>
                    <p className="font-semibold">${product.price}</p>
                    <button
                      className="btn-filled shrink-0 !px-5 !py-2.5"
                      onClick={() => {
                        onAddToBag(product);
                        onClose();
                      }}
                    >
                      Add
                    </button>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
