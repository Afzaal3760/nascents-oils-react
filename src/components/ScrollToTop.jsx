import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LuArrowUp } from 'react-icons/lu';

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={handleClick}
          aria-label="Scroll to top"
          initial={{ opacity: 0, scale: 0.8, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 16 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="fixed bottom-6 right-5 z-[95] flex h-11 w-11 items-center justify-center rounded-full border border-tan/40 bg-cocoa text-white shadow-[0_12px_28px_rgba(54,26,13,0.28)] transition duration-300 hover:-translate-y-0.5 hover:bg-tan hover:text-cocoa sm:bottom-8 sm:right-8 sm:h-12 sm:w-12"
        >
          <LuArrowUp size={20} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
