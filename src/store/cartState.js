import { getProduct } from "./catalog";
import { itemId } from "./localState";

const validSize = (p, size) => (p.sizes || ["Standard"]).includes(size) ? size : (p.sizes?.[0] || "Standard");
const clampQuantity = n => Math.min(99, Math.max(1, Math.floor(Number(n) || 1)));
export function restoreCart(saved) {
  if (!Array.isArray(saved)) return [];
  return saved.flatMap(item => {
    const p = getProduct(itemId(item));
    if (!p?.price) return [];
    return [{productId:p.id,name:p.name,img:p.image,price:p.price,qty:clampQuantity(item.qty),size:validSize(p,item.size)}];
  });
}
export function appendCart(items, product, quantity=1, size="Standard") {
  const p=getProduct(itemId(product));
  if(!p?.price) return items;
  size=validSize(p,size);
  const qty=clampQuantity(quantity);
  return items.some(i=>i.productId===p.id && i.size===size)
    ? items.map(i=>i.productId===p.id && i.size===size?{...i,qty:clampQuantity(i.qty+qty)}:i)
    : [...items,{productId:p.id,name:p.name,img:p.image,price:p.price,qty,size}];
}
export const changeCartQty=(items,id,size,delta)=>items.map(i=>i.productId===String(id)&&i.size===size?{...i,qty:clampQuantity(i.qty+(Number(delta)||0))}:i);
export const removeCartItem=(items,id,size)=>items.filter(i=>!(i.productId===String(id)&&i.size===size));
export const cartTotal=items=>items.reduce((sum,i)=>sum+i.price*i.qty,0);
