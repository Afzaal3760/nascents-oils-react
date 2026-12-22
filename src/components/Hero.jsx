import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LuArrowRight, LuChevronLeft, LuChevronRight } from 'react-icons/lu';

const slides = [
  {
    image: '/images/hero-slide-4.png',
    title: <>Scent That<br />Speaks Without<br />Words.</>,
    description: 'Discover fragrances that reflect your personality and make every moment unforgettable.',
    accent: '#361A0D',
  },
  {
    image: '/images/hero-velvet-musk.jpeg',
    title: <>A Velvet Touch<br />Of Timeless Musk.</>,
    description: 'Experience the rich, velvety depth of pure musk oil that wraps you in luxury and lingers throughout the day.',
    accent: '#361A0D',
  },
  {
    image: '/images/hero-rose-elixir.jpeg',
    title: <>The Essence of<br />Blooming Roses.</>,
    description: 'Indulge in a romantic, fresh blend of pure rose elixir that brings natural radiance and timeless grace to every moment.',
    accent: '#96364F',
  },
  {
    image: '/images/hero-amber-oud.jpeg',
    title: <>The Signature<br />Body Oil Duo.</>,
    description: 'Discover the ultimate pair of Amber Oud and Rose Elixirâ€”pure nourishing oils crafted to elevate your daily ritual.',
    accent: '#361A0D',
  },
];

export default function Hero({ onQuizOpen }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStart = useRef(null);
  const slide = slides[activeIndex];
  const showPrevious = () => setActiveIndex((current) => (current - 1 + slides.length) % slides.length);
  const showNext = () => setActiveIndex((current) => (current + 1) % slides.length);

  const handleTouchStart = (event) => {
    const touch = event.touches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event) => {
    if (!touchStart.current) return;

    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - touchStart.current.x;
    const deltaY = touch.clientY - touchStart.current.y;
    touchStart.current = null;

    if (Math.abs(deltaX) < 50 || Math.abs(deltaX) <= Math.abs(deltaY)) return;
    if (deltaX > 0) showPrevious();
    else showNext();
  };

  useEffect(() => {
    const timer = window.setInterval(showNext, 5000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative left-1/2 isolate w-screen max-w-none -translate-x-1/2 overflow-hidden bg-[#F7EAD9] h-[calc(100svh-76px)] min-h-[calc(100svh-76px)] lg:h-[calc(100svh-110px)] lg:min-h-[calc(100svh-110px)]">
      <AnimatePresence initial={false} mode="wait">
        <motion.div
          key={activeIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
          className="absolute inset-0"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <img
            src={slide.image}
            alt="Luxury fragrance product with flowers and natural ingredients"
            className="absolute inset-0 h-full w-full object-cover object-[center_25%]"
          />
          <div className="absolute inset-0 z-[1] bg-white/80 md:hidden" />
          <div className="relative z-10 mx-auto flex h-full w-full max-w-[1440px] items-center px-6 sm:px-8 lg:px-[97px]">
            <div className="max-w-[560px]">
              <p className="eyebrow text-[10px] sm:text-[11px] lg:text-xs">THE ART OF PERSONAL FRAGRANCE</p>
              <h1 className="mt-5 font-serif text-2xl font-bold leading-[1.04] lg:text-[58px]" style={{ color: slide.accent }}>
                {slide.title}
              </h1>
              <p className="mt-6 max-w-[490px] text-sm leading-relaxed text-cocoa/80 lg:text-base">
                {slide.description}
              </p>
              <div className="mt-8 flex flex-wrap gap-3 sm:gap-4">
                <a href="#bestsellers" className="btn-filled px-4 py-2.5 text-[10px] sm:px-5 sm:py-3 sm:text-[11px] lg:px-7 lg:py-3.5 lg:text-xs" style={{ backgroundColor: slide.accent }}>
                  SHOP COLLECTION <LuArrowRight size={15} />
                </a>
                <button
                  onClick={onQuizOpen}
                  className="btn-outline bg-white/40 px-4 py-2.5 text-[10px] backdrop-blur-[2px] sm:px-5 sm:py-3 sm:text-[11px] lg:px-7 lg:py-3.5 lg:text-xs"
                  style={{ borderColor: slide.accent, color: slide.accent }}
                >
                  DISCOVER YOUR SCENT
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <button
        onClick={showPrevious}
        aria-label="Previous hero slide"
        className="absolute left-3 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-cocoa/20 bg-[#FFF9F1]/90 text-cocoa shadow-sm backdrop-blur-sm transition hover:bg-white lg:flex"
      >
        <LuChevronLeft size={18} />
      </button>
      <button
        onClick={showNext}
        aria-label="Next hero slide"
        className="absolute right-3 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-cocoa/20 bg-[#FFF9F1]/90 text-cocoa shadow-sm backdrop-blur-sm transition hover:bg-white lg:flex"
      >
        <LuChevronRight size={18} />
      </button>

      <div className="absolute bottom-6 left-1/2 z-30 hidden -translate-x-1/2 items-center gap-2.5 lg:flex">
        {slides.map((item, index) => (
          <button
            key={item.image}
            onClick={() => setActiveIndex(index)}
            aria-label={`Show hero slide ${index + 1}`}
            aria-current={activeIndex === index ? 'true' : undefined}
            className={`h-2.5 rounded-full transition-all duration-300 ${activeIndex === index ? 'w-7 bg-cocoa' : 'w-2.5 bg-cocoa/40 hover:bg-cocoa/70'}`}
          />
        ))}
      </div>
    </section>
  );
}