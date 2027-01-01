import React from "react";
import { categories } from "../../../../store/catalog";
// axios রিমুভ করে শুধু axiosInstance ব্যবহার করা হয়েছে
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { Link } from "react-router-dom";


import "swiper/css";
import "swiper/css/navigation";
import "./HomeCatSlider.css";

const HomeCatSlider = () => {
  return (
    <div className="HomeCatSlider mt-6 px-4 pt-4 select-none">
      <div className="container mx-auto">
        <Swiper
          spaceBetween={20}
          navigation={true}
          loop={categories.length > 8}
          modules={[Navigation]}
          breakpoints={{
            320: { slidesPerView: 3, spaceBetween: 12 },
            480: { slidesPerView: 4, spaceBetween: 15 },
            768: { slidesPerView: 6, spaceBetween: 20 },
            1024: { slidesPerView: 8 },
            1440: { slidesPerView: 9 },
          }}
          className="mySwiper HomeCatSwiper !pb-8"
        >
          {categories.map((cat, index) => (
            <SwiperSlide key={cat?._id || `cat-${index}`}>
              <Link 
                to={`/category/${cat.slug}`} 
                className="block group"
              >
                <div className="flex flex-col items-center">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-[115px] md:h-[115px] 
                               rounded-full overflow-hidden border-2 border-[#eaddca] 
                               bg-[#fdf7f0] flex items-center justify-center 
                               shadow-sm transition-all duration-500 
                               group-hover:shadow-xl group-hover:border-[#b58e58] group-hover:-translate-y-2">
                    <img
                      src={cat.image}
                      alt={cat?.name || "Category"}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                  </div>
                  <h3 className="mt-4 text-[12px] md:text-[14px] font-bold text-gray-700 group-hover:text-[#b58e58] transition-colors line-clamp-1 text-center px-1">
                    {cat.slug === "fashion" ? "Saree" : cat.name}
                  </h3>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default HomeCatSlider;
