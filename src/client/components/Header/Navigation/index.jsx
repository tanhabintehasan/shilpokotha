import React, { useState } from "react";
import "./style.css";
import { Link } from "react-router-dom";
import Cetagorypanel from "./Cetagorypanel";
import Button from "@mui/material/Button";
import { RiMenuLine } from "react-icons/ri";
import { LiaAngleDoubleDownSolid } from "react-icons/lia";
import { MdRocketLaunch } from "react-icons/md";

const Navigation = () => {
  const [isOpenCatPanel, setIsOpenCatPanel] = useState(false);

  const openCetagorypanel = () => {
    setIsOpenCatPanel(true);
  };

  return (
    <>
      {" "}
      <nav className="py-4 bg-[#B89B7A] relative z-[999]">
        {" "}
        <div className="container flex items-center justify-end gap-3 max-md:!w-full max-md:!px-2">
          {" "}
          <div className="col-1 w-auto lg:w-[23%] shrink-0">
            {" "}
            <Button
              className="!text-black gap-1 w-full !normal-case !whitespace-nowrap"
              onClick={openCetagorypanel}
            >
              {" "}
              <RiMenuLine className="text-[16px]" />{" "}
              <p className="text-[14px] font-400"> Shop by categories</p>{" "}
              <LiaAngleDoubleDownSolid className="text-[16px]" />{" "}
            </Button>{" "}
          </div>
          <div className="col-2 min-w-0 flex-1 lg:w-[60%]">
            <ul className="flex items-center gap-1 max-md:overflow-x-auto max-md:whitespace-nowrap">
              <li className="list-none">
                <Button className="!px-[7px] !py-[5px]">
                  <Link
                    to="/"
                    className="link transition !text-[13px] !text-black !normal-case font-[400] nav"
                  >
                    Home
                  </Link>
                </Button>
              </li>
              
              {/* Fashion Section */}
              <li className="list-none relative nav group">
                <Button className="!px-[7px] !py-[5px]">
                  <Link
                    to="/products/fashion"
                    className="link transition !text-[13px] !text-black !normal-case font-[400]"
                  >
                    Fashion
                  </Link>
                </Button>

                <div className="submenu absolute top-[100%] left-0 min-w-[160px] bg-[#B89B7A] shadow-md opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-300 z-50">
                  <ul>
                    <li className="list-none w-full">
                      <Link to="/products/traditional" className="w-full block">
                        <Button className="!text-[13px] !text-black !normal-case font-[400] w-full !text-left !justify-start hover:!bg-[#a68a6a]">
                          Traditional
                        </Button>
                      </Link>
                    </li>
                    <li className="list-none w-full">
                      <Link to="/products/handcrafted" className="w-full block">
                        <Button className="!text-[13px] !text-black !normal-case font-[400] w-full !text-left !justify-start hover:!bg-[#a68a6a]">
                          Handcrafted
                        </Button>
                      </Link>
                    </li>
                    <li className="list-none w-full">
                      <Link to="/products/contemporary" className="w-full block">
                        <Button className="!text-[13px] !text-black !normal-case font-[400] w-full !text-left !justify-start hover:!bg-[#a68a6a]">
                          Contemporary
                        </Button>
                      </Link>
                    </li>
                    <li className="list-none w-full">
                      <Link to="/products/winter" className="w-full block">
                        <Button className="!text-[13px] !text-black !normal-case font-[400] w-full !text-left !justify-start hover:!bg-[#a68a6a]">
                          Winter
                        </Button>
                      </Link>
                    </li>
                  </ul>
                </div>
              </li>

              {/* Bags Section */}
              <li className="list-none relative nav group">
                <Button className="!px-[7px] !py-[5px]">
                  <Link
                    to="/products/bags"
                    className="link transition !text-[13px] !text-black !normal-case font-[400]"
                  >
                    Bags
                  </Link>
                </Button>

                <div className="submenu absolute top-[100%] left-0 min-w-[180px] bg-[#B89B7A] shadow-md opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-300 z-50">
                  <ul>
                    <li className="list-none w-full">
                      <Link to="/products/hand-bags">
                        <Button className="!text-[13px] !text-black !normal-case font-[400] w-full !text-left !justify-start hover:!bg-[#a68a6a]">
                          Hand Bags
                        </Button>
                      </Link>
                    </li>
                    <li className="list-none w-full">
                      <Link to="/products/tote-bags">
                        <Button className="!text-[13px] !text-black !normal-case font-[400] w-full !text-left !justify-start hover:!bg-[#a68a6a]">
                          Tote Bags
                        </Button>
                      </Link>
                    </li>
                    <li className="list-none w-full">
                      <Link to="/products/jute-bags">
                        <Button className="!text-[13px] !text-black !normal-case font-[400] w-full !text-left !justify-start hover:!bg-[#a68a6a]">
                          Jute Bags
                        </Button>
                      </Link>
                    </li>
                    <li className="list-none w-full">
                      <Link to="/products/backpacks">
                        <Button className="!text-[13px] !text-black !normal-case font-[400] w-full !text-left !justify-start hover:!bg-[#a68a6a]">
                          Backpacks
                        </Button>
                      </Link>
                    </li>
                  </ul>
                </div>
              </li>

              {/* Footwear Section */}
              <li className="list-none relative nav group">
                <Button className="!px-[7px] !py-[5px]">
                  <Link
                    to="/products/footwear"
                    className="link transition !text-[13px] !text-black !normal-case font-[400]"
                  >
                    Footwear
                  </Link>
                </Button>

                <div className="submenu absolute top-[100%] left-0 min-w-[180px] bg-[#B89B7A] shadow-md opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-300 z-50">
                  <ul>
                    <li className="list-none w-full">
                      <Link to="/category/footwear/traditional">
                        <Button className="!text-[13px] !text-black !normal-case font-[400] w-full !text-left !justify-start">
                          Traditional Footwear
                        </Button>
                      </Link>
                    </li>
                    <li className="list-none w-full">
                      <Link to="/products/leather-sandals">
                        <Button className="!text-[13px] !text-black !normal-case font-[400] w-full !text-left !justify-start">
                          Leather Sandals
                        </Button>
                      </Link>
                    </li>
                    <li className="list-none w-full">
                      <Link to="/products/flats">
                        <Button className="!text-[13px] !text-black !normal-case font-[400] w-full !text-left !justify-start">
                          Flats
                        </Button>
                      </Link>
                    </li>
                    <li className="list-none w-full">
                      <Link to="/products/sneakers">
                        <Button className="!text-[13px] !text-black !normal-case font-[400] w-full !text-left !justify-start">
                          Sneakers
                        </Button>
                      </Link>
                    </li>
                    <li className="list-none w-full">
                      <Link to="/products/ethnic">
                        <Button className="!text-[13px] !text-black !normal-case font-[400] w-full !text-left !justify-start">
                          Ethnic Footwear
                        </Button>
                      </Link>
                    </li>
                  </ul>
                </div>
              </li>

              {/* Beauty Section */}
              <li className="list-none relative nav group">
                <Button className="!px-[7px] !py-[5px]">
                  <Link
                    to="/products/beauty"
                    className="link transition !text-[13px] !text-black !normal-case font-[400]"
                  >
                    Beauty
                  </Link>
                </Button>

                <div className="submenu absolute top-[100%] left-0 min-w-[180px] bg-[#B89B7A] shadow-md opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-300 z-50">
                  <ul>
                    <li className="list-none w-full">
                      <Link to="/products/multani-mati">
                        <Button className="!text-[13px] !text-black !normal-case font-[400] w-full !text-left !justify-start">
                          Multani Mati
                        </Button>
                      </Link>
                    </li>
                    <li className="list-none w-full">
                      <Link to="/products/herbal-soaps">
                        <Button className="!text-[13px] !text-black !normal-case font-[400] w-full !text-left !justify-start">
                          Herbal Soaps
                        </Button>
                      </Link>
                    </li>
                    <li className="list-none w-full">
                      <Link to="/products/face-packs">
                        <Button className="!text-[13px] !text-black !normal-case font-[400] w-full !text-left !justify-start">
                          Natural Face Packs
                        </Button>
                      </Link>
                    </li>
                    <li className="list-none w-full">
                      <Link to="/products/other-products">
                        <Button className="!text-[13px] !text-black !normal-case font-[400] w-full !text-left !justify-start">
                          Other Local Products
                        </Button>
                      </Link>
                    </li>
                  </ul>
                </div>
              </li>

              {/* Jewellery Section */}
              <li className="list-none relative nav group">
                <Button className="!px-[7px] !py-[5px]">
                  <Link
                    to="/products/jewellery"
                    className="link transition !text-[13px] !text-black !normal-case font-[400]"
                  >
                    Jewellery
                  </Link>
                </Button>

                <div className="submenu absolute top-[100%] left-0 min-w-[180px] bg-[#B89B7A] shadow-md opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-300 z-50">
                  <ul>
                    <li className="list-none w-full">
                      <Link to="/products/gold">
                        <Button className="!text-[13px] !text-black !normal-case font-[400] w-full !text-left !justify-start">
                          Gold Jewellery
                        </Button>
                      </Link>
                    </li>
                    <li className="list-none w-full">
                      <Link to="/products/silver">
                        <Button className="!text-[13px] !text-black !normal-case font-[400] w-full !text-left !justify-start">
                          Silver Jewellery
                        </Button>
                      </Link>
                    </li>
                    <li className="list-none w-full">
                      <Link to="/products/tribal">
                        <Button className="!text-[13px] !text-black !normal-case font-[400] w-full !text-left !justify-start">
                          Tribal/Traditional Jewellery
                        </Button>
                      </Link>
                    </li>
                    <li className="list-none w-full">
                      <Link to="/products/handmade">
                        <Button className="!text-[13px] !text-black !normal-case font-[400] w-full !text-left !justify-start">
                          Handmade Jewellery
                        </Button>
                      </Link>
                    </li>
                  </ul>
                </div>
              </li>

              {/* Wellness Section */}
              <li className="list-none relative nav group">
                <Button className="!px-[7px] !py-[5px]">
                  <Link
                    to="/products/wellness"
                    className="link transition !text-[13px] !text-black !normal-case font-[400]"
                  >
                    Wellness
                  </Link>
                </Button>

                <div className="submenu absolute top-[100%] left-0 min-w-[180px] bg-[#B89B7A] shadow-md opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-300 z-50">
                  <ul>
                    <li className="list-none w-full">
                      <Link to="/products/herbal-oils">
                        <Button className="!text-[13px] !text-black !normal-case font-[400] w-full !text-left !justify-start">
                          Herbal Oils
                        </Button>
                      </Link>
                    </li>
                    <li className="list-none w-full">
                      <Link to="/products/natural-teas">
                        <Button className="!text-[13px] !text-black !normal-case font-[400] w-full !text-left !justify-start">
                          Natural Teas
                        </Button>
                      </Link>
                    </li>
                    <li className="list-none w-full">
                      <Link to="/products/traditional-remedies">
                        <Button className="!text-[13px] !text-black !normal-case font-[400] w-full !text-left !justify-start">
                          Traditional Remedies
                        </Button>
                      </Link>
                    </li>
                    <li className="list-none w-full">
                      <Link to="/products/other-products">
                        <Button className="!text-[13px] !text-black !normal-case font-[400] w-full !text-left !justify-start">
                          Other Local Products
                        </Button>
                      </Link>
                    </li>
                  </ul>
                </div>
              </li>

              {/* Home Decor Section */}
              <li className="list-none relative nav group">
                <Button className="!px-[7px] !py-[5px]">
                  <Link
                    to="/products/home-decor"
                    className="link transition !text-[13px] !text-black !normal-case font-[400]"
                  >
                    Home Decor
                  </Link>
                </Button>

                <div className="submenu absolute top-[100%] left-0 min-w-[180px] bg-[#B89B7A] shadow-md opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-300 z-50">
                  <ul>
                    <li className="list-none w-full">
                      <Link to="/products/bamboo-cane">
                        <Button className="!text-[13px] !text-black !normal-case font-[400] w-full !text-left !justify-start">
                          Bamboo & Cane Products
                        </Button>
                      </Link>
                    </li>
                    <li className="list-none w-full">
                      <Link to="/products/pottery-clay">
                        <Button className="!text-[13px] !text-black !normal-case font-[400] w-full !text-left !justify-start">
                          Pottery & Clay Items
                        </Button>
                      </Link>
                    </li>
                    <li className="list-none w-full">
                      <Link to="/products/textiles">
                        <Button className="!text-[13px] !text-black !normal-case font-[400] w-full !text-left !justify-start">
                          Handcrafted Fabrics & Textiles
                        </Button>
                      </Link>
                    </li>
                    <li className="list-none w-full">
                      <Link to="/products/brass-bellmetal">
                        <Button className="!text-[13px] !text-black !normal-case font-[400] w-full !text-left !justify-start">
                          Brass & Bell Metal Items
                        </Button>
                      </Link>
                    </li>
                    <li className="list-none w-full">
                      <Link to="/products/other-products">
                        <Button className="!text-[13px] !text-black !normal-case font-[400] w-full !text-left !justify-start">
                          Other Traditional Products
                        </Button>
                      </Link>
                    </li>
                  </ul>
                </div>
              </li>
            </ul>
          </div>
          <div className="col-3 w-[17%] hidden xl:block">
            <p className="text-[14px] font-400 flex items-center gap-1">
              <MdRocketLaunch className="text-[16px]" />
              International collection
            </p>
          </div>
        </div>
      </nav>
      {/* cetagory panel component */}
      <Cetagorypanel
        isOpenCatPanel={isOpenCatPanel}
        setIsOpenCatPanel={setIsOpenCatPanel}
      />
    </>
  );
};

export default Navigation;
