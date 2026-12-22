import { LuFacebook, LuFlower2, LuGift, LuInstagram, LuMusic2, LuRotateCcw, LuShieldCheck, LuTruck } from 'react-icons/lu';

const columns = [
  { title: 'Shop', links: ['Shop All', 'Fragrance Collections', 'LuGift Sets'] },
  { title: 'Company', links: ['Our Story', 'Contact Us'] },
  { title: 'Help', links: ['Shipping & Returns', 'Privacy Policy', 'Terms & Conditions'] },
];

const trust = [
  { icon: LuTruck, lines: ['Free Shipping', 'on Orders Above $75'] },
  { icon: LuGift, lines: ['Luxury', 'LuGift Packaging'] },
  { icon: LuShieldCheck, lines: ['Secure', 'Checkout'] },
  { icon: LuRotateCcw, lines: ['Easy', 'Returns'] },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-[#FAEEDD] to-[#F4E0C8]">
      <img
        src="/images/footer-product.png"
        alt="Amber Oud body oil with white lily"
        className="pointer-events-none absolute left-0 -top-[20px] z-0 hidden h-[430px] w-[290px] object-contain lg:block"
      />

      <div className="relative z-10 mx-auto grid max-w-[1440px] gap-9 px-5 pb-9 pt-10 sm:grid-cols-2 sm:px-10 lg:grid-cols-[1.35fr_1fr_0.8fr_1.1fr] lg:gap-12 lg:pb-10 lg:pl-[316px] lg:pr-[60px] lg:pt-[104px]">
        <div>
          <p className="font-serif text-[34px] font-medium leading-none">NaScents Oils<sup className="text-base">®</sup></p>
          <p className="mt-4 max-w-[300px] font-serif text-[17px] italic leading-relaxed text-cocoa/80">
            Luxury fragrances and body care essentials crafted to elevate your everyday rituals.
          </p>
          <p className="mt-7 text-sm font-semibold">Follow Us</p>
          <div className="mt-3 flex gap-3">
            {[
              { icon: LuInstagram, label: 'LuInstagram' },
              { icon: LuFacebook, label: 'LuFacebook' },
              { icon: LuMusic2, label: 'TikTok' },
            ].map((social) => (
              <a
                key={social.label}
                href="#home"
                aria-label={social.label}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-cocoa text-white transition hover:bg-tan"
              >
                <social.icon size={17} />
              </a>
            ))}
          </div>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h3 className="border-b border-cocoa/20 pb-3 text-sm font-bold uppercase tracking-[0.18em]">{col.title}</h3>
            <ul className="mt-5 space-y-3.5">
              {col.links.map((link) => (
                <li key={link}>
                  <a href="#home" className="text-[15px] text-cocoa/80 transition hover:text-cocoa">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

     
<div className="mx-auto max-w-[1200px] px-4 sm:px-6 md:px-10 lg:px-10 ml-0 lg:ml-40">
  <div className="grid grid-cols-2 gap-x-2 gap-y-6 border-cocoa/10 py-4 sm:gap-x-5 md:grid-cols-4 md:gap-x-10 lg:grid-cols-4 lg:gap-x-4 lg:py-7">
    {trust.map((item, i) => (
      <div
        key={item.lines[0]}
        className={`flex min-w-0 items-center justify-center gap-2 sm:gap-3 ${i >= 2 ? '-translate-x-6 md:translate-x-0' : ''} lg:border-l lg:border-cocoa/20`}
      >
        <item.icon
          size={32}
          strokeWidth={1.5}
          className="shrink-0 sm:h-[38px] sm:w-[38px]"
        />
        <p className="text-[9px] font-semibold leading-snug sm:text-sm">
          {item.lines[0]}<br />
          {item.lines[1]}
        </p>
      </div>
    ))}
  </div>
</div>


      <div className="relative flex min-h-[82px] items-center bg-cocoa px-5 text-xs sm:text-sm text-white/90 sm:px-10 lg:px-[75px]">
        <span>© 2026 NaScents Oils®. All Rights Reserved.</span>
        <div className="absolute right-[5%] top-1/2 hidden -translate-y-1/2 items-center gap-5 text-tan lg:flex">
          <span className="h-px w-24 bg-tan/70" />
          <LuFlower2 size={34} strokeWidth={1.25} />
          <span className="h-px w-24 bg-tan/70" />
        </div>
      </div>
    </footer>
  );
}