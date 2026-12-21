import { motion } from 'framer-motion';
import { LuArrowRight, LuHeart, LuShoppingBag, LuStar } from 'react-icons/lu';
import SectionHeading from './SectionHeading.jsx';
import { products } from '../data/products.js';

const imagePanels = ['#DDB99F', '#D99B9B', '#DDB99F', '#D99B9B'];

export default function Bestsellers({ wishlist, onToggleWishlist, onAddToBag }) {
  return (
    <section id="bestsellers" className="bg-[#F7E9DB] py-14 sm:py-16 lg:py-20">
      <div className="container-x">
        <SectionHeading
          eyebrow="Bestsellers"
          title="Customer Favourites"
          sub="Discover the scents our customers can't get enough of."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {products.map((product, i) => {
            const wished = wishlist.has(product.id);
            return (
              <motion.article
                key={product.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                whileHover={{ y: -5 }}
                className="flex flex-col overflow-hidden rounded-[28px] bg-[#FCF7F1] shadow-[0_14px_28px_rgba(54,26,13,0.12)]"
              >
                <div className="relative flex h-[230px] items-center justify-center sm:h-[250px]" style={{ backgroundColor: imagePanels[i] }}>
                  <img src={product.image} alt={product.name} className="h-full w-full object-contain p-3" />
                  <button
                    onClick={() => onToggleWishlist(product.id)}
                    aria-label={`Wishlist ${product.name}`}
                    className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#FFF8F0]/95 transition hover:scale-110"
                  >
                    <LuHeart size={20} className={wished ? 'fill-red-500 text-red-500' : 'text-cocoa'} />
                  </button>
                </div>
                <div className="flex flex-1 flex-col px-5 pb-5 pt-3 sm:px-6">
                  <h3 className="font-serif text-[23px] font-medium leading-snug">{product.name}</h3>
                  <p className="mt-0.5 text-sm text-cocoa/70">{product.notes}</p>
                  <p className="mt-1 text-[17px] font-bold">${product.price.toFixed(2)}</p>
                  <div className="mt-2 flex items-center gap-0.5 text-[#D98E04]">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <LuStar key={s} size={16} className="fill-[#D98E04]" />
                    ))}
                    {product.reviews && (
                      <span className="ml-2 text-xs font-medium text-cocoa/70">({product.reviews} Reviews)</span>
                    )}
                  </div>
                  <div className="my-3 h-px bg-[#E5D4C4]" />
                  <button
                    onClick={() => onAddToBag(product)}
                    className="mt-auto flex w-full items-center justify-center gap-6 rounded-lg bg-[#4A210D] px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-[#633018]"
                  >
                    <LuShoppingBag size={17} /> Add to Bag
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
        <div className="mt-8 text-center">
          <a href="#categories" className="inline-flex items-center rounded-full border border-[#4A210D] px-8 py-3 text-sm font-semibold uppercase tracking-[0.08em] text-[#4A210D] transition hover:bg-[#4A210D] hover:text-white sm:px-10">
            View All Collections <LuArrowRight size={18} className="ml-6" />
          </a>
        </div>
      </div>
    </section>
  );
}