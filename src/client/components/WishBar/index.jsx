import React from "react";
import { Drawer } from "@mui/material";
import { Link } from "react-router-dom";
import { MdClose } from "react-icons/md";
import { useShop } from "../../../Context/ShopContext";
import { useCart } from "../../../Context/CartContext";
import { formatPrice } from "../../../store/catalog";
export default function WishBar(){
  const {wishlistItems,removeFromWishlist,isWishOpen,setIsWishOpen}=useShop();
  const {addToCart}=useCart();const close=()=>setIsWishOpen(false);
  return <Drawer anchor="right" open={isWishOpen} onClose={close}><div className="sk-drawer" role="dialog" aria-label="Wishlist"><header><h2>Saved items ({wishlistItems.length})</h2><button onClick={close} aria-label="Close wishlist" className="sk-icon"><MdClose size={22}/></button></header><div className="sk-drawer-list">{wishlistItems.length?wishlistItems.map(p=><div className="sk-line-item" key={p.id}><Link to={`/product/${p.id}`} onClick={close}><img src={p.image} alt={p.name}/></Link><div className="sk-item-info"><strong>{p.name}</strong><span>{formatPrice(p.price)}</span><button disabled={!p.price} onClick={()=>{close();addToCart(p);}} className="sk-button">Add to cart</button></div><button className="sk-text-link" onClick={()=>removeFromWishlist(p.id)}>Remove</button></div>):<p>Your wishlist is empty. Save items using the heart on each product.</p>}</div><footer><Link to="/wishlist" className="sk-button" onClick={close}>View wishlist</Link><button onClick={close} className="sk-text-link">Continue shopping</button></footer></div></Drawer>;
}
