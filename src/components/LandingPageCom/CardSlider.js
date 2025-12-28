import React from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles from the modules
import "swiper/css";
import "swiper/css/effect-cards";

// import required modules
import { EffectCards } from "swiper/modules";

export default function CardSlider() {
  return (
    <Swiper
      effect={"cards"}
      grabCursor={true}
      modules={[EffectCards]}
      className="mySwiper w-[260px] h-[360px] mx-auto"
    >
      <SwiperSlide>
        <div className="bg-black/70 backdrop-blur-md rounded-3xl flex justify-center items-center h-full text-center p-6 text-white font-semibold text-lg shadow-2xl">
          Secure Notes
        </div>

      </SwiperSlide>
      <SwiperSlide>
        <div className="bg-rose-700/70 backdrop-blur-md rounded-3xl flex justify-center items-center h-full text-center p-6 text-white font-semibold text-lg shadow-2xl">
          More Faster
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="bg-slate-900/70 backdrop-blur-md rounded-3xl flex justify-center items-center h-full text-center p-6 text-white font-semibold text-lg shadow-2xl">
          Faster Impression
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="bg-purple-900/70 backdrop-blur-md rounded-3xl flex justify-center items-center h-full text-center p-6 text-white font-semibold text-lg shadow-2xl">
          Higher Lead Quality
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="bg-green-600/70 backdrop-blur-md rounded-3xl flex justify-center items-center h-full text-center p-6 text-white font-semibold text-lg shadow-2xl">
          Higher Conversion Rate
        </div>
      </SwiperSlide>
    </Swiper>
  );
}
