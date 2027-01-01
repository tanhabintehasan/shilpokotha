import React from "react";
import { Link } from "react-router-dom";
import Search from "../Search";
import Navigation from "./Navigation";
import { Button, Badge, IconButton, styled } from "@mui/material";
import { MdOutlineShoppingCart } from "react-icons/md";
import { FaHeart } from "react-icons/fa";
import { GitCompareArrows } from "lucide-react"; 

import CartBar from "../CartBar";
import WishBar from "../WishBar";

import { useShop } from "../../../Context/ShopContext";
import { useCart } from "../../../Context/CartContext";

const StyledBadge = styled(Badge)(({ theme }) => ({
  "& .MuiBadge-badge": {
    right: -3,
    top: 13,
    border: `2px solid ${theme.palette.background.paper}`,
    padding: "0 4px",
    backgroundColor: "#EADDCA", 
    color: "#000",
    fontWeight: "bold",
    fontSize: "10px"
  },
}));

const Header = () => {

  
  const { wishlistItems, setIsWishOpen, compareIds } = useShop();
  const { cartItems, setIsCartOpen } = useCart();

  // --- CRASH PREVENTION GATE ---
  // We force these to be arrays so .length never fails
  const safeWishlist = Array.isArray(wishlistItems) ? wishlistItems : [];
  const safeCart = Array.isArray(cartItems) ? cartItems : [];

  return (
    <header className="bg-white sticky top-0 z-[1000] shadow-sm">
      {/* Top Strip */}
      <div className="top-strip bg-[#F0EDE5] py-2 border-y border-[#B89B7A]">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <p className="text-[11px] md:text-[13px] font-medium text-gray-600">
            Explore our seasonal handcrafted collection
          </p>
          <ul className="flex gap-4 text-[11px] md:text-[13px] font-medium text-gray-600">
            <li><Link to="/order-tracking" className="hover:text-black">Order Tracking</Link></li>
            <li className="border-l border-gray-300 pl-4">
              <Link to="/help-center" className="hover:text-black">Help Center</Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Main Header */}
      <div className="header h-[80px] md:h-[100px] border-b border-[#B89B7A]">
        <div className="container mx-auto px-4 flex items-center justify-between h-full">
          
          {/* Logo */}
          <div className="w-[23%] md:w-[20%]">
            <Link to="/">
              <img src="/logo.png" className="h-[50px] md:h-[70px] object-contain" alt="Shilpokotha Logo" />
            </Link>
          </div>

          {/* Search */}
          <div className="w-[45%] hidden md:block">
            <Search />
          </div>

          {/* Actions */}
          <div className="w-auto md:w-[35%] flex justify-end items-center gap-1 md:gap-3">
            
            <Button component={Link} to="/login" className="!bg-[#EADDCA] !text-black !text-[12px] !px-3 !py-1.5 !rounded-md !normal-case hover:!bg-[#d8c8b4]">Sign In</Button>

            <div className="flex items-center ml-2 border-l pl-2 border-gray-200">
              {/* Wishlist Icon */}
              <IconButton aria-label="Wishlist" onClick={() => setIsWishOpen(true)} className="hover:bg-gray-50">
                <StyledBadge badgeContent={safeWishlist.length}>
                  <FaHeart 
                    size={20} 
                    className={safeWishlist.length > 0 ? "text-red-600" : "text-gray-700"} 
                  />
                </StyledBadge>
              </IconButton>

              {/* Cart Icon */}
              <IconButton aria-label="Shopping cart" onClick={() => setIsCartOpen(true)} className="hover:bg-gray-50">
                <StyledBadge badgeContent={safeCart.reduce((sum, item) => sum + item.qty, 0)}>
                  <MdOutlineShoppingCart size={24} className="text-gray-700" />
                </StyledBadge>
              </IconButton>

              {/* User Account */}
              <IconButton component={Link} to="/compare" aria-label="Compare products" className="hover:bg-gray-50">
                <StyledBadge badgeContent={compareIds.length}><GitCompareArrows size={20} className="text-gray-700" /></StyledBadge>
              </IconButton>
            </div>
          </div>
        </div>
      </div>

      <div className="md:hidden px-4 pb-3"><Search /></div>
      {/* Global Drawers */}
      <CartBar />
      <WishBar />
      <Navigation />
    </header>
  );
};

export default Header;
