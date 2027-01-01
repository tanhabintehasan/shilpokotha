// Illustrative catalogue entries. These are original AI-generated product
// concepts for testing the storefront, not items offered for sale by any retailer.
const sample = (id, category, name, price, description, sizes = ["Standard"]) => ({
  id, _id: id, category, name, price, description, sizes,
  brand: "Shilpo Kotha", preview: true,
  image: `/catalogue/${id}.webp`, imageURL: `/catalogue/${id}.webp`,
  imageCredit: "AI-created concept photography · illustrative only",
  illustration: true,
});

export const previewProducts = [
  sample("jute-tote", "bags", "Natural Jute Tote", 890, "An everyday tote concept with woven geometric stripes and a natural jute palette."),
  sample("embroidered-bag", "bags", "Rust Floral Embroidered Shoulder Bag", 1250, "A shoulder bag concept celebrating floral embroidery in a warm rust palette."),
  sample("tan-sandals", "footwear", "Tan Hand-stitched Sandals", 1450, "An easy-wearing sandal concept featuring visible stitching and a warm tan finish.", ["EU 36","EU 37","EU 38","EU 39","EU 40","EU 41","EU 42"]),
  sample("maroon-flats", "footwear", "Maroon Embroidered Flats", 1390, "A pair of embroidered flat shoes inspired by traditional decorative textiles.", ["EU 36","EU 37","EU 38","EU 39","EU 40","EU 41"]),
  sample("herbal-soap", "beauty", "Botanical Soap Bar Concept", 290, "A small-batch soap concept. Ingredients, weight and suitability are not yet verified."),
  sample("ceramic-cosmetic-jar", "beauty", "Ceramic Care Jar Concept", 490, "A minimalist care-product jar concept with a ceramic finish. Contents are not specified."),
  sample("blue-vase", "home-decor", "Blue & Cream Painted Vase", 1250, "Decorative ceramic vessel concept with a painted blue and cream motif."),
  sample("cane-basket", "home-decor", "Woven Cane Storage Basket", 1100, "A round storage basket concept with a natural woven finish."),
  sample("silver-necklace", "jewellery", "Oxidised-look Necklace & Earrings", 1450, "An antique silver-tone jewellery concept. Metal composition is not verified."),
  sample("brass-earrings", "jewellery", "Blue Enamel Hoop Earrings", 520, "Small warm-metal-tone hoops with blue decorative accents; materials are not verified."),
  sample("amber-ritual-bottle", "wellness", "Amber Ritual Bottle Concept", 460, "An amber bottle concept for an everyday ritual collection. Contents and usage have not been specified."),
  sample("loose-tea-jar", "wellness", "Loose-leaf Tea Jar Concept", 390, "A tea-collection visual concept. Ingredients and suitability are not verified."),
  sample("indigo-scarf", "handloom", "Indigo Stripe Handloom Scarf", 950, "A woven scarf concept with subtle indigo stripes over a cream base."),
  sample("rose-throw", "handloom", "Dusty Rose Woven Throw", 1850, "A soft-toned textile concept featuring a geometric woven border."),
  sample("blue-cup", "pottery", "Blue & White Cup and Saucer", 690, "A painted pottery cup and saucer concept. Food-safe certification is not yet verified."),
  sample("terracotta-planter", "pottery", "Engraved Terracotta Planter", 750, "A warm earth-tone decorative planter with a carved geometric texture."),
  sample("wood-tray", "wood-craft", "Curved Wooden Serving Tray", 1290, "A wooden tray concept with gently curved sides and visible grain; intended use is unverified."),
  sample("wood-bowls", "wood-craft", "Polished Wooden Bowl Pair", 990, "Two decorative wooden bowls celebrating the natural character of wood grain."),
];
