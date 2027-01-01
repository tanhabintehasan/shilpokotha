import React, { useState } from "react";
import { Link } from "react-router-dom";
import { products, filterProducts } from "../../../store/catalog";
import HomeSlider from "../../components/HomeSlider";
import HomeCatSlider from "../../components/Header/HomeCatSlider";
import { LiaShippingFastSolid } from "react-icons/lia";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import ProductsSlider from "../../components/ProductsSlider/Index";
import SecondBanner from "../../components/SecondBanner";
import BlogItem from "../../components/BlogItem";
import HeroBanner from "../../components/HeroBanner";


const Home = () => {
  const [value, setValue] = useState(0);
  const tabs = ["fashion", "bags", "footwear", "beauty", "jewellery", "wellness", "home-decor"];
  const handleChange = (_, newValue) => setValue(newValue);
  const productSlides = filterProducts({ category: tabs[value] });
  return (
    <>
      {/* 1. Main Slider */}
      <div className="HomeSlider-Wrapper pt-[10px] md:pt-[20px]">
        <HomeSlider  />
      </div>

      <section className="pt-4">
        <div className="container mx-auto px-4">
          <HeroBanner />
        </div>
      </section>

      {/* 2. Category Slider */}
      <HomeCatSlider  />

      {/* 3. Popular Product Section */}
      <section className="py-8">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 px-4">
            <div className="leftsec w-full md:w-[40%]">
              <h2 className="text-[22px] font-[600] text-gray-800 uppercase tracking-wide border-l-4 border-[#7a3e2d] pl-4">
                Popular Product
              </h2>
              <p className="text-[14px] font-[400] text-gray-500 mt-1">
                Discover pieces from our handcrafted collection
              </p>
            </div>
            <div className="rightsection w-full md:w-[60%]">
              <Box className="w-full bg-[#B89B7A] rounded-lg overflow-hidden shadow-sm">
                <Tabs
                  value={value}
                  onChange={handleChange}
                  variant="scrollable"
                  scrollButtons="auto"
                  sx={{ 
                    "& .MuiTab-root": { color: "rgba(255,255,255,0.8)", fontWeight: "bold", fontSize: '12px' },
                    "& .Mui-selected": { color: "#fff !important" },
                    "& .MuiTabs-indicator": { backgroundColor: "#fff" }
                  }}
                >
                  <Tab label="Fashion" />
                  <Tab label="Bags" />
                  <Tab label="Footwear" />
                  <Tab label="Beauty" />
                  <Tab label="Jewellery" />
                  <Tab label="Wellness" />
                  <Tab label="Home Decor" />
                </Tabs>
              </Box>
            </div>
          </div>
          <div className="mt-8 px-4">
            <ProductsSlider data={productSlides} category={tabs[value]} />
          </div>
        </div>
      </section>

      {/* Shipping Info */}
      <section className="py-8 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="FreeShipping w-full p-6 border-2 border-[#7a3e2d]/20 flex flex-col md:flex-row items-center justify-between rounded-xl bg-white gap-4">
            <div className="flex items-center gap-4">
              <LiaShippingFastSolid className="text-[40px] text-[#7a3e2d]" />
              <span className="text-[18px] font-[700] uppercase text-[#7a3e2d]">Delivery</span>
            </div>
            <div className="text-center md:text-left font-[500] text-gray-600">
              <p>Delivery options will be confirmed when the shop launches</p>
            </div>
            <div className="text-[#7a3e2d]">
              <p className="font-bold text-[25px]">Preview store</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Dynamic Banner */}
      <section className="w-full max-w-[1200px] mx-auto px-4 py-8">
        <div className="border-[2px] border-[#b8860b]/30 rounded-lg p-1.5 shadow-lg transition-transform hover:scale-[1.005] duration-300">
          <div className="rounded overflow-hidden bg-gray-100">
            <img
              src="/banner.png"
              alt="ShilpoKotha Exclusive"
              className="w-full h-auto min-h-[150px] md:h-[280px] object-cover block"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* 5. Craft & Best Selling */}
      <section className="py-10">
        <div className="container mx-auto px-4">
          <h2 className="text-[24px] font-[700] text-gray-800 border-l-4 border-[#7a3e2d] pl-4 mb-6">
            Craft and Heritage
          </h2>
          <ProductsSlider data={products.filter(p=>p.illustration).slice(0,12)} />
        </div>
        <div className="mt-12">
            <SecondBanner />
        </div>
      </section>

      <section className="py-10">
        <div className="container mx-auto px-4">
          <h2 className="text-[24px] font-[700] text-gray-800 border-l-4 border-[#7a3e2d] pl-4 mb-6">
            Best Selling
          </h2>
          <ProductsSlider data={products.filter(p=>p.category==="fashion").slice(0,8)} />
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-[28px] font-serif font-bold text-gray-900">From Our Blog</h2>
            <div className="w-20 h-1 bg-[#B89B7A] mx-auto mt-2"></div>
          </div>
          <BlogItem />
          <div className="text-center"><Link to="/blog" className="text-[#7a3e2d] font-bold underline">View all stories</Link></div>
        </div>
      </section>
    </>
  );
};

export default Home;
