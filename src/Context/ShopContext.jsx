import React, { createContext, useState, useEffect, useContext } from "react";
import { getProduct } from "../store/catalog";
import { readLocal, writeLocal, itemId } from "../store/localState";
export const ShopContext = createContext();
const WISH = "shilpokotha.preview.wishlist.v1", COMPARE = "shilpokotha.preview.compare.v1";
const load = key => { const value = readLocal(key, []); return Array.isArray(value) ? [...new Set(value.map(String))].filter(id => getProduct(id)) : []; };
export function ShopProvider({ children }) {
  const [wishIds, setWishIds] = useState(() => load(WISH));
  const [compareIds, setCompareIds] = useState(() => load(COMPARE).slice(0,4));
  const [isWishOpen, setIsWishOpen] = useState(false);
  useEffect(() => writeLocal(WISH, wishIds), [wishIds]);
  useEffect(() => writeLocal(COMPARE, compareIds), [compareIds]);
  const wishlistItems = wishIds.map(id => ({ ...getProduct(id), productId: getProduct(id) }));
  const addToWishlist = product => { const id = itemId(product); if (!getProduct(id)) return; setWishIds(ids => ids.includes(id) ? ids.filter(x => x !== id) : [...ids, id]); };
  const removeFromWishlist = id => setWishIds(ids => ids.filter(x => x !== String(id)));
  const toggleCompare = product => { const id = itemId(product); if (!getProduct(id)) return; setCompareIds(ids => ids.includes(id) ? ids.filter(x => x !== id) : ids.length < 4 ? [...ids,id] : ids); };
  return <ShopContext.Provider value={{wishlistItems, wishIds, compareIds, addToWishlist, removeFromWishlist, isWishOpen, setIsWishOpen, toggleCompare}}>{children}</ShopContext.Provider>;
}
export function useShop() { return useContext(ShopContext); }
