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
      <div className="mx-auto grid w-full max-w-[1440px] items-center gap-x-8 gap-y-3 px-5 sm:gap-y-0 sm:px-10 lg:grid-cols-[455px_minmax(0,1fr)] lg:grid-rows-[1fr_1fr] lg:gap-x-[100px] lg:px-10">
        {/* Heading block: first on mobile (< sm), second on sm/md, top-right on lg+ */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="order-1 text-left sm:order-2 sm:mt-8 md:text-center lg:col-start-2 lg:row-start-1 lg:mt-0 lg:self-end"
        >
          <div className="flex items-center justify-start gap-0 md:justify-center">
            <span className="h-px w-10 bg-cocoa/40 sm:w-12" />
            <p className="eyebrow !text-[14px] !tracking-[0.22em]">Newsletter</p>
            <span className="h-px w-10 bg-cocoa/40 sm:w-12" />
          </div>
          <h2 className="mt-10 max-w-[320px] text-balance font-serif text-2xl font-bold leading-[1.08] md:max-w-none md:text-4xl lg:mt-12 lg:text-[72px] lg:leading-[1.15]">
            A Little More Luxury<br />in Your Inbox.
          </h2>
        </motion.div>

        {/* Image: second on mobile (< sm), first on sm/md, left column spanning both rows on lg+ */}
        <motion.img
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          src="/images/newsletter-gift-set.png"
          alt="NaScents Oils luxury gift set with ribbon"
          className="order-2 -mt-12 mx-auto h-auto w-full max-w-[455px] object-contain sm:order-1 sm:mt-0 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:h-[598px] lg:w-[455px] lg:max-w-none"
        />

        {/* Description & form: third on mobile/sm/md, bottom-right on lg+ */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="order-3 text-left sm:order-3 md:text-center lg:col-start-2 lg:row-start-2 lg:self-start"
        >
          <p className="mx-auto mt-0 max-w-[650px] text-[19px] leading-[1.25] text-cocoa/75 sm:mt-6 sm:text-[28px] lg:mt-6">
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
