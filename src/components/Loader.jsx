import { useEffect } from 'react';
import { motion } from 'framer-motion';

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
      <path
        d="M11.5 54C8.5 34 21 15 54.5 9.5C37 20.5 22 33.5 11.5 54Z"
        fill="#3A1B0E"
      />
      <path
        d="M14.8 55.2C26.5 35.2 40.5 22.8 55.8 11.8C54.5 36.5 38.5 50.8 14.8 55.2Z"
        fill="#3A1B0E"
      />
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
      className="fixed inset-0 z-[200] flex min-h-[100svh] w-full items-center justify-center overflow-hidden px-6"
      style={{
        background:
          'linear-gradient(145deg, #FFFBF6 0%, #FAF0E6 38%, #F2DDD0 72%, #FAF0E7 100%)',
      }}
    >
      {/* Centered logo + progress bar directly underneath */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex w-full max-w-[340px] flex-col items-center text-center sm:max-w-[400px]"
      >
        {/* Logo lockup */}
        <div className="relative inline-flex w-full max-w-[195px] flex-col items-center sm:max-w-[235px] md:max-w-[270px]">
          <motion.div
            initial={{ opacity: 0, scale: 0.75, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none mb-1 self-start pl-[51%]"
          >
            <BrandLeaf className="h-7 w-7 sm:h-9 sm:w-9 md:h-10 md:w-10" />
          </motion.div>

          <img
            src={LOGO_URL}
            alt="NaScents Oils"
            className="h-auto w-full select-none object-contain"
            draggable="false"
          />
        </div>

        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.25, ease: 'easeOut' }}
          className="mt-3 whitespace-nowrap font-sans text-[9.5px] font-medium uppercase tracking-[0.26em] text-cocoa/80 sm:mt-3.5 sm:text-[10.5px] sm:tracking-[0.3em] md:text-[11px]"
        >
          Premium Beauty &amp; Skincare
        </motion.p>

        {/* Progress bar right underneath the logo */}
        <div
          className="relative mt-8 h-[9px] w-full max-w-[215px] overflow-hidden rounded-full border border-white/85 p-[1px] shadow-[inset_0_1px_2px_rgba(54,26,13,0.14),0_6px_18px_rgba(54,26,13,0.08)] sm:mt-9 sm:h-[10px] sm:max-w-[260px] md:max-w-[290px]"
          style={{
            background:
              'linear-gradient(180deg, rgba(239, 219, 207, 0.9) 0%, rgba(249, 236, 228, 0.95) 100%)',
          }}
        >
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: durationSeconds, ease: [0.32, 0.08, 0.24, 1] }}
            className="relative h-full overflow-hidden rounded-full"
            style={{
              background:
                'linear-gradient(90deg, #361A0D 0%, #643017 45%, #A66E33 78%, #C9A227 100%)',
            }}
          >
            {/* Moving glossy sheen */}
            <motion.div
              aria-hidden="true"
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent"
            />
          </motion.div>
        </div>

        {/* Loading label */}
        <motion.p
          animate={{ opacity: [0.65, 1, 0.65] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="mt-4 font-serif text-[14px] font-medium tracking-[0.28em] text-cocoa/90 sm:text-[16px]"
        >
          Loading...
        </motion.p>

        {/* Hairline divider with centered leaf */}
        <div className="mt-2.5 flex items-center justify-center gap-3">
          <span className="h-px w-14 bg-gradient-to-l from-[#8A614B]/70 to-transparent sm:w-20" />
          <BrandLeaf className="h-4 w-4 shrink-0 sm:h-[18px] sm:w-[18px]" />
          <span className="h-px w-14 bg-gradient-to-r from-[#8A614B]/70 to-transparent sm:w-20" />
        </div>
      </motion.div>
    </motion.div>
  );
}
