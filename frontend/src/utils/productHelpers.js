const SOLD_OUT_NAMES = [
  "strawberry & champagne",
  "strawberry and champagne",
  "bare vanilla",
];

const isMistProduct = (name) =>
  name.includes("mist") ||
  (!name.includes("lotion") && !name.includes("cream") && !name.includes("set"));

const MINI_BOX_SCENTS = [
  "Love Spell",
  "Bare Vanilla",
  "Aqua Kiss",
  "Pure Seduction",
  "Velvet Petals",
  "Coconut Passion",
  "Pear Glacé",
  "Amber Romance",
  "Bombshell",
];

export const normalizeProductName = (name = "") =>
  name.toLowerCase().replace(/\s+/g, " ").trim();

export const isSoldOutProduct = (product) => {
  if (!product) return false;
  if (product.stock === 0) return true;
  const name = normalizeProductName(product.name || product.Title || "");
  return SOLD_OUT_NAMES.some((soldOut) => {
    if (!name.includes(soldOut)) return false;
    // Only mark mist variants sold out for these scents (not lotions)
    return isMistProduct(name);
  });
};

export const isMiniBoxProduct = (product) => {
  const name = normalizeProductName(product?.name || product?.Title || "");
  return name.includes("mini box") || name.includes("minibox");
};

export const getMiniBoxScents = () => [...MINI_BOX_SCENTS];

/** Local high-res image overrides when CMS media is tiny/blurry */
const IMAGE_OVERRIDES = [
  {
    match: (name) => name.includes("love spell") && !name.includes("lotion"),
    images: ["/images/products/love_spell_mist.jpg"],
  },
  {
    match: (name) => name.includes("mini box") || name.includes("minibox"),
    images: [
      "/images/product_minibox_1_1200x1600.jpg",
      "/images/product_minibox_2_1200x1600.jpg",
      "/images/product_minibox_3_1200x1600.jpg",
    ],
  },
];

export const getProductImageOverrides = (productName) => {
  const name = normalizeProductName(productName);
  const override = IMAGE_OVERRIDES.find((entry) => entry.match(name));
  return override ? [...override.images] : null;
};

export const applyProductImageOverrides = (productName, images = []) => {
  const overrides = getProductImageOverrides(productName);
  if (!overrides?.length) return images;
  const rest = images.filter((img) => !overrides.includes(img));
  return [...overrides, ...rest];
};
