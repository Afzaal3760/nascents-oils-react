import { useState } from 'react';
import { LuCircleCheck, LuMail } from 'react-icons/lu';
import { motion } from 'framer-motion';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState(null);

  const submit = (e) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!valid) {
      setStatus({ ok: false, message: 'Please enter a valid email address.' });
      return;
    }
    setStatus({ ok: true, message: 'Welcome to NaScents Oils. Thank you for subscribing.' });
    setEmail('');
  };

  return (
    <section id="newsletter" className="overflow-hidden bg-white py-12 lg:py-[63px]">
      <div className="mx-auto grid w-full max-w-[1440px] items-center gap-8 px-5 sm:px-10 lg:grid-cols-[455px_minmax(0,1fr)] lg:gap-[100px] lg:px-10">
        <motion.img
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          src="/images/newsletter-gift-set.png"
          alt="NaScents Oils luxury gift set with ribbon"
          className="mx-auto h-auto w-full max-w-[455px] object-contain lg:h-[598px] lg:w-[455px] lg:max-w-none"
        />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-left md:text-center"
        >
          <div className="flex items-center justify-start gap-0 md:justify-center">
            <span className="h-px w-10 bg-cocoa/40 sm:w-12" />
            <p className="eyebrow !text-[14px] !tracking-[0.22em]">Newsletter</p>
            <span className="h-px w-10 bg-cocoa/40 sm:w-12" />
          </div>
          <h2 className="mt-10 max-w-[320px] text-balance font-serif text-2xl font-bold leading-[1.08] md:max-w-none md:text-4xl lg:mt-12 lg:text-[72px] lg:leading-[1.15]">
            A Little More Luxury<br />in Your Inbox.
          </h2>
          <p className="mx-auto mt-6 max-w-[650px] leading-[1.25] text-cocoa/75 text-[19px] lg:mt-6 sm:text-[28px]">
            Be the first to discover new arrivals, exclusive offers, and fragrance inspiration.
          </p>
          <form onSubmit={submit} className="mx-auto mt-9 flex w-full max-w-[750px] flex-col gap-3 sm:flex-row sm:items-center lg:mt-10">
            <label className="flex min-w-0 flex-1 items-center gap-3 rounded-full border border-[#DEC5B0] bg-[#FBF6EE] px-6 py-3 sm:py-5">
              <LuMail size={19} className="shrink-0 text-cocoa/70" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="min-w-0 flex-1 bg-transparent text-[16px] outline-none placeholder:text-cocoa/65 sm:text-[18px]"
              />
            </label>
            <button type="submit" className="btn-filled shrink-0 !px-12 !py-3 sm:!py-4">
              Subscribe
            </button>
          </form>
          {status && (
            <p className={`mt-5 flex items-center justify-center gap-2 text-sm font-medium ${status.ok ? 'text-green-700' : 'text-red-600'}`}>
              {status.ok && <LuCircleCheck size={17} />}
              {status.message}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
