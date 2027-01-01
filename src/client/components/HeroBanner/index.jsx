import React from "react";
import { bannerSlides } from "../../../store/catalog";
import { Link } from "react-router-dom";
// axiosInstance ব্যবহার করলে আলাদা axios দরকার নেই
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";


// Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const HeroBanner = () => {
  const slides = bannerSlides;
  return (
    <div className="hero-banner-wrapper px-4 md:px-0 mt-4">
      <Swiper
        spaceBetween={10}
        centeredSlides={true}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
        navigation={true}
        loop={slides.length > 1}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper rounded-2xl overflow-hidden"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={slide._id || `banner-${index}`}>
            <Link to="/shop" className="block relative h-[400px] md:h-[500px] w-full rounded-2xl overflow-hidden group">
              <img
                src={slide.imageURL}
                alt={slide.name || "Promotion Banner"}
                className="w-full h-full object-cover rounded-2xl transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              
              {/* Overlay Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {slide.name && (
                  <h2 className="text-white text-3xl md:text-5xl font-black drop-shadow-2xl text-center px-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    {slide.name}
                  </h2>
                )}
                {slide.description && (
                  <p className="text-white/90 mt-4 font-medium text-lg hidden md:block">
                    {slide.description}
                  </p>
                )}
              </div>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HeroBanner;
