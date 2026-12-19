const SOLD_OUT_NAMES = [
  "strawberry & champagne",
  "strawberry and champagne",
  "bare vanilla",
];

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
  return SOLD_OUT_NAMES.some(
    (soldOut) => name.includes(soldOut) || name.startsWith(soldOut)
  );
};

export const isMiniBoxProduct = (product) => {
  const name = normalizeProductName(product?.name || product?.Title || "");
  return name.includes("mini box") || name.includes("minibox");
};

export const isChristmasBoxProduct = (product) => {
  const name = normalizeProductName(product?.name || product?.Title || "");
  return name.includes("christmas") || name.includes("xmas");
};

export const getMiniBoxScents = () => [...MINI_BOX_SCENTS];
