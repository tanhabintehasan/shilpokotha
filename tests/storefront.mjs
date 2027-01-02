import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { createServer } from "vite";
import React from "react";
import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
const server=await createServer({server:{middlewareMode:true},appType:"custom",ssr:{noExternal:[/@mui/,/@emotion/]}});
try {
  const { Storefront } = await server.ssrLoadModule("/src/App.jsx");
  const { filterProducts, getProduct, getCategory, products, categories, formatPrice } = await server.ssrLoadModule("/src/store/catalog.js");
  const { restoreCart, appendCart, changeCartQty, removeCartItem, cartTotal } = await server.ssrLoadModule("/src/store/cartState.js");
  const { readLocal, writeLocal } = await server.ssrLoadModule("/src/store/localState.js");
  const storage=new Map();
  Object.defineProperty(globalThis,"localStorage",{configurable:true,value:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)}});
  assert.equal(products.length,40);
  assert.equal(new Set(products.map(p=>p.id)).size,products.length);
  for(const category of categories) assert.ok(filterProducts({category:category.slug}).length>=2,category.slug);
  for(const product of products) for(const image of product.images || [product.image]) assert.ok(existsSync("public"+image),image);
  assert.equal(products.filter(p=>p.reference).length,6);
  assert.equal(getProduct("aarong-jute").images.length,3);
  assert.ok(getProduct("aarong-jute").sourceUrl.startsWith("https://www.aarong.com/"));
  assert.equal(filterProducts({query:"Panjabi"}).length,6);
  assert.equal(filterProducts({pricedOnly:true}).length,26);
  assert.equal(filterProducts({category:"craft-bags"}).length,3);
  assert.equal(getCategory("craft-bags").slug,"bags");
  assert.equal(getCategory("face-packs").slug,"beauty");
  assert.equal(formatPrice(getProduct("9").price),"Price on request");
  assert.equal(filterProducts({sort:"price-low"})[0].price,290);
  let cart=appendCart([],getProduct("1"),2,"M");
  cart=appendCart(cart,getProduct("1"),1,"M");
  assert.equal(cart[0].qty,3);
  assert.equal(cartTotal(cart),7350);
  cart=changeCartQty(cart,"1","M",-2);
  assert.equal(cart[0].qty,1);
  cart=changeCartQty(cart,"1","M",-10);
  assert.equal(cart[0].qty,1);
  cart=appendCart(cart,getProduct("9"),1,"M");
  assert.equal(cart.length,1);
  cart=appendCart(cart,getProduct("1"),1,"L");
  assert.equal(cart.length,2);
  writeLocal("shilpokotha.preview.cart.v1",cart);
  assert.equal(cartTotal(restoreCart(readLocal("shilpokotha.preview.cart.v1",[]))),4900);
  assert.equal(removeCartItem(cart,"1","M").length,1);
  let shoes=appendCart([],getProduct("tan-sandals"),2,"EU 39");
  assert.equal(shoes[0].size,"EU 39");
  assert.equal(cartTotal(shoes),2900);
  assert.equal(restoreCart([{...shoes[0],size:"Invalid"}])[0].size,"EU 36");
  assert.equal(appendCart([],getProduct("jute-tote"),1)[0].name,"Natural Jute Tote");
  const paths = [
    ["/","Bangladeshi Handcrafted Fashion"],["/shop","Shop all collections"],["/shop?q=Panjabi","Search results"],["/category/bags","Craft Bags"],["/products/traditional","Saree"],["/category/footwear/traditional","Footwear"],["/product/1","Floral Heritage Fashion Edit"],["/product/jute-tote","Open zoom gallery for Natural Jute Tote"],["/product/aarong-jute","View original Aarong listing"],["/product/tan-sandals","EU 39"],["/product/9","Price on request"],["/product/missing","Product not found"],["/cart","Shopping cart"],["/wishlist","Saved items"],["/compare","Compare pieces"],["/checkout","Checkout preview"],["/order-tracking","Order tracking"],["/login","Your account"],["/myaccount","Your account"],["/blog","Our tradition"],["/blog/jamdani","Jamdani: Weaving Threads of Heritage"],["/help-center","Help centre"],["/about","About Shilpo Kotha"],["/contact","Contact"],["/shipping-returns","Shipping"],["/privacy","Privacy"],["/terms","Store terms"],["/unknown-page","Page not found"]
  ];
  // Every canonical category link and the historical /products/ alias must
  // render actual catalogue items, including the reported footwear deep link.
  for (const category of categories) {
    const first = filterProducts({category:category.slug})[0];
    for (const prefix of ["/category/", "/products/"]) {
      paths.push([prefix+category.slug, 'href="/product/'+first.id+'"']);
    }
  }
  paths.push(["/category/footwear?sort=price-low", 'href="/product/tan-sandals"']);
  const canonicalOrigin = "https://shilpokotha.vercel.app";
  const sitemap = readFileSync("public/sitemap.xml","utf8");
  const locations = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match=>match[1]);
  assert.ok(locations.length > 0);
  for (const location of locations) assert.equal(new URL(location).origin,canonicalOrigin);
  for (const {slug} of categories) assert.ok(locations.includes(canonicalOrigin+"/category/"+slug));
  assert.ok(readFileSync("public/robots.txt","utf8").includes("Sitemap: "+canonicalOrigin+"/sitemap.xml"));
  assert.ok(readFileSync("index.html","utf8").includes(canonicalOrigin+"/bannerimg.png"));
  for(const [path,needle] of paths){
    console.log("Testing",path);
    const html=renderToString(React.createElement(MemoryRouter,{initialEntries:[path]},React.createElement(Storefront)));
    assert.ok(html.includes(needle),path+" missing "+needle);
    if (path.startsWith("/category/") || path.startsWith("/products/")) assert.ok(!html.includes("Page not found"),path+" rendered not-found");
    console.log("PASS",path);
  }
  console.log("PASS catalogue filters, price sorting, unpriced items, cart quantity limits, variants, persistence and route rendering");
} finally { await server.close(); }
