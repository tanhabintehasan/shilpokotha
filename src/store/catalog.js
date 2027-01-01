import { productData } from "../client/components/ProductData/index.jsx";
import { previewProducts } from "./previewProducts";
import { referenceProducts } from "./referenceProducts";

// Static storefront data recovered from the original public homepage.
// These are preview products, not verified inventory or offers.
export const categories = [
  { slug: "fashion", name: "Saree & Fashion", short: "Fashion", image: "/Fashion.jpg", description: "Traditional silhouettes, textiles and artisan-inspired clothing." },
  { slug: "bags", name: "Craft Bags", short: "Bags", image: "/Craft Bag.webp", description: "Discover the artistry behind handcrafted bags and natural materials." },
  { slug: "footwear", name: "Footwear", short: "Footwear", image: "/Footware.webp", description: "Explore traditional and everyday footwear." },
  { slug: "beauty", name: "Skin Care", short: "Beauty", image: "/Beauty.webp", description: "Explore the natural beauty collection." },
  { slug: "home-decor", name: "Home Decor", short: "Home Decor", image: "/Home Decor.webp", description: "Bring the warmth of Bangladeshi craftsmanship into your home." },
  { slug: "jewellery", name: "Jewellery", short: "Jewellery", image: "/Jewellery.jpg", description: "Explore adornments inspired by heritage and handmade details." },
  { slug: "wellness", name: "Wellness", short: "Wellness", image: "/Wellness.jpg", description: "Discover the wellness collection." },
  { slug: "handloom", name: "Handloom", short: "Handloom", image: "/handloom.png", description: "Celebrate the beauty of woven textiles and traditional craft." },
  { slug: "pottery", name: "Pottery", short: "Pottery", image: "/Pottery.webp", description: "Explore earthy forms and clay craftsmanship." },
  { slug: "wood-craft", name: "Wood Craft", short: "Wood Craft", image: "/WoodCraft.jfif", description: "Discover the beauty of traditional woodwork." },
];

const aliases = {
  saree: "fashion", "saree-fashion": "fashion", "craft-bags": "bags",
  "hand-bags": "bags", "tote-bags": "bags", "jute-bags": "bags", backpacks: "bags",
  footware: "footwear", "traditional-footwear": "footwear", "leather-sandals": "footwear", flats: "footwear", sneakers: "footwear",
  "skin-care": "beauty", "multani-mati": "beauty", "herbal-soaps": "beauty", "natural-face-packs": "beauty",
  "bamboo-cane": "home-decor", "pottery-clay": "pottery", textiles: "handloom", "brass-bellmetal": "home-decor", "other-products": "home-decor",
  ethnic: "fashion", "face-packs": "beauty", traditional: "fashion", handcrafted: "fashion", contemporary: "fashion", winter: "fashion",
  gold: "jewellery", silver: "jewellery", tribal: "jewellery", handmade: "jewellery",
  "herbal-oils": "wellness", "natural-teas": "wellness", "traditional-remedies": "wellness",
};

export const slugify = (value = "") => String(value).toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const categorySlug = (value = "") => aliases[slugify(value)] || slugify(value);
export const getCategory = (slug) => categories.find(c => c.slug === categorySlug(slug || ""));
const fashionNames = [
  "Floral Heritage Fashion Edit", "Pastel Green & Pink Fashion Edit", "Festive Three-piece Fashion Edit",
  "Embroidered Kurta Collection", "Blue Printed Long Kurta", "Botanical Print Scarf",
  "Floral Printed Shawl", "Dark Floral Printed Kurta", "Golden Heritage Waistcoat",
  "Purple Panjabi", "Striped Panjabi", "Olive Patterned Waistcoat", "Blue Floral Panjabi",
  "Magenta Panjabi", "Rust Patterned Panjabi", "Ivory Embroidered Panjabi",
];
export const products = [...productData.map((p) => {
  const price = Number(String(p.price).replace(/,/g, ""));
  return {
    id: String(p.id), _id: String(p.id),
    name: fashionNames[p.id - 1] || p.name,
    brand: p.brand, price: price > 0 ? price : null,
    category: "fashion", sizes: [6,7].includes(p.id) ? ["Standard"] : ["Standard","S","M","L","XL"], image: `/Product${p.id}.webp`, imageURL: `/Product${p.id}.webp`,
    description: "An item from Shilpo Kotha’s original heritage-fashion showcase. Material, measurements, availability and final pricing will be confirmed when the live catalogue is connected.",
    preview: true,
  };
}), ...referenceProducts, ...previewProducts];
export const getProduct = (id) => products.find(p => p.id === String(id));
export const formatPrice = (price) => Number.isFinite(price) && price > 0 ? `৳${price.toLocaleString("en-BD")}` : "Price on request";
export const filterProducts = ({ category = "", query = "", sort = "featured", pricedOnly = false } = {}) => {
  const cat = categorySlug(category);
  const q = query.trim().toLowerCase();
  const result = products.filter(p => (!cat || cat === "all" || p.category === cat)
    && (!q || [p.name, p.brand, p.category, p.description].join(" ").toLowerCase().includes(q))
    && (!pricedOnly || p.price > 0));
  if (sort === "price-low") result.sort((a,b) => (a.price || Infinity) - (b.price || Infinity));
  if (sort === "price-high") result.sort((a,b) => (b.price || 0) - (a.price || 0));
  if (sort === "name") result.sort((a,b) => a.name.localeCompare(b.name));
  return result;
};

export const homeSlides = ["Slide1.png","Slide2.png","Slide3.jpg","Slide4.png","Slide5.png","Slide6.webp"].map((image, i) => ({ _id: "slide-"+i, imageURL: "/"+image, name: "Bangladeshi handcrafted fashion" }));
export const bannerSlides = [
  { name: "Welcome to Our Store", imageURL: "/bannerimg.png" },
  { name: "New Arrivals", imageURL: "/Bannerimg2.png" },
  { name: "Summer Collection", imageURL: "/Bannerimg3.jpg" },
  { name: "Big Discounts", imageURL: "/Bannerimg4.png" },
];
export const articles = [
  { id: "jamdani", name: "Jamdani: Weaving Threads of Heritage", imageURL: "/jamdaniblog.jpg", category: "Handloom", intro: "A closer look at the beauty and craftsmanship behind Bangladesh’s treasured woven textiles.", paragraphs: ["The delicate motifs and rhythm of a handwoven textile tell a story of care and patience. Jamdani is admired for the way patterns become part of the cloth itself.", "When exploring a woven piece, look at the details, feel of the textile and the way its design reflects the maker’s craft. Treat delicate garments gently and follow the care instructions supplied by the maker."] },
  { id: "nakshi-kantha", name: "The Art of Nakshi Kantha", imageURL: "/nakhshikhata.jpg", category: "Craft", intro: "Discover the stories embroidered into traditional quilts and textiles.", paragraphs: ["Nakshi Kantha celebrates the expressive possibilities of a simple stitch. Repeated lines, shapes and motifs can transform fabric into an object of meaning.", "Bring handcrafted textiles into everyday life with thoughtful styling and patient care. Each piece invites us to notice the details rather than rush past them."] },
  { id: "clay-pottery", name: "Clay Pottery: Soul of the Soil", imageURL: "/clayblog.jpg", category: "Pottery", intro: "From earth to everyday objects, explore the quiet beauty of clay craftsmanship.", paragraphs: ["Clay brings an unmistakable texture and warmth to a space. The curves, surfaces and tones of pottery are part of its character.", "When choosing a decorative ceramic piece, consider its purpose and how it will sit beside other materials in your home. Only use pieces for food or liquids when the maker confirms they are suitable."] },
  { id: "traditional-wellness", name: "Traditional Wellness Secrets", imageURL: "/wellnessblog.jpg", category: "Wellness", intro: "Explore the mindful rituals and everyday traditions that inspire the wellness collection.", paragraphs: ["Wellness can begin with a moment of calm, a restorative routine and appreciation for the materials around us.", "Our wellness showcase highlights culture and everyday rituals. Product ingredients and instructions will be provided when the live collection is connected. This is an editorial feature, not medical advice."] }
];
