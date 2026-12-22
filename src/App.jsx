import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LuCircleCheck } from 'react-icons/lu';
import Loader from './components/Loader.jsx';
import TopBar from './components/TopBar.jsx';
import Hero from './components/Hero.jsx';
import Categories from './components/Categories.jsx';
import Bestsellers from './components/Bestsellers.jsx';
import QuizSection from './components/QuizSection.jsx';
import BrandStory from './components/BrandStory.jsx';
import Layering from './components/Layering.jsx';
import Reviews from './components/Reviews.jsx';
import Newsletter from './components/Newsletter.jsx';
import Footer from './components/Footer.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import QuizModal from './components/QuizModal.jsx';
import SearchOverlay from './components/SearchOverlay.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import { products } from './data/products.js';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState({});
  const [wishlist, setWishlist] = useState(new Set());
  const [cartOpen, setCartOpen] = useState(false);
  const [quizOpen, setQuizOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const previousScrollRestoration =
      'scrollRestoration' in window.history ? window.history.scrollRestoration : undefined;

    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    const timer = setTimeout(() => setLoading(false), 4000);

    return () => {
      clearTimeout(timer);
      if ('scrollRestoration' in window.history && previousScrollRestoration) {
        window.history.scrollRestoration = previousScrollRestoration;
      }
    };
  }, []);

  useEffect(() => {
    if (loading) return undefined;

    const scrollToHero = () => {
      document.getElementById('home')?.scrollIntoView({ block: 'start', behavior: 'auto' });
    };

    // Wait for the loader exit animation and browser scroll restoration to finish.
    const timer = window.setTimeout(scrollToHero, 750);
    return () => window.clearTimeout(timer);
  }, [loading]);

  const cartItems = useMemo(
    () =>
      Object.entries(cart)
        .map(([id, qty]) => ({ ...products.find((p) => p.id === id), qty }))
        .filter((item) => item.qty > 0),
    [cart]
  );
  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 2600);
  };

  const addToBag = (product) => {
    setCart((prev) => ({ ...prev, [product.id]: (prev[product.id] || 0) + 1 }));
    showToast(`${product.name} added to your bag`);
  };

  const changeQty = (id, delta) => {
    setCart((prev) => {
      const next = { ...prev, [id]: Math.max(0, (prev[id] || 0) + delta) };
      if (next[id] === 0) delete next[id];
      return next;
    });
  };

  const removeItem = (id) => {
    setCart((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const toggleWishlist = (id) => {
    setWishlist((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-white">
      <AnimatePresence>
        {loading && <Loader duration={4000} />}
      </AnimatePresence>
      <TopBar cartCount={cartCount} onCartOpen={() => setCartOpen(true)} onSearchOpen={() => setSearchOpen(true)} />
      <main>
        <Hero onQuizOpen={() => setQuizOpen(true)} />
        <Categories />
        <Bestsellers wishlist={wishlist} onToggleWishlist={toggleWishlist} onAddToBag={addToBag} />
        <QuizSection onQuizOpen={() => setQuizOpen(true)} />
        <BrandStory />
        <Layering />
        <Reviews />
        <Newsletter />
      </main>
      <Footer />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onChangeQty={changeQty}
        onRemove={removeItem}
      />
      <QuizModal open={quizOpen} onClose={() => setQuizOpen(false)} onAddToBag={addToBag} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} onAddToBag={addToBag} />
      <ScrollToTop />

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            className="fixed bottom-6 left-1/2 z-[110] flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-cocoa px-6 py-3.5 text-sm font-medium text-white shadow-2xl"
          >
            <LuCircleCheck size={17} className="text-tan" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
