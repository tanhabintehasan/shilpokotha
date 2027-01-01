import React from "react";
import { BrowserRouter, Route, Routes, Navigate, useParams } from "react-router-dom";
import "./App.css";
import { ShopProvider } from "./Context/ShopContext";
import { CartProvider } from "./Context/CartContext";
import Header from "./client/components/Header";
import Home from "./client/Pages/Home";
import Footer from "./client/components/Footer";
import IconSection from "./client/components/IconSection";
import { PageMeta, RouteEffects, Catalog, ProductDetail, Cart, Wishlist, Compare, Checkout, Orders, Account, Blog, Article, Help, About, Contact, Policies, NotFound } from "./store/StorePages";
import { categorySlug, getCategory } from "./store/catalog";

function LegacyCategory() {
  const {legacy,subcategory} = useParams();
  const category = getCategory(legacy);
  if(!category) return <NotFound/>;
  return <Navigate replace to={`/category/${categorySlug(legacy)}${subcategory ? "/"+encodeURIComponent(subcategory) : ""}`}/>;
}
export function Storefront() {
  return <ShopProvider><CartProvider>
    <RouteEffects/><Header/>
    <main id="main-content" className="min-h-screen">
      <Routes>
        <Route path="/" element={<><PageMeta/><Home/></>}/>
        <Route path="/shop" element={<Catalog/>}/>
        <Route path="/productlisting" element={<Catalog/>}/>
        <Route path="/products" element={<Catalog/>}/>
        <Route path="/category/:category/:subcategory?" element={<Catalog/>}/>
        <Route path="/products/:category/:subcategory?" element={<Catalog/>}/>
        <Route path="/product/:id" element={<ProductDetail/>}/>
        <Route path="/cart" element={<Cart/>}/>
        <Route path="/wishlist" element={<Wishlist/>}/>
        <Route path="/compare" element={<Compare/>}/>
        <Route path="/checkout" element={<Checkout/>}/>
        <Route path="/order-tracking" element={<Orders/>}/>
        <Route path="/myoder" element={<Navigate replace to="/order-tracking"/>}/>
        <Route path="/myorders" element={<Navigate replace to="/order-tracking"/>}/>
        <Route path="/login" element={<Account/>}/>
        <Route path="/register" element={<Account/>}/>
        <Route path="/myaccount" element={<Account/>}/>
        <Route path="/blog" element={<Blog/>}/>
        <Route path="/blog/:id" element={<Article/>}/>
        <Route path="/help-center" element={<Help/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/contact" element={<Contact/>}/>
        <Route path="/shipping-returns" element={<Policies type="shipping"/>}/>
        <Route path="/privacy" element={<Policies type="privacy"/>}/>
        <Route path="/terms" element={<Policies type="terms"/>}/>
        <Route path="/adminlogin" element={<NotFound/>}/>
        <Route path="/admindashboard/*" element={<NotFound/>}/>
        <Route path="/:legacy/:subcategory?" element={<LegacyCategory/>}/>
        <Route path="*" element={<NotFound/>}/>
      </Routes>
    </main>
    <IconSection/><Footer/>
  </CartProvider></ShopProvider>;
}
export default function App() { return <BrowserRouter><Storefront/></BrowserRouter>; }
