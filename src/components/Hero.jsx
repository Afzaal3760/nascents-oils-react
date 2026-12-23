import React, { useState, useEffect } from "react";
import { FiArrowRight, FiChevronLeft, FiChevronRight } from "react-icons/fi";

// Apni 3 background images yahan se import karein (path apni folder structure ke mutabiq set kar lein)
import bgImage1 from "../../public/images/hero-slide-1.jpeg";
import bgImage2 from "../../public/images/hero-slide-2.jpeg";
import bgImage3 from "../../public/images/hero-slide-3.jpeg";

const Hero = () => {
  const images = [bgImage1, bgImage2, bgImage3];
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto carousel every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [images.length]);

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <section className="relative w-full min-h-screen overflow-hidden flex items-center bg-[#f4ece6]">
      {/* Background Images Carousel (Sirf images slide hongi) */}
      <div className="absolute inset-0 w-full h-full">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`Hero background ${index + 1}`}
            className={`absolute inset-0 w-full h-full object-cover sm:object-center object-left transition-opacity duration-1000 ease-in-out ${
              index === currentIndex ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
    </div>

      {/* Fixed Content Container */}
      <div className="relative z-10 max-w-8xl mx-auto w-full px-6 sm:px-10 md:px-14 lg:px-20 py-10">
        <div className="max-w-xl">
          {/* Top Tagline */}
          <p className="text-[11px] sm:text-xs md:text-sm font-semibold tracking-[0.25em] text-[#3a261c] uppercase mb-4 sm:mb-6">
            The Art of Personal Fragrance
          </p>

          {/* Main Heading */}
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#331b11] leading-[1.08] mb-5 sm:mb-6"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Scent That <br />
            Speaks Without <br />
            Words.
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base md:text-lg text-[#4a352a] leading-relaxed mb-8 sm:mb-10 max-w-md">
            Discover fragrances that reflect your personality and make every
            moment unforgettable.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:justify-start">
            {/* Primary Button */}
            <button className="group flex items-center gap-3 bg-[#361b0c] text-white text-[11px] sm:text-xs font-semibold tracking-[0.14em] uppercase px-6 sm:px-7 py-3.5 rounded-full hover:bg-[#4e2812] transition-all duration-300 shadow-sm cursor-pointer">
              Shop Collection
              <FiArrowRight className="text-sm sm:text-base transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            {/* Secondary Button */}
            <button className="border border-[#361b0c]/70 text-[#361b0c] bg-[#f8f2ed]/40 backdrop-blur-[2px] text-[11px] sm:text-xs font-semibold tracking-[0.14em] uppercase px-6 sm:px-7 py-3.5 rounded-full hover:bg-[#361b0c] hover:text-white transition-all duration-300 cursor-pointer">
              Discover Your Scent
            </button>
          </div>
        </div>
      </div>

      {/* Left Arrow Button */}
      <button
        onClick={prevSlide}
        aria-label="Previous slide"
        className="hidden sm:absolute sm:z-20 sm:left-5 sm:top-1/2 sm:bottom-auto sm:-translate-y-1/2 sm:w-10 sm:h-10 sm:rounded-full sm:bg-white/50 sm:hover:bg-[#361b0c] sm:text-[#361b0c] sm:hover:text-white sm:border sm:border-[#361b0c]/20 sm:flex sm:items-center sm:justify-center sm:backdrop-blur-sm sm:transition-all sm:duration-300 sm:cursor-pointer"
      >
        <FiChevronLeft className="text-lg sm:text-xl" />
      </button>

      {/* Right Arrow Button */}
      <button
        onClick={nextSlide}
        aria-label="Next slide"
        className="hidden sm:absolute sm:z-20 sm:right-5 sm:top-1/2 sm:bottom-auto sm:-translate-y-1/2 sm:w-10 sm:h-10 sm:rounded-full sm:bg-white/50 sm:hover:bg-[#361b0c] sm:text-[#361b0c] sm:hover:text-white sm:border sm:border-[#361b0c]/20 sm:flex sm:items-center sm:justify-center sm:backdrop-blur-sm sm:transition-all sm:duration-300 sm:cursor-pointer"
      >
        <FiChevronRight className="text-lg sm:text-xl" />
      </button>

      {/* Bottom Indicator Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
              currentIndex === index
                ? "w-7 bg-[#361b0c]"
                : "w-2.5 bg-[#361b0c]/35 hover:bg-[#361b0c]/60"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;