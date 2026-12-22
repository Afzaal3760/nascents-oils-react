import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LuChevronDown, LuMenu, LuSearch, LuShoppingBag, LuTruck, LuUser, LuX } from 'react-icons/lu';

const nav = [
  { label: 'Home', href: '#home', active: true },
  { label: 'Shop', href: '#bestsellers', dropdown: ['Shop All', 'Bestsellers', 'Body Oils', 'Body Mists'] },
  { label: 'Collections', href: '#categories', dropdown: ['Signature Fragrances', 'Gift Sets', 'New Arrivals'] },
  { label: 'Discover', href: '#quiz', dropdown: ['Scent Quiz', 'Fragrance Layering', 'Customer Reviews'] },
  { label: 'Gift Sets', href: '#categories' },
  { label: 'Our Story', href: '#story' },
];

export default function TopBar({ cartCount, onCartOpen, onSearchOpen }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDrop, setOpenDrop] = useState(null);

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[70] h-[37px] bg-cocoa text-white">
        <div className="container-x flex h-full items-center justify-center gap-4 text-center">
          <span className="hidden h-px w-16 bg-tan/70 sm:block" />
          <p className="flex items-center gap-2 sm:text-[11px] text-[10px] font-medium tracking-[0.08em] sm:text-xs">
            <LuTruck size={15} className="shrink-0 text-tan" />
            Complimentary Shipping on Orders Above $75
          </p>
          <span className="hidden h-px w-16 bg-tan/70 sm:block" />
        </div>
      </div>
      <div aria-hidden="true" className="h-[37px]" />

      <header className="sticky top-[37px] z-[60] bg-cream/95 shadow-[0_6px_24px_rgba(54,26,13,0.08)] backdrop-blur">
        <div className="container-x flex items-center justify-between gap-4 py-4">
            <a href="#home" className="font-serif sm:text-[22px] text-[20px] font-semibold leading-none sm:text-[26px]">
              NaScents Oils<sup className="text-xs font-semibold">®</sup>
            </a>

            <nav className="hidden items-center gap-8 lg:flex">
              {nav.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDrop(item.label)}
                  onMouseLeave={() => setOpenDrop(null)}
                >
                  <a
                    href={item.href}
                    className={`flex items-center gap-1 text-sm font-semibold transition hover:text-tan ${
                      item.active ? 'border-b-2 border-cocoa pb-1' : ''
                    }`}
                  >
                    {item.label}
                    {item.dropdown && <LuChevronDown size={14} />}
                  </a>
                  <AnimatePresence>
                    {item.dropdown && openDrop === item.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.18 }}
                        className="absolute left-1/2 top-full z-50 mt-3 w-52 -translate-x-1/2 rounded-2xl bg-white p-2 shadow-[0_24px_50px_rgba(54,26,13,0.16)] ring-1 ring-cocoa/5"
                      >
                        {item.dropdown.map((sub) => (
                          <a
                            key={sub}
                            href={item.href}
                            className="block rounded-xl px-4 py-2.5 text-sm transition hover:bg-cream"
                          >
                            {sub}
                          </a>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </nav>

            <div className="hidden items-center gap-1 sm:gap-2 lg:flex">
              <button className="rounded-full p-2 transition hover:bg-peach" onClick={onSearchOpen} aria-label="LuSearch">
                <LuSearch size={20} />
              </button>
              <button className="hidden rounded-full p-2 transition hover:bg-peach sm:block" aria-label="Account">
                <LuUser size={20} />
              </button>
              <button className="relative rounded-full p-2 transition hover:bg-peach" onClick={onCartOpen} aria-label="Open bag">
                <LuShoppingBag size={20} />
                <span className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-cocoa px-1 text-[10px] font-bold text-white">
                    {cartCount}
                  </span>
              </button>
            </div>

            <button
              className="ml-auto rounded-full p-2 transition hover:bg-peach lg:hidden"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              <LuMenu size={22} />
            </button>
        </div>
      </header>

      {/* Mobile menu drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[80] bg-cocoa/50"
              onClick={() => setMenuOpen(false)}
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.28 }}
              className="fixed inset-y-0 left-0 z-[90] flex w-[82%] max-w-xs flex-col bg-cream p-6 shadow-2xl"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="font-serif text-xl font-bold">NaScents Oils®</span>
                <button className="rounded-full p-2 hover:bg-peach" onClick={() => setMenuOpen(false)} aria-label="Close menu">
                  <LuX size={20} />
                </button>
              </div>
              <nav className="flex flex-col gap-1">
                {nav.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-xl px-4 py-3 font-medium transition hover:bg-peach"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
              <div className="mt-auto flex items-center justify-around border-t border-cocoa/10 pt-5">
                <button
                  className="rounded-full p-3 transition hover:bg-peach"
                  onClick={() => {
                    setMenuOpen(false);
                    onSearchOpen();
                  }}
                  aria-label="Search"
                >
                  <LuSearch size={21} />
                </button>
                <button className="rounded-full p-3 transition hover:bg-peach" aria-label="Account">
                  <LuUser size={21} />
                </button>
                <button
                  className="relative rounded-full p-3 transition hover:bg-peach"
                  onClick={() => {
                    setMenuOpen(false);
                    onCartOpen();
                  }}
                  aria-label="Open bag"
                >
                  <LuShoppingBag size={21} />
                  <span className="absolute right-1 top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-cocoa px-1 text-[10px] font-bold text-white">
                    {cartCount}
                  </span>
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
