const API_URL = import.meta.env.VITE_STRAPI_URL || "http://localhost:1339/api";

export const getCategories = async () => {
  const res = await fetch(`${API_URL}/categories?populate=*`);
  if (!res.ok) throw new Error("Failed to load categories");
  const data = await res.json();
  return data.data; // Strapi always returns { data: [...] }
};

export const getProducts = async ({ limit = 100, category } = {}) => {
  const params = new URLSearchParams({
    populate: "*",
    "pagination[limit]": limit,
  });

  if (category) {
    params.append("filters[category][slug][$eq]", category);
  }

  const res = await fetch(`${API_URL}/products?${params.toString()}`);
  if (!res.ok) throw new Error("Failed to load products");
  const data = await res.json();
  return data.data;
};

export const getImageUrl = (image) => {
  if (!image?.data) return null;
  const url = image.data.attributes.url;
  if (!url) return null;
  return url.startsWith("http") ? url : `${API_URL.replace("/api", "")}${url}`;
};
