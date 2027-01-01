import React from "react";
import { Link } from "react-router-dom";
import { MdOutlineShoppingCart, MdFullscreen } from "react-icons/md";
import { FaHeart } from "react-icons/fa";
import { useShop } from "../../../Context/ShopContext";
import { useCart } from "../../../Context/CartContext";
import { formatPrice } from "../../../store/catalog";

export default function ProductItem({ item, view, onQuickView }) {
  const { addToWishlist, wishIds } = useShop();
  const { addToCart } = useCart();
  if (!item) return null;
  const selected = wishIds.includes(String(item.id));
  return <article className={`productItem group bg-white border border-gray-100 overflow-hidden transition-all duration-300 mb-4 rounded-xl ${view === "list" ? "flex flex-col md:flex-row items-start gap-6 p-4" : "flex flex-col hover:shadow-lg"} w-full`}>
    <div className={`imgWrapper relative overflow-hidden bg-[#f9f9f9] shrink-0 ${view === "list" ? "w-full md:w-[200px] aspect-[3/4]" : "w-full aspect-[3/4]"}`}>
      <Link to={`/product/${item.id}`} className="block w-full h-full"><img src={item.image} alt={item.name} loading="lazy" className={`w-full h-full ${item.illustration ? "object-contain" : "object-cover"} transition-transform duration-500 group-hover:scale-105`} /></Link>
      <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
        {onQuickView ? <button type="button" aria-label={`Quick view ${item.name}`} onClick={() => onQuickView(item)} className="w-9 h-9 bg-white rounded-full grid place-items-center shadow-md"><MdFullscreen size={22}/></button> : <Link to={`/product/${item.id}`} aria-label={`View ${item.name}`} className="w-9 h-9 bg-white rounded-full grid place-items-center shadow-md"><MdFullscreen size={22}/></Link>}
        <button type="button" aria-label={selected ? "Remove from wishlist" : "Save to wishlist"} aria-pressed={selected} onClick={() => addToWishlist(item)} className={`w-9 h-9 rounded-full grid place-items-center shadow-md ${selected ? "bg-[#891b1b] text-white" : "bg-white text-[#891b1b]"}`}><FaHeart size={16}/></button>
        {item.price > 0 && (item.category === "footwear" && !onQuickView ? <Link to={`/product/${item.id}`} aria-label={`Select size for ${item.name}`} className="w-9 h-9 bg-white rounded-full grid place-items-center shadow-md"><MdOutlineShoppingCart size={18}/></Link> : <button type="button" aria-label={item.category === "footwear" ? `Select size for ${item.name}` : `Add ${item.name} to cart`} onClick={() => item.category === "footwear" ? onQuickView(item) : addToCart(item)} className="w-9 h-9 bg-white rounded-full grid place-items-center shadow-md"><MdOutlineShoppingCart size={18}/></button>)}
      </div>
    </div>
    <div className={`flex-1 ${view === "list" ? "text-left p-3" : "p-3 text-center"}`}>
      <p className="text-[11px] text-gray-500 mb-1">{item.reference ? "Aarong · authorized reference" : item.illustration ? "Illustrative product concept" : item.brand}</p>
      <Link to={`/product/${item.id}`}><h3 className="font-semibold text-gray-800 mb-2 hover:text-[#891b1b] text-sm leading-snug">{item.name}</h3></Link>
      <span className="text-[#891b1b] font-bold text-base">{item.reference ? "Catalogue reference" : formatPrice(item.price)}</span>
      {view === "list" && <p className="text-sm text-gray-600 mt-3">{item.description}</p>}
    </div>
  </article>;
}
