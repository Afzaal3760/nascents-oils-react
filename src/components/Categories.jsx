import { useState } from 'react';
import { motion } from 'framer-motion';
import { LuArrowRight, LuChevronLeft, LuChevronRight } from 'react-icons/lu';
import SectionHeading from './SectionHeading.jsx';
import CarouselDots from './CarouselDots.jsx';
import { categories } from '../data/products.js';

export default function Categories() {
  const [activeIndex, setActiveIndex] = useState(0);
  const showPrevious = () => setActiveIndex((current) => (current - 1 + categories.length) % categories.length);
  const showNext = () => setActiveIndex((current) => (current + 1) % categories.length);

  const renderCategory = (cat, i) => (
    <motion.a
      key={cat.title}
      href="#bestsellers"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: i * 0.08 }}
      whileHover={{ y: -6 }}
      className="group flex flex-col rounded-[25px] bg-[#FAF3EB] px-6 pb-2 pt-3"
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
  );

  return (
    <section id="categories" className="bg-white py-16 lg:py-24">
      <div className="container-x">
        <SectionHeading
          eyebrow="Shop by Category"
          title={
            <>
              Find Your
              <br className="md:hidden" /> Signature Experience
            </>
          }
          titleClassName="max-w-none text-[26px] sm:text-[44px]"
          sub="Explore carefully curated essentials designed to elevate your everyday rituals."
        />
        <div className="mt-12 md:hidden">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {categories.map((cat, i) => (
                <div key={cat.title} className="w-full shrink-0">
                  {renderCategory(cat, i)}
                </div>
              ))}
            </div>
          </div>
          <div className="mt-5 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={showPrevious}
              aria-label="Previous category"
              className="carousel-control flex h-10 w-10 items-center justify-center rounded-full"
            >
              <LuChevronLeft size={20} />
            </button>
            <CarouselDots
              total={categories.length}
              activeIndex={activeIndex}
              onSelect={setActiveIndex}
              label="category"
            />
            <button
              type="button"
              onClick={showNext}
              aria-label="Next category"
              className="carousel-control flex h-10 w-10 items-center justify-center rounded-full"
            >
              <LuChevronRight size={20} />
            </button>
          </div>
        </div>
        <div className="mt-12 hidden gap-5 md:grid md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4">
          {categories.map((cat, i) => renderCategory(cat, i))}
        </div>
      </div>
    </section>
  );
}
