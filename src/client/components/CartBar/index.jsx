import React from "react";
import { Drawer } from "@mui/material";
import { Link } from "react-router-dom";
import { MdClose, MdRemove, MdAdd } from "react-icons/md";
import { useCart } from "../../../Context/CartContext";
import { formatPrice } from "../../../store/catalog";

export default function CartBar() {
  const {cartItems,totalAmount,removeItem,updateQty,isCartOpen,setIsCartOpen}=useCart();
  const close=()=>setIsCartOpen(false);
  return <Drawer anchor="right" open={isCartOpen} onClose={close}>
    <div className="sk-drawer" role="dialog" aria-label="Shopping cart">
      <header><h2>Shopping cart ({cartItems.reduce((n,i)=>n+i.qty,0)})</h2><button onClick={close} aria-label="Close cart" className="sk-icon"><MdClose size={22}/></button></header>
      <div className="sk-drawer-list">{cartItems.length===0?<p>Your cart is empty.</p>:cartItems.map(i=><div className="sk-line-item" key={i.productId+"-"+i.size}><Link to={`/product/${i.productId}`} onClick={close}><img src={i.img} alt={i.name}/></Link><div className="sk-item-info"><strong>{i.name}</strong><span>{i.size} · {formatPrice(i.price)}</span><div className="sk-quantity"><button aria-label="Decrease quantity" disabled={i.qty<=1} onClick={()=>updateQty(i.productId,i.size,-1)}><MdRemove/></button><output>{i.qty}</output><button aria-label="Increase quantity" disabled={i.qty>=99} onClick={()=>updateQty(i.productId,i.size,1)}><MdAdd/></button></div></div><div className="sk-item-end"><strong>{formatPrice(i.qty*i.price)}</strong><button className="sk-text-link" onClick={()=>removeItem(i.productId,i.size)}>Remove</button></div></div>)}</div>
      <footer>{cartItems.length>0&&<><strong>Preview subtotal: {formatPrice(totalAmount)}</strong><Link to="/cart" className="sk-button sk-secondary" onClick={close}>View cart</Link><Link to="/checkout" className="sk-button" onClick={close}>Checkout preview</Link></>}<button onClick={close} className="sk-text-link">Continue shopping</button></footer>
    </div>
  </Drawer>;
}
