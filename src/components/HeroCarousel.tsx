"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Image from "next/image";

export default function HeroCarousel() {
  return (
    <Swiper
      modules={[Pagination, Autoplay]}
      pagination={{ clickable: true }}
      autoplay={{ delay: 3000, disableOnInteraction: false }}
      loop={true}
      className="w-full h-[900px] mt-24" 
    >
      <SwiperSlide>
        <div className="w-full h-full ">
          <Image
            src="/Images/CHAT.png"
            alt="canva"
            fill
            className="object-cover" 
            priority
          />
        </div>
      </SwiperSlide>

       <SwiperSlide>
        <div className="relative w-full h-full">
          <Image
            src="/Images/SKIN.png"
            alt="canva"
            fill
            className="object-cover" 
            priority
          />
        </div>
      </SwiperSlide> 

      <SwiperSlide>
        <div className="flex items-center justify-center bg-blue-100 h-full">
          <h2 className="text-3xl font-bold text-blue-600">
            Glow on a Budget 🌸
          </h2>
        </div>
      </SwiperSlide>
    </Swiper>
  );
}
