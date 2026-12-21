import { motion } from 'framer-motion';
import { LuArrowRight } from 'react-icons/lu';
import SectionHeading from './SectionHeading.jsx';
import { categories } from '../data/products.js';

export default function Categories() {
  return (
    <section id="categories" className="bg-white py-16 lg:py-24">
      <div className="container-x">
        <SectionHeading
          eyebrow="Shop by Category"
          title="Find Your Signature Experience"
          sub="Explore carefully curated essentials designed to elevate your everyday rituals."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {categories.map((cat, i) => (
            <motion.a
              key={cat.title}
              href="#bestsellers"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="group flex flex-col rounded-[26px] bg-[#FAF3EB] px-6 pb-6 pt-4 shadow-[0_18px_40px_rgba(54,26,13,0.07)]"
            >
              <div className="flex h-60 items-end justify-center overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="max-h-full w-auto object-contain transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="mt-5 flex items-center gap-4">
                <div className="min-w-0 flex-1">
                  <h3 className="font-serif text-[25px] font-medium leading-[1.12]">{cat.title}</h3>
                  <p className="mt-1.5 text-sm text-cocoa/70">{cat.subtitle}</p>
                </div>
                <span className="h-12 w-px shrink-0 bg-cocoa/15" />
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cocoa text-white transition group-hover:bg-tan">
                  <LuArrowRight size={16} />
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
