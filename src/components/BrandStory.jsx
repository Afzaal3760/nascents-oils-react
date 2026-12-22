import { motion } from 'framer-motion';

export default function BrandStory() {
  return (
    <section
      id="story"
      className="relative isolate overflow-hidden bg-[#F7E4D2] bg-cover bg-left sm:bg-[center_58%] lg:bg-center"
      style={{ backgroundImage: "url('/images/brand-story-background.png')" }}
    >
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#FFF9F4]/25 via-transparent to-transparent" />
      <div className="container-x flex min-h-[300px] items-center sm:min-h-[520px] md:min-h-[620px] lg:min-h-[680px]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="max-w-[560px] py-8 sm:py-16"
        >
          <p className="eyebrow">Our Brand Story</p>
          <h2 className="mt-4 font-serif text-2xl font-bold leading-[1.08] md:text-3xl md:leading-[1.12] lg:text-[56px] lg:leading-[1.12]">
            More Than a<br />Fragrance. It's Your<br />Signature.
          </h2>
          <p className="mt-6 max-w-[500px] text-[13px] leading-[1.35] text-[#514744] sm:text-[19px]">
            At NaScents Oils, we believe fragrance is more than something you wear. It's an expression of who you are, how you feel, and the memories you leave behind.
          </p>
          <p className="mt-7 max-w-[500px] font-serif text-[15px] italic leading-tight text-cocoa/90 sm:text-[21px]">
            Explore a world of carefully selected scents and thoughtful body care essentials.
          </p>
        </motion.div>
      </div>
    </section>
  );
}