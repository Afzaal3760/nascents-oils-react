import { useCallback, useEffect, useRef, useState } from 'react';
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
  const [{ activeIndex, prevIndex }, setSlideState] = useState({ activeIndex: 0, prevIndex: null });
  const touchStart = useRef(null);

  const goToSlide = useCallback((nextOrUpdater) => {
    setSlideState((current) => {
      const resolved =
        typeof nextOrUpdater === 'function' ? nextOrUpdater(current.activeIndex) : nextOrUpdater;
      const target = (resolved + slides.length) % slides.length;
      if (target === current.activeIndex) return current;
      return { activeIndex: target, prevIndex: current.activeIndex };
    });
  }, []);

  const showPrevious = useCallback(() => goToSlide((current) => current - 1), [goToSlide]);
  const showNext = useCallback(() => goToSlide((current) => current + 1), [goToSlide]);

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

  // Preload and decode all hero images up front so transitions never stall or flash white
  useEffect(() => {
    slides.forEach((item) => {
      const img = new Image();
      img.decoding = 'sync';
      img.src = item.image;
      if (img.decode) {
        img.decode().catch(() => {});
      }
    });
  }, []);

  useEffect(() => {
    const timer = window.setInterval(showNext, 4000);
    return () => window.clearInterval(timer);
  }, [activeIndex, showNext]);

  return (
    <section
      id="home"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative left-1/2 isolate w-screen max-w-none -translate-x-1/2 overflow-hidden bg-[#F7EAD9] h-[calc(100svh-76px)] min-h-[calc(100svh-76px)] lg:h-[calc(100svh-110px)] lg:min-h-[calc(100svh-110px)]"
    >
      {slides.map((slide, index) => {
        const isActive = index === activeIndex;
        const isPrev = index === prevIndex;

        return (
          <div
            key={slide.image}
            aria-hidden={!isActive}
            className={`absolute inset-0 will-change-[opacity] ${
              isActive
                ? 'z-[2] opacity-100 transition-opacity duration-700 ease-in-out'
                : isPrev
                  ? 'pointer-events-none z-[1] opacity-100 transition-none'
                  : 'pointer-events-none z-0 opacity-0 transition-none'
            }`}
          >
            <img
              src={slide.image}
              alt="Luxury fragrance product with flowers and natural ingredients"
              loading="eager"
              decoding="sync"
              className={`absolute inset-0 h-full w-full object-cover object-[center_25%] will-change-transform ${
                isActive
                  ? 'scale-100 transition-transform duration-1000 ease-out'
                  : isPrev
                    ? 'scale-100 transition-none'
                    : 'scale-[1.03] transition-none'
              }`}
            />
            <div className="absolute inset-0 z-[1] bg-white/60 md:hidden" />
            <div className="relative z-10 mx-auto flex h-full w-full max-w-[1440px] items-center px-6 sm:px-8 lg:px-[97px]">
              <div
                className={`w-full max-w-[560px] will-change-[transform,opacity] ${
                  isActive
                    ? 'translate-y-0 opacity-100 transition-all duration-700 ease-out'
                    : isPrev
                      ? 'translate-y-0 opacity-100 transition-none'
                      : 'translate-y-2 opacity-0 transition-none'
                }`}
              >
                <p className="eyebrow text-[10px] sm:text-[11px] lg:text-xs">THE ART OF PERSONAL FRAGRANCE</p>
                <h1 className="mt-5 font-serif text-2xl font-bold leading-[1.04] lg:text-[58px]" style={{ color: slide.accent }}>
                  {slide.title}
                </h1>
                <p className="mt-6 max-w-[490px] text-sm leading-relaxed text-cocoa/80 lg:text-base">
                  {slide.description}
                </p>
                <div className="mt-8 flex w-full flex-wrap items-center justify-center gap-3 sm:w-auto sm:justify-start sm:gap-4">
                  <a
                    href="#bestsellers"
                    tabIndex={isActive ? undefined : -1}
                    className="btn-filled px-4 py-2.5 text-[10px] sm:px-5 sm:py-3 sm:text-[11px] lg:px-7 lg:py-3.5 lg:text-xs"
                    style={{ backgroundColor: slide.accent }}
                  >
                    SHOP COLLECTION <LuArrowRight size={15} />
                  </a>
                  <button
                    onClick={onQuizOpen}
                    tabIndex={isActive ? undefined : -1}
                    className="btn-outline border-black bg-black px-4 py-2.5 text-[10px] text-white backdrop-blur-[2px] transition duration-300 hover:bg-white hover:text-black sm:px-5 sm:py-3 sm:text-[11px] lg:px-7 lg:py-3.5 lg:text-xs"
                  >
                    DISCOVER YOUR SCENT
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      <button
        onClick={showPrevious}
        aria-label="Previous hero slide"
        className="carousel-control absolute left-3 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-cocoa/20 backdrop-blur-sm lg:flex"
      >
        <LuChevronLeft size={18} />
      </button>
      <button
        onClick={showNext}
        aria-label="Next hero slide"
        className="carousel-control absolute right-3 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-cocoa/20 backdrop-blur-sm lg:flex"
      >
        <LuChevronRight size={18} />
      </button>

      <div className="absolute bottom-6 left-1/2 z-30 hidden -translate-x-1/2 items-center gap-2.5 lg:flex">
        {slides.map((item, index) => (
          <button
            key={item.image}
            onClick={() => goToSlide(index)}
            aria-label={`Show hero slide ${index + 1}`}
            aria-current={activeIndex === index ? 'true' : undefined}
            className={`h-2.5 rounded-full transition-all duration-500 ease-in-out ${activeIndex === index ? 'w-7 bg-cocoa' : 'w-2.5 bg-cocoa/40 hover:bg-cocoa/70'}`}
          />
        ))}
      </div>
    </section>
  );
}