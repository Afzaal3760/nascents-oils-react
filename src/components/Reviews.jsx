import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LuChevronLeft, LuChevronRight, LuQuote, LuStar } from 'react-icons/lu';
import { reviews } from '../data/products.js';

export default function Reviews() {
  const [index, setIndex] = useState(0);
  const review = reviews[index];
  const prev = () => setIndex((i) => (i - 1 + reviews.length) % reviews.length);
  const next = () => setIndex((i) => (i + 1) % reviews.length);

  return (
    <section id="reviews" className="relative isolate min-h-[520px] overflow-hidden bg-[#F6E7D7] px-5 pb-8 pt-8 sm:min-h-[560px] sm:px-10 sm:pt-10 lg:min-h-[600px] lg:px-0 lg:pt-10">
      <img
        src="/images/reviews-products.png"
        alt="Amber Oud and Rose Elixir body oils with rose and orange"
        className="pointer-events-none absolute bottom-0 left-0 z-0 hidden h-[591px] w-[574px] max-w-none md:block"
      />

      <header className="relative z-10 text-left md:text-center">
        <div className="flex items-center justify-start gap-2.5 md:justify-center">
          <span className="h-px w-10 bg-cocoa/45 sm:w-12" />
          <p className="eyebrow !text-xs !tracking-[0.2em] sm:!text-sm">Customer Reviews</p>
          <span className="h-px w-10 bg-cocoa/45 sm:w-12" />
        </div>
        <h2 className="mt-2 max-w-[320px] text-balance font-serif text-[32px] font-medium leading-tight md:max-w-none sm:text-[40px] lg:text-[52px] lg:leading-[1.15]">
          Words That Stay<br className="md:hidden" /> With Us
        </h2>
      </header>

      <div className="relative z-10 mx-auto mt-8 w-full max-w-[758px] sm:mt-10 lg:ml-[calc(50%-207px)] lg:mr-0 lg:mt-[38px]">
        <div className="flex h-[300px] w-full flex-col items-center justify-center rounded-[32px] border-2 border-white/90 bg-[#FCF4EB] px-5 py-5 text-center shadow-[0_12px_22px_rgba(54,26,13,0.11)] sm:h-[340px] sm:rounded-[36px] sm:px-8 md:h-[360px] md:rounded-[44px] md:px-12 lg:px-[66px]">
          <LuQuote aria-hidden="true" className="h-7 w-7 fill-[#B58A62] text-[#B58A62] sm:h-8 sm:w-8" />
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <p className="mt-3 font-serif text-[19px] italic leading-[1.1] sm:text-[23px] lg:text-[29px]">“{review.quote}”</p>
              <p className="mt-4 font-serif text-base sm:text-lg lg:text-xl">— {review.name}</p>
              <div className="mt-3 flex justify-center gap-0.5 text-[#D98E04]">
                {Array.from({ length: 5 }).map((_, s) => (
                  <LuStar key={s} size={18} className="fill-[#D98E04] lg:h-5 lg:w-5" />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-4 flex justify-center gap-3">
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Review ${i + 1}`}
              className={`h-3 w-3 rounded-full transition ${i === index ? 'bg-cocoa' : 'border-2 border-cocoa/60 bg-transparent'}`}
            />
          ))}
        </div>
        <div className="mt-4 flex justify-center gap-4 lg:hidden">
          <button
            onClick={prev}
            aria-label="Previous review"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-cocoa text-white shadow-lg"
          >
            <LuChevronLeft size={21} />
          </button>
          <button
            onClick={next}
            aria-label="Next review"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-cocoa text-white shadow-lg"
          >
            <LuChevronRight size={21} />
          </button>
        </div>
        <button
          onClick={prev}
          aria-label="Previous review"
          className="absolute left-0 top-1/2 z-20 hidden h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#FFF8F0] text-[#805D45] transition hover:bg-cocoa hover:text-white lg:flex lg:-left-[58px]"
        >
          <LuChevronLeft size={21} />
        </button>
        <button
          onClick={next}
          aria-label="Next review"
          className="absolute right-0 top-1/2 z-20 hidden h-12 w-12 translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#FFF8F0] text-[#805D45] transition hover:bg-cocoa hover:text-white lg:flex lg:-right-[58px]"
        >
          <LuChevronRight size={21} />
        </button>
      </div>
    </section>
  );
}