"use client";

import { useState } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import "swiper/css";
import { exo } from "@/fonts/fonts";
import { SlideType } from "@/api/types/product.type";

export default function MySlider({
  spaceBetween = 0,
  slidesPerView = 1,
  slides,
  height,
}: {
  spaceBetween?: number;
  slidesPerView?: number;
  slides: SlideType[];
  height: string;
}) {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="relative w-full min-w-0">
      <Swiper
        className={`${height} w-full`}
        spaceBetween={spaceBetween}
        slidesPerView={slidesPerView}
        loop
        onSwiper={setSwiper}
        onSlideChange={(s) => setActiveIndex(s.realIndex)}
      >
        {slides.map((slide, i) => (
          <SwiperSlide key={i}>
            <div className="relative w-full h-full">
              <img
                src={slide.image}
                alt={slide.title}
                className="absolute inset-0 w-full h-full object-cover"
              />

              <div className=" absolute inset-0 bg-linear-to-r from-green-500/80 via-green-400/65 to-green-300/50" />

              <div
                className={`${exo.className} relative z-10 h-full flex flex-col justify-center px-[10%] text-white`}
              >
                <h2 className="text-2xl md:text-3xl font-bold max-w-md leading-tight mb-4">
                  {slide.title}
                </h2>
                <p className="text-base md:text-m mb-6">{slide.subtitle}</p>

                <div className="flex gap-3">
                  <Link
                    href="/shop"
                    className="bg-white text-green-600 font-semibold px-8 py-3 rounded-lg hover:bg-green-50 transition"
                  >
                    Shop Now
                  </Link>
                  <button
                    className="border-2 border-white/80 text-white font-semibold px-8 py-3 rounded-lg hover:bg-white hover:text-green-600 transition"
                  >
                    View Deals
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

    
      <button
        type="button"
        aria-label="Previous slide"
        onClick={() => swiper?.slidePrev()}
        className="absolute left-5 top-1/2 -translate-y-1/2 z-20 w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/90 text-green-600 shadow-lg flex items-center justify-center hover:bg-white hover:scale-105 transition cursor-pointer"
      >
        <FiChevronLeft size={26} />
      </button>
      <button
        type="button"
        aria-label="Next slide"
        onClick={() => swiper?.slideNext()}
        className="absolute right-5 top-1/2 -translate-y-1/2 z-20 w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/90 text-green-600 shadow-lg flex items-center justify-center hover:bg-white hover:scale-105 transition cursor-pointer"
      >
        <FiChevronRight size={26} />
      </button>

      
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => swiper?.slideToLoop(i)}
            className={`h-2.5 rounded-full bg-white transition-all duration-300 cursor-pointer ${
              activeIndex === i
                ? "w-9 opacity-100"
                : "w-2.5 opacity-50 hover:opacity-75"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
