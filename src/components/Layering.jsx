import { motion } from 'framer-motion';
import { LuArrowRight, LuDroplet, LuLayers, LuSprayCan } from 'react-icons/lu';

const steps = [
  { icon: LuDroplet, title: 'Step 1', text: 'Start with your favourite body oil.' },
  { icon: LuLayers, title: 'Step 2', text: 'Add a complementary fragrance.' },
  { icon: LuSprayCan, title: 'Step 3', text: 'Finish with a light body mist.' },
];

export default function Layering() {
  return (
    <section id="layering" className="overflow-hidden bg-white py-16 lg:py-24">
      <div className="container-x grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <motion.img
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          src="/images/layering-products.png"
          alt="Nourishing Body Oil, Amber Oud Body Oil and Body Mist bottles"
          className="mx-auto w-full max-w-[560px] object-contain"
        />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <p className="eyebrow">Fragrance Layering</p>
          <h2 className="mt-4 font-serif text-2xl font-bold leading-[1.1] md:text-4xl lg:text-[54px] lg:leading-[1.15]">
            Layer Your Scent.<br />Create Your Signature.
          </h2>
          <p className="mt-5 max-w-[520px] text-[16px] leading-relaxed text-cocoa/75">
            Discover how combining complementary fragrances creates a unique scent experience.
          </p>

          <div className="mt-10 grid grid-cols-3">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`px-1 text-center sm:px-5 ${i > 0 ? 'border-l border-cocoa/15' : ''}`}
              >
                <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#F5E6D8] text-cocoa sm:h-16 sm:w-16">
                  <step.icon size={24} strokeWidth={1.6} />
                </span>
                <p className="mt-3 font-serif text-sm font-medium sm:text-[22px]">{step.title}</p>
                <p className="mx-auto mt-1 max-w-[150px] text-[10px] leading-snug text-cocoa/70 sm:text-sm">{step.text}</p>
              </motion.div>
            ))}
          </div>

          <a href="#bestsellers" className="btn-filled mt-10 w-full sm:max-w-[500px] !justify-between !sm:px-10 px-2 !py-3">
            <span className="flex-1 text-center">Explore Layering Guide</span>
            <LuArrowRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
