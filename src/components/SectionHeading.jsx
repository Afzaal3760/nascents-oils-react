import { motion } from 'framer-motion';

export default function SectionHeading({ eyebrow, title, sub }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6 }}
      className="mx-auto max-w-2xl text-center"
    >
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-4 font-serif text-4xl font-bold leading-tight sm:text-[44px]">{title}</h2>
      {sub && <p className="mt-4 leading-relaxed text-cocoa/70">{sub}</p>}
    </motion.div>
  );
}
