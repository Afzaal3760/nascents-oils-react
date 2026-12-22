import { motion } from 'framer-motion';
import { LuArrowRight } from 'react-icons/lu';

export default function QuizSection({ onQuizOpen }) {
  return (
    <section id="quiz" className="overflow-hidden bg-white py-16 lg:py-24">
      <div className="container-x grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="max-w-[540px]"
        >
          <p className="eyebrow">Fragrance Discovery</p>
          <h2 className="mt-4 font-serif text-3xl font-bold leading-[1.08] md:text-3xl lg:text-[56px] lg:leading-[1.15]">
            Not Sure Which<br />Scent Is Yours?
          </h2>
          <p className="mt-6 sm:text-[17px] text-[14px] leading-relaxed text-cocoa/80">
            Your perfect fragrance starts with<br className="hidden sm:block" /> understanding what you love.
          </p>
          <p className="mt-5 sm:text-[17px] text-[14px] leading-relaxed text-cocoa/80">
            Take our fragrance discovery quiz and<br className="hidden sm:block" /> find scents that match your personality.
          </p>
          <button
            onClick={onQuizOpen}
            className="btn-filled mt-9 w-full max-w-[460px] !justify-between !px-10 !py-4"
          >
            <span className="flex-1 text-center">Take the Scent Quiz</span>
            <LuArrowRight size={16} />
          </button>
        </motion.div>
        <motion.img
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          src="/images/fragrance-discovery.png"
          alt="Amber Oud and Rose Elixir body oil bottles with lily, rose and orange"
          className="mx-auto w-full max-w-[640px] object-contain"
        />
      </div>
    </section>
  );
}
