import React, { createContext, useContext, useState, useEffect, useMemo } from "react";
import { readLocal, writeLocal, itemId } from "../store/localState";
import { getProduct } from "../store/catalog";
import { restoreCart, appendCart, changeCartQty, removeCartItem, cartTotal } from "../store/cartState";
export const CartContext = createContext();
const KEY = "shilpokotha.preview.cart.v1";
export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(()=>restoreCart(readLocal(KEY, [])));
  const [isCartOpen, setIsCartOpen] = useState(false);
  useEffect(() => writeLocal(KEY, cartItems), [cartItems]);
  const totalAmount = useMemo(() => cartTotal(cartItems), [cartItems]);
  const addToCart = (product, quantity = 1, size = "Standard") => {
    if (!getProduct(itemId(product))?.price) return false;
    setCartItems(items=>appendCart(items,product,quantity,size));
    setIsCartOpen(true);
    return true;
  };
  const updateQty = (id, size, delta) => setCartItems(items=>changeCartQty(items,id,size,delta));
  const removeItem = (id, size) => setCartItems(items=>removeCartItem(items,id,size));
  const clearCart = () => setCartItems([]);
  return <CartContext.Provider value={{cartItems,totalAmount,addToCart,updateQty,removeItem,clearCart,isCartOpen,setIsCartOpen}}>{children}</CartContext.Provider>;
}
export function useCart() { return useContext(CartContext); }
