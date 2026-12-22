import { motion } from 'framer-motion';

export default function SectionHeading({
  eyebrow,
  title,
  sub,
  titleClassName = 'max-w-[320px] text-4xl md:max-w-none sm:text-[44px]',
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6 }}
      className="mx-auto max-w-2xl text-left md:text-center"
    >
      <p className="eyebrow">{eyebrow}</p>
      <h2 className={`mt-4 text-balance font-serif font-bold leading-tight lg:leading-[1.15] ${titleClassName}`}>{title}</h2>
      {sub && <p className="mt-4 leading-relaxed text-cocoa/70 md:mx-auto">{sub}</p>}
    </motion.div>
  );
}
