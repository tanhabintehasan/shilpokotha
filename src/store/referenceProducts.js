// Authorized retailer reference photography, not Shilpo Kotha inventory.
// Product names, photo angles and original pages correspond to Aarong listings.
const reference = (id, category, name, slug, photoCount) => {
  const images = Array.from({length: photoCount}, (_,i) => `/catalogue/${id}-${i+1}.webp`);
  return {
    id, _id: id, name, category, brand: "Aarong · Catalogue reference",
    price: null, sizes: ["Standard"], image: images[0], imageURL: images[0], images,
    preview: true, reference: true, illustration: true,
    sourceUrl: `https://www.aarong.com/bgd/${slug}.html`,
    imageCredit: "Photography: Aarong · used with permission for catalogue preview",
    description: "A real product from Aarong included as an authorized visual catalogue reference. This item is not Shilpo Kotha inventory and is not offered for sale here.",
  };
};
export const referenceProducts = [
  reference("aarong-jute", "bags", "Beige / Olive Jute-Cotton Bag", "beige-olive-jute-cotton-bag-0940000096673", 3),
  reference("aarong-sandal", "footwear", "Coffee Genuine Leather Sandal", "coffee-genuine-leather-sandal", 3),
  reference("aarong-vase", "home-decor", "Clay Flower Vase", "clay-flower-vase-1150000000328", 1),
  reference("aarong-earrings", "jewellery", "Mina Detailed Oxidized Silver Earrings", "mina-detailed-oxidized-silver-earrings-0830000046605", 1),
  reference("aarong-mug", "pottery", "White Ceramic Mug", "white-ceramic-mug-0920000002482", 1),
  reference("aarong-tray", "wood-craft", "Gamari Wooden Tray", "gamari-wooden-tray-0890000097777", 2),
];
