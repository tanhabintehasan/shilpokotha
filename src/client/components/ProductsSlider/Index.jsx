import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { Link } from "react-router-dom";
import { products, getCategory } from "../../../store/catalog";
import ProductItem from "../ProductItem/Index";
import "swiper/css";
import "swiper/css/navigation";

export default function ProductsSlider({ data = products, category }) {
  if (!data.length) return <div className="py-10 px-6 text-center rounded-xl bg-[#f3efe9]"><p className="text-[#6b5f58]">The {getCategory(category)?.name || "collection"} catalogue is coming soon.</p><Link to={`/category/${category || "all"}`} className="underline text-[#7a3e2d]">Explore the collection</Link></div>;
  return (
    <div className="ProductsSlider w-full max-w-[1440px] mx-auto px-4 my-8 relative">
      <Swiper slidesPerView={5} spaceBetween={15} navigation loop={data.length > 5} autoplay={data.length > 5 ? {delay: 4000, disableOnInteraction:false} : false} modules={[Navigation, Autoplay]} className="product-swiper" breakpoints={{320:{slidesPerView:2,spaceBetween:10},768:{slidesPerView:3,spaceBetween:12},1024:{slidesPerView:5,spaceBetween:15}}}>
        {data.map(item => <SwiperSlide key={item.id}><ProductItem item={item} /></SwiperSlide>)}
      </Swiper>
    </div>
  );
}
