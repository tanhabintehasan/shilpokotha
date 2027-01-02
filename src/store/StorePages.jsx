import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { ArrowRight, ArrowLeft, Grid2X2, List, Heart, ShoppingBag, Minus, Plus, X, GitCompareArrows, Check, Package, Search, Truck, ShieldCheck, BookOpen } from "lucide-react";
import { articles, categories, getCategory, getProduct, filterProducts, formatPrice } from "./catalog";
import { readLocal, writeLocal } from "./localState";
import { useCart } from "../Context/CartContext";
import { useShop } from "../Context/ShopContext";
import ProductItem from "../client/components/ProductItem/Index";
import ProductZoom from "../client/components/ProductZoom";
import "./store.css";

const BASE = "Shilpo Kotha";
const ORDER_KEY = "shilpokotha.preview.last-order.v1";
export function PageMeta({ title, description, noindex = false }) {
  const { pathname } = useLocation();
  useEffect(() => {
    document.title = title ? `${title} | ${BASE}` : `${BASE} | Bangladeshi Handcrafted Fashion`;
    const setMeta = (name, content) => {
      let el = document.querySelector(`meta[name="${name}"]`);
      if (!el) { el = document.createElement("meta"); el.name = name; document.head.append(el); }
      el.content = content;
    };
    setMeta("description", description || "Explore Bangladeshi handcrafted fashion, artisan collections and stories from Shilpo Kotha.");
    setMeta("robots", noindex ? "noindex,follow" : "index,follow");
    let el = document.querySelector('link[rel="canonical"]');
    if (!el) { el = document.createElement("link"); el.rel = "canonical"; document.head.append(el); }
    el.href = new URL(pathname, "https://shilpokotha.vercel.app").href;
  }, [title, description, pathname, noindex]);
  return null;
}
export function RouteEffects() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}
const ButtonLink = ({to, children, secondary=false}) => <Link className={secondary ? "sk-button sk-secondary" : "sk-button"} to={to}>{children}</Link>;
const Notice = ({children}) => <div className="sk-notice" role="status">{children}</div>;
const Breadcrumb = ({children}) => <nav aria-label="Breadcrumb" className="sk-breadcrumb"><Link to="/">Home</Link><span>/</span>{children}</nav>;
const Empty = ({title, children, to="/shop", action="Explore the shop"}) => <div className="sk-empty"><ShoppingBag size={36}/><h2>{title}</h2><p>{children}</p><ButtonLink to={to}>{action} <ArrowRight size={16}/></ButtonLink></div>;
const Page = ({title, intro, children, noindex=false, description}) => <section className="sk-page"><PageMeta title={title} description={description || intro} noindex={noindex}/><Breadcrumb><span>{title}</span></Breadcrumb><header className="sk-heading"><h1>{title}</h1>{intro && <p>{intro}</p>}</header>{children}</section>;

export function Catalog() {
  const { category, subcategory } = useParams();
  const [params, setParams] = useSearchParams();
  const [view, setView] = useState("grid");
  const [quick, setQuick] = useState(null);
  const q = params.get("q") || "";
  const sort = params.get("sort") || "featured";
  const pricedOnly = params.get("priced") === "1";
  const selected = getCategory(category || params.get("category"));
  const unknown = category && !selected && category !== "all";
  const result = unknown ? [] : filterProducts({category:selected?.slug || "",query:q,sort,pricedOnly});
  const setFilter = (key, value) => {
    const next = new URLSearchParams(params);
    value ? next.set(key,value) : next.delete(key);
    setParams(next, {replace:true});
  };
  const title = q ? `Search results for “${q}”` : selected?.name || (unknown ? "Collection not found" : "Shop all collections");
  const intro = selected?.description || "Explore the colours, stories and artistry of Bangladeshi heritage.";
  return <Page title={title} intro={intro} noindex={!!q || !!unknown}>
    {selected && <div className="sk-collection"><div><span className="sk-eyebrow">Shilpo Kotha collection</span><h2>{selected.name}</h2><p>{intro}</p>{subcategory && <p className="sk-small">Browsing the main collection while subcategory inventory is being prepared.</p>}</div><img src={selected.image} alt={selected.name}/></div>}
    <div className="sk-catalog">
      <aside className="sk-filters"><h2>Collections</h2><Link className={!selected ? "active" : ""} to="/shop">All collections</Link>{categories.map(c => <Link className={selected?.slug === c.slug ? "active" : ""} key={c.slug} to={`/category/${c.slug}`}><img src={c.image} alt="" loading="lazy"/>{c.name}</Link>)}<hr/><label className="sk-check"><input type="checkbox" checked={pricedOnly} onChange={e=>setFilter("priced",e.target.checked?"1":"")}/> Show items with prices only</label><Link to={selected ? `/category/${selected.slug}` : "/shop"} className="sk-text-link">Clear filters</Link></aside>
      <div className="sk-results">
        <div className="sk-controls"><form className="sk-field-search" onSubmit={e=>{e.preventDefault();const value=new FormData(e.currentTarget).get("q");setFilter("q",String(value).trim());}} key={q}><Search size={18}/><input aria-label="Search collection" name="q" defaultValue={q} placeholder="Search this collection…"/><button type="submit">Search</button></form>
          <div className="sk-sort"><label>Sort <select value={sort} onChange={e=>setFilter("sort",e.target.value)}><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="name">Name: A–Z</option></select></label><button className={view==="grid"?"active":""} aria-label="Grid view" aria-pressed={view==="grid"} onClick={()=>setView("grid")}><Grid2X2 size={18}/></button><button className={view==="list"?"active":""} aria-label="List view" aria-pressed={view==="list"} onClick={()=>setView("list")}><List size={18}/></button></div>
        </div>
        <p className="sk-count" aria-live="polite">{result.length} {result.length===1?"item":"items"} · Catalogue preview</p>
        {result.length ? <div className={view==="grid"?"sk-product-grid":"sk-product-list"}>{result.map(p=><ProductItem key={p.id} item={p} view={view} onQuickView={setQuick}/>)}</div> :
          <Empty title={q ? "No matching products" : "This collection is being prepared"}>{q ? "Try a different search or explore all collections." : "The collection is available to explore, but individual products and prices have not been added to the live catalogue yet."}</Empty>}
        {!selected && !q && <div className="sk-category-grid">{categories.filter(c=>c.slug!=="fashion").map(c=><Link key={c.slug} to={`/category/${c.slug}`}><img src={c.image} alt={c.name} loading="lazy"/><strong>{c.name}</strong><ArrowRight size={16}/></Link>)}</div>}
      </div>
    </div>
    {quick && <QuickView product={quick} onClose={()=>setQuick(null)}/>}
  </Page>;
}

function ProductActions({product, onAdded}) {
  const {addToCart} = useCart();
  const {wishIds, addToWishlist, compareIds, toggleCompare} = useShop();
  const [qty,setQty] = useState(1);
  const sizes = product.sizes || (product.category === "fashion" ? ["Standard","S","M","L","XL"] : ["Standard"]);
  const [size,setSize] = useState(sizes[0]);
  const canBuy = product.price > 0;
  return <div className="sk-product-actions">
    <p className="sk-price">{product.reference ? "Catalogue reference" : formatPrice(product.price)}</p>
    <p className="sk-small">{product.reference ? "Not offered for sale by Shilpo Kotha" : canBuy ? "Preview price · final availability to be confirmed" : "Pricing and availability will be confirmed when the catalogue launches."}</p>
    {product.reference && <a className="sk-button sk-secondary sk-full" href={product.sourceUrl} target="_blank" rel="noopener noreferrer">View original Aarong listing <ArrowRight size={17}/></a>}
    {canBuy && <><div className="sk-quantity-row"><label>Size <select value={size} onChange={e=>setSize(e.target.value)}>{sizes.map(value=><option key={value}>{value}</option>)}</select></label><div><span>Quantity</span><Quantity qty={qty} minus={()=>setQty(q=>Math.max(1,q-1))} plus={()=>setQty(q=>Math.min(99,q+1))}/></div></div><button className="sk-button sk-full" onClick={()=>{if(addToCart(product,qty,size)) onAdded?.();}}><ShoppingBag size={19}/> Add to cart</button></>}
    <div className="sk-action-row"><button className="sk-button sk-secondary" aria-pressed={wishIds.includes(product.id)} onClick={()=>addToWishlist(product)}><Heart size={18} fill={wishIds.includes(product.id)?"currentColor":"none"}/> {wishIds.includes(product.id)?"Saved":"Save item"}</button><button className="sk-button sk-secondary" disabled={!compareIds.includes(product.id)&&compareIds.length>=4} onClick={()=>toggleCompare(product)} aria-pressed={compareIds.includes(product.id)}><GitCompareArrows size={18}/> {compareIds.includes(product.id)?"Added to compare":"Compare"}</button></div>
    {compareIds.includes(product.id) && <Link to="/compare" className="sk-text-link">View comparison ({compareIds.length})</Link>}
  </div>;
}
function Quantity({qty,minus,plus}) { return <div className="sk-quantity"><button type="button" aria-label="Decrease quantity" disabled={qty<=1} onClick={minus}><Minus size={17}/></button><output aria-label="Quantity">{qty}</output><button type="button" aria-label="Increase quantity" disabled={qty>=99} onClick={plus}><Plus size={17}/></button></div>; }
function QuickView({product,onClose}) {
  const ref=useRef(null);
  useEffect(()=>{ const dialog=ref.current; dialog.showModal(); return ()=>dialog.close();},[]);
  return <dialog ref={ref} className="sk-dialog" onCancel={e=>{e.preventDefault();onClose();}} onClick={e=>{if(e.target===ref.current)onClose();}}><div className="sk-dialog-body"><button className="sk-icon sk-close" aria-label="Close quick view" onClick={onClose}><X/></button><ProductZoom key={product.id} image={product.image} images={product.images} name={product.name}/><div><h2>{product.name}</h2><p>{product.description}</p>{product.imageCredit && <p className="sk-small">{product.imageCredit}</p>}<ProductActions product={product} onAdded={onClose}/><Link to={`/product/${product.id}`} className="sk-text-link">View full details <ArrowRight size={16}/></Link></div></div></dialog>;
}
export function ProductDetail() {
  const {id}=useParams();const product=getProduct(id);
  if (!product) return <Page title="Product not found" noindex><Empty title="This item is unavailable">Explore the rest of the collection.</Empty></Page>;
  return <section className="sk-page"><PageMeta title={product.name} description={product.description}/><Breadcrumb><Link to="/shop">Shop</Link><span>/</span><Link to={`/category/${product.category}`}>{getCategory(product.category)?.name || "Collection"}</Link><span>/</span><span>{product.name}</span></Breadcrumb>
    <div className="sk-detail"><div className="sk-photo"><ProductZoom key={product.id} image={product.image} images={product.images} name={product.name}/>{product.imageCredit && <p className="sk-small sk-image-credit">{product.imageCredit}</p>}</div><div className="sk-detail-info"><span className="sk-eyebrow">{product.reference ? "Aarong reference" : "Shilpo Kotha"} · {getCategory(product.category)?.name || "Collection"}</span><h1>{product.name}</h1><p>{product.description}</p><ProductActions key={product.id} product={product}/><div className="sk-detail-facts"><p><Truck size={19}/> Delivery information to be confirmed</p><p><ShieldCheck size={19}/> No payments are collected in this preview</p></div><details><summary>Product information</summary><p>Product materials, exact sizing and care instructions will be published with the verified catalogue.</p></details><details><summary>Delivery and returns</summary><p>Final delivery fees and return policies will be published before order-taking begins.</p></details></div></div>
    <h2 className="sk-section-heading">You may also like</h2><div className="sk-related">{filterProducts({category:product.category}).filter(p=>p.id!==id).slice(0,4).map(p=><ProductItem key={p.id} item={p}/>)}</div>
  </section>;
}

export function Cart() {
  const {cartItems,totalAmount,updateQty,removeItem}=useCart();
  return <Page title="Shopping cart" intro="Review the pieces you have selected." noindex>
    {!cartItems.length ? <Empty title="Your cart is empty">Discover something from our collections.</Empty> : <div className="sk-two-col"><div className="sk-panel">{cartItems.map(item=><div className="sk-line-item" key={item.productId+"-"+item.size}><Link to={`/product/${item.productId}`}><img src={item.img} alt={item.name}/></Link><div className="sk-item-info"><Link to={`/product/${item.productId}`}><strong>{item.name}</strong></Link><span>Size: {item.size} · {formatPrice(item.price)}</span><Quantity qty={item.qty} minus={()=>updateQty(item.productId,item.size,-1)} plus={()=>updateQty(item.productId,item.size,1)}/></div><div className="sk-item-end"><strong>{formatPrice(item.price*item.qty)}</strong><button type="button" className="sk-text-link" onClick={()=>removeItem(item.productId,item.size)}>Remove</button></div></div>)}<Link to="/shop" className="sk-text-link"><ArrowLeft size={16}/> Continue shopping</Link></div><Summary total={totalAmount}><ButtonLink to="/checkout">Review checkout <ArrowRight size={17}/></ButtonLink></Summary></div>}
  </Page>;
}
function Summary({total,children}) {return <aside className="sk-panel sk-summary"><h2>Order summary</h2><div><span>Items subtotal</span><strong>{formatPrice(total)}</strong></div><div><span>Delivery</span><span>Not calculated</span></div><div className="sk-total"><span>Preview subtotal</span><strong>{formatPrice(total)}</strong></div><Notice>Preview only. No payment or real order is processed.</Notice>{children}</aside>;}
export function Wishlist() {
  const {wishlistItems,removeFromWishlist}=useShop();const {addToCart}=useCart();
  return <Page title="Saved items" intro="Keep your favourite pieces together. Your wishlist is saved on this browser." noindex>
    {wishlistItems.length?<div className="sk-panel">{wishlistItems.map(p=><div className="sk-line-item" key={p.id}><Link to={`/product/${p.id}`}><img src={p.image} alt={p.name}/></Link><div className="sk-item-info"><Link to={`/product/${p.id}`}><strong>{p.name}</strong></Link><span>{p.reference ? "Catalogue reference" : formatPrice(p.price)}</span>{p.reference ? <ButtonLink to={`/product/${p.id}`}>View reference</ButtonLink> : p.category==="footwear" ? <ButtonLink to={`/product/${p.id}`}>Select size</ButtonLink> : <button disabled={!p.price} className="sk-button" onClick={()=>addToCart(p)}>Add to cart</button>}</div><button className="sk-text-link" onClick={()=>removeFromWishlist(p.id)}>Remove</button></div>)}</div>:<Empty title="Your wishlist is empty">Tap the heart on any product to save it.</Empty>}
  </Page>;
}
export function Compare() {
  const {compareIds,toggleCompare}=useShop();const products=compareIds.map(getProduct).filter(Boolean);
  return <Page title="Compare pieces" intro="Compare up to four products side by side." noindex>{products.length?<div className="sk-compare" style={{gridTemplateColumns:`repeat(${products.length}, minmax(180px, 1fr))`}}>{products.map(p=><div className="sk-panel" key={p.id}><Link to={`/product/${p.id}`}><img src={p.image} alt={p.name}/><h2>{p.name}</h2></Link><p>{p.reference ? "Catalogue reference" : formatPrice(p.price)}</p><p>Collection: {getCategory(p.category)?.name || "Collection"}</p><p>Availability: {p.reference ? "Not sold here" : "Pending"}</p><ButtonLink to={`/product/${p.id}`}>Product details</ButtonLink><button onClick={()=>toggleCompare(p)} className="sk-text-link">Remove</button></div>)}</div>:<Empty title="No products to compare">Open a product page and select Compare to get started.</Empty>}</Page>;
}

export function Checkout() {
  const {cartItems,totalAmount,clearCart}=useCart();
  const [confirmation,setConfirmation]=useState(null);
  const [delivery,setDelivery]=useState("local");
  const [agreed,setAgreed]=useState(false);
  if(confirmation)return <Page title="Preview saved" noindex><div className="sk-empty"><Check size={42}/><h2>Checkout preview complete</h2><p>Reference: {confirmation.id}. This was only saved on this browser. No order, payment or customer information was sent.</p><ButtonLink to="/order-tracking">Review preview reference</ButtonLink><ButtonLink to="/shop" secondary>Continue browsing</ButtonLink></div></Page>;
  return <Page title="Checkout preview" intro="Explore the checkout experience without submitting real customer details." noindex>
    {!cartItems.length?<Empty title="Your cart is empty">Add a priced preview item first.</Empty>:<div className="sk-two-col"><form className="sk-panel sk-checkout" onSubmit={e=>{e.preventDefault();if(!agreed)return;const record={id:"PREVIEW-"+(crypto.randomUUID?.()||Date.now().toString(36)).toString().slice(0,8).toUpperCase(),date:new Date().toISOString(),items:cartItems.map(({productId,name,price,qty,size})=>({productId,name,price,qty,size})),total:totalAmount,delivery};writeLocal(ORDER_KEY,record);setConfirmation(record);clearCart();}}>
      <Notice>This shop is in preview mode. Please do not enter personal contact, delivery or payment details. The live order service will be connected later.</Notice>
      <h2>Delivery method</h2><label className="sk-option"><input type="radio" checked={delivery==="local"} onChange={()=>setDelivery("local")}/> Delivery within Bangladesh <small>Fee to be confirmed</small></label><label className="sk-option"><input type="radio" checked={delivery==="international"} onChange={()=>setDelivery("international")}/> International delivery <small>Availability to be confirmed</small></label>
      <h2>Payment</h2><div className="sk-option"><ShieldCheck size={20}/> No payment required for this preview</div>
      <h2>Review items</h2>{cartItems.map(i=><div key={i.productId+i.size} className="sk-review"><span>{i.name} × {i.qty} ({i.size})</span><strong>{formatPrice(i.price*i.qty)}</strong></div>)}
      <label className="sk-check"><input type="checkbox" required checked={agreed} onChange={e=>setAgreed(e.target.checked)}/> I understand this is a test and will not place an actual order.</label><button className="sk-button sk-full" type="submit" disabled={!agreed}>Save checkout preview <ArrowRight size={18}/></button>
    </form><Summary total={totalAmount}><ButtonLink to="/cart" secondary>Edit cart</ButtonLink></Summary></div>}
  </Page>;
}

export function Orders() {
  const saved=readLocal(ORDER_KEY,null);
  const [reference,setReference]=useState("");
  const [result,setResult]=useState("");
  return <Page title="Order tracking" intro="Review your latest browser-local checkout preview." noindex><div className="sk-panel sk-narrow"><Notice>Live order tracking is not connected. Only the preview reference saved on this browser can be found.</Notice><form className="sk-checkout" onSubmit={e=>{e.preventDefault();setResult(saved?.id===reference.trim().toUpperCase()?"found":"missing");}}><label>Preview reference<input required value={reference} onChange={e=>setReference(e.target.value)} placeholder="PREVIEW-XXXXXXXX"/></label><button className="sk-button" type="submit"><Package size={18}/> Find reference</button></form>{saved && <button className="sk-text-link" onClick={()=>{setReference(saved.id);setResult("found");}}>Show latest preview ({saved.id})</button>}{result==="missing"&&<p role="status">No matching preview was found on this browser.</p>}{result==="found"&&saved&&<div className="sk-order-result"><h2>{saved.id}</h2><p>Saved locally · Not an actual order</p><p>{new Date(saved.date).toLocaleDateString()}</p>{saved.items.map(i=><div className="sk-review" key={i.productId+i.size}><span>{i.name} × {i.qty}</span><span>{formatPrice(i.price*i.qty)}</span></div>)}<strong>Preview subtotal: {formatPrice(saved.total)}</strong></div>}</div></Page>;
}

export function Account() {return <Page title="Your account" intro="Your personal shopping space." noindex><div className="sk-panel sk-narrow"><Notice>Customer sign-in and registration will be enabled when the secure backend is connected. This preview does not collect passwords or personal details.</Notice><h2>Browse as a guest</h2><p>Save favourites, compare products, manage your cart and test checkout on this device.</p><div className="sk-action-row"><ButtonLink to="/wishlist" secondary><Heart size={17}/> Saved items</ButtonLink><ButtonLink to="/cart" secondary><ShoppingBag size={17}/> My cart</ButtonLink><ButtonLink to="/order-tracking" secondary><Package size={17}/> Preview orders</ButtonLink></div><ButtonLink to="/shop">Continue shopping</ButtonLink></div></Page>;}

export function Blog() {return <Page title="Our tradition" intro="Stories of handcrafted fashion, cultural heritage and everyday artistry."><div className="sk-blog-grid">{articles.map(a=><article className="sk-blog-card" key={a.id}><Link to={`/blog/${a.id}`}><img src={a.imageURL} alt={a.name} loading="lazy"/></Link><div><span className="sk-eyebrow">{a.category}</span><h2><Link to={`/blog/${a.id}`}>{a.name}</Link></h2><p>{a.intro}</p><Link to={`/blog/${a.id}`} className="sk-text-link">Read article <ArrowRight size={16}/></Link></div></article>)}</div></Page>;}
export function Article() {const{id}=useParams();const a=articles.find(x=>x.id===id);if(!a)return <Page title="Article not found" noindex><Empty title="This article is unavailable" to="/blog" action="Read our stories">Explore our journal.</Empty></Page>;return <section className="sk-page"><PageMeta title={a.name} description={a.intro}/><Breadcrumb><Link to="/blog">Our tradition</Link><span>/</span><span>{a.name}</span></Breadcrumb><article className="sk-article"><img src={a.imageURL} alt={a.name}/><div><span className="sk-eyebrow">{a.category}</span><h1>{a.name}</h1><p className="sk-article-intro">{a.intro}</p>{a.paragraphs.map(p=><p key={p}>{p}</p>)}<ButtonLink to="/blog" secondary><ArrowLeft size={16}/> All stories</ButtonLink></div></article></section>;}

const faqs = [
  ["Can I place a real order?", "Not yet. The storefront is currently a preview. You can browse, create a cart and save a checkout preview on your device."],
  ["Are the products and prices final?", "The catalogue uses existing showcase imagery, authorized Aarong reference photos and original AI-created product concept images. Sample prices are for the Shilpo Kotha preview only. Verified product details and current stock will be published when the live inventory is connected."],
  ["How are shipping and delivery handled?", "Shipping options, fees and delivery estimates will be confirmed before live ordering begins."],
  ["What is the return policy?", "Return and exchange terms are being prepared. No real payments or orders are taken in this preview."],
  ["Where are my saved items?", "Your cart, favourites and latest checkout preview are stored only in your current browser. Clearing site data removes them."],
  ["Can I sign in?", "Customer accounts and real order tracking will be enabled when the secure backend is connected."],
];
export function Help() {return <Page title="Help centre" intro="Find answers to common questions about shopping with Shilpo Kotha."><div className="sk-two-col"><div className="sk-panel sk-faq">{faqs.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div><aside className="sk-panel"><h2>Explore support</h2><div className="sk-action-row"><ButtonLink to="/order-tracking" secondary>Track a preview</ButtonLink><ButtonLink to="/shipping-returns" secondary>Shipping & returns</ButtonLink><ButtonLink to="/contact" secondary>Contact information</ButtonLink></div></aside></div></Page>;}
export function About() {return <Page title="About Shilpo Kotha" intro="Rooted in tradition, crafted with love."><div className="sk-collection"><div><span className="sk-eyebrow">Bangladeshi heritage</span><h2>Celebrate the art in everyday life.</h2><p>Shilpo Kotha brings the beauty of Bangladeshi handcrafted fashion, textiles and decorative crafts into one colourful collection. Discover the materials, patterns and stories that inspire each collection.</p><ButtonLink to="/shop">Explore collections</ButtonLink></div><img src="/bannerimg.png" alt="Shilpo Kotha traditional fashion"/></div><div className="sk-panel"><h2>Our journal</h2><p>Explore the stories behind the craft, from woven textiles to pottery.</p><ButtonLink to="/blog" secondary><BookOpen size={17}/> Read our stories</ButtonLink></div></Page>;}
export function Contact() {return <Page title="Contact" intro="Information for getting in touch with Shilpo Kotha."><div className="sk-panel sk-narrow"><h2>Customer support</h2><p>Shilpo Kotha is preparing its live shopping service. Verified contact details and support hours will be published before launch.</p><Notice>For now, no contact form sends messages or collects personal information.</Notice><ButtonLink to="/help-center">Help centre</ButtonLink></div></Page>;}
export function Policies({type}) {const copy={shipping:["Shipping & returns","Delivery fees, regions, estimates and return eligibility will be published before the shop starts taking orders. No order is processed in the preview."],privacy:["Privacy","The preview saves only cart items, wishlist product IDs, comparison IDs and the latest test purchase summary in your browser’s local storage. It does not send customer checkout details to a backend. You can remove saved data by clearing this site’s browser storage."],terms:["Store terms","This is a storefront preview, not a live sale offer. Product availability, final prices, delivery terms and payments are not yet confirmed."]}[type];return <Page title={copy[0]}><div className="sk-panel sk-narrow"><p>{copy[1]}</p><ButtonLink to="/help-center" secondary>Help centre</ButtonLink></div></Page>;}
export function NotFound(){return <Page title="Page not found" noindex><Empty title="Let’s get you back to the shop">The page you are looking for may have moved.</Empty></Page>;}
