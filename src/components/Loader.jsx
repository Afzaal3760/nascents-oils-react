import { useEffect } from 'react';
import { motion } from 'framer-motion';

const LOADER_BG_URL = '/images/loader-bg.png';
const LOGO_URL = '/images/logo.png';

function BrandLeaf({ className = '' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Left half of the leaf */}
      <path
        d="M11.5 54C8.5 34 21 15 54.5 9.5C37 20.5 22 33.5 11.5 54Z"
        fill="#3A1B0E"
      />
      {/* Right half of the leaf (leaves a crisp transparent center vein) */}
      <path
        d="M14.8 55.2C26.5 35.2 40.5 22.8 55.8 11.8C54.5 36.5 38.5 50.8 14.8 55.2Z"
        fill="#3A1B0E"
      />
      {/* Delicate stem */}
      <path
        d="M11.5 53.5L8.2 58.2"
        stroke="#3A1B0E"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Loader({ duration = 4000 }) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const durationSeconds = duration / 1000;

  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-label="Loading NaScents Oils"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.65, ease: 'easeInOut' }}
      className="fixed inset-0 z-[200] flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#f7e7df]"
    >
      {/* Background image */}
      <img
        src={LOADER_BG_URL}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-[76%_center] md:object-center"
      />

      {/* Soft blush veil on small screens so logo & progress stay crisp over artwork */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#fbf0ea]/75 via-[#f9eae3]/60 to-[#f7e5dc]/80 md:bg-gradient-to-r md:from-[#fbf0ea]/40 md:via-[#fbf0ea]/10 md:to-transparent"
      />

      {/* Foreground content */}
      <div className="relative z-10 flex h-full min-h-[100svh] w-full max-w-[1440px] flex-col justify-between px-6 py-10 sm:px-10 md:px-14 lg:px-20">
        {/* Top spacer to push logo to optical center-left matching reference */}
        <div className="flex-1" />

        {/* Brand logo lockup */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center md:w-[62%] md:max-w-[560px] md:-translate-y-4 lg:w-[58%] lg:max-w-[600px]"
        >
          <div className="relative inline-flex w-full max-w-[270px] flex-col items-center sm:max-w-[360px] md:max-w-[430px] lg:max-w-[500px]">
            {/* Signature leaf accent nestled above the gap between NaScents and Oils */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none mb-0.5 self-start pl-[51%] sm:pl-[52%]"
            >
              <BrandLeaf className="h-9 w-9 sm:h-12 sm:w-12 md:h-14 md:w-14 lg:h-[68px] lg:w-[68px]" />
            </motion.div>

            <img
              src={LOGO_URL}
              alt="NaScents Oils"
              className="h-auto w-full select-none object-contain drop-shadow-[0_2px_10px_rgba(54,26,13,0.06)]"
              draggable="false"
            />

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.3, ease: 'easeOut' }}
              className="mt-3 w-full whitespace-nowrap font-sans text-[10px] font-medium uppercase tracking-[0.23em] text-cocoa sm:mt-4 sm:text-[12px] sm:tracking-[0.28em] md:text-[13.5px] md:tracking-[0.3em] lg:text-[15px] lg:tracking-[0.32em]"
            >
              Premium Beauty &amp; Skincare
            </motion.p>
          </div>
        </motion.div>

        {/* Bottom loading bar, text & leaf divider */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: 'easeOut' }}
          className="flex flex-1 flex-col items-center justify-end pb-2 pt-10 sm:pb-6 md:pb-8 lg:pb-10"
        >
          {/* Progress track */}
          <div
            className="relative h-[14px] w-full max-w-[300px] overflow-hidden rounded-full border border-white/85 p-[1.5px] shadow-[inset_0_1px_2px_rgba(90,42,20,0.14),0_6px_22px_rgba(90,42,20,0.09)] sm:h-[16px] sm:max-w-[400px] md:h-[17px] md:max-w-[460px]"
            style={{
              background:
                'linear-gradient(180deg, rgba(246, 222, 212, 0.92) 0%, rgba(251, 237, 231, 0.96) 100%)',
            }}
          >
            {/* Animated metallic cocoa-to-copper fill */}
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: durationSeconds, ease: [0.32, 0.08, 0.24, 1] }}
              className="relative h-full overflow-hidden rounded-full shadow-[0_0_0_1px_rgba(91,43,19,0.28)]"
              style={{
                background:
                  'linear-gradient(90deg, #3A1A0B 0%, #572913 38%, #8F502D 68%, #C68B64 88%, #E6B99B 100%)',
              }}
            >
              {/* Glossy top sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-1/2 rounded-full bg-gradient-to-b from-white/30 to-transparent"
              />
            </motion.div>
          </div>

          {/* Loading label */}
          <motion.p
            animate={{ opacity: [0.75, 1, 0.75] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="mt-4 font-serif text-[17px] font-medium tracking-[0.26em] text-cocoa sm:mt-5 sm:text-[21px] md:text-[23px]"
          >
            Loading...
          </motion.p>

          {/* Hairline divider with centered leaf */}
          <div className="mt-2.5 flex items-center justify-center gap-3 sm:mt-3 sm:gap-4">
            <span className="h-px w-20 bg-gradient-to-l from-[#8A614B]/75 to-transparent sm:w-28 md:w-32" />
            <BrandLeaf className="h-5 w-5 shrink-0 sm:h-6 sm:w-6" />
            <span className="h-px w-20 bg-gradient-to-r from-[#8A614B]/75 to-transparent sm:w-28 md:w-32" />
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
