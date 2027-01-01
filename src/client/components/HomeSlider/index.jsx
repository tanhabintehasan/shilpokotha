import React from "react";
import { Link } from "react-router-dom";
import { homeSlides } from "../../../store/catalog";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";


// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/autoplay";
import "./HomeSlider.css";

const HomeSlider = () => {
  const slides = homeSlides;
  return (
    <div className="max-w-[1200px] mx-auto bg-[#f3efe9] rounded-2xl overflow-hidden mt-6 shadow-sm">
      <div className="grid grid-cols-1 md:grid-cols-[minmax(0,30%)_minmax(0,1fr)] gap-4 items-center">
        
        {/* LEFT BRANDING CONTENT */}
        <div className="p-8 md:p-5">
          <h2 className="text-[30px] md:text-[34px] leading-tight font-[500] text-[#3b2f2a] mb-4">
            Bangladeshi Handcrafted Fashion
          </h2>
          <p className="text-[15px] text-[#6b5f58] mb-6">
            Explore timeless sarees and artisan-made ethnic wear inspired by
            Bangladeshi heritage.
          </p>
          <Link to="/shop"
            className="inline-flex px-6 py-3 bg-[#7a3e2d] text-white rounded-lg text-[14px] font-bold hover:bg-[#633226] transition shadow-md hover:-translate-y-0.5"
          >
            Shop Collection
          </Link>
        </div>

        {/* RIGHT IMAGE SLIDER */}
        <div className="p-4">
          <div className="p-2 border border-[#cbb8a0] rounded-2xl bg-[#efe7dc] shadow-inner">
            <div className="overflow-hidden rounded-xl">
              <Swiper
                modules={[Navigation, Autoplay]}
                navigation={true}
                autoplay={{
                  delay: 4500,
                  disableOnInteraction: false,
                }}
                loop={slides.length > 1}
                slidesPerView={1}
                className="HomeSwiper aspect-[16/9] w-full"
              >
                {slides.map((slide, index) => (
                  <SwiperSlide key={slide._id || `slide-${index}`} className="bg-white">
                    <img
                      src={slide.imageURL}
                      alt={slide.name || "Handcrafted Fashion Slide"}
                      className="w-full h-full object-cover"
                      loading={index === 0 ? "eager" : "lazy"}
                      onError={(e) => { 
                        e.target.onerror = null; 
                        e.target.src = "https://placehold.co/800x450?text=Image+Unavailable"; 
                      }}
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeSlider;
