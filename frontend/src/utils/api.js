const API_URL = import.meta.env.VITE_STRAPI_URL || "http://localhost:1339/api";

export const getCategories = async () => {
  const res = await fetch(`${API_URL}/categories?populate=*`);
  if (!res.ok) throw new Error("Failed to load categories");
  const data = await res.json();
  return data.data;
};

export const getTestimonials = async () => {
  const res = await fetch(`${API_URL}/testimonials?populate=*`);
  if (!res.ok) throw new Error("Failed to load testimonials");
  const data = await res.json();
  return data.data;
};

export const getInstagramPosts = async () => {
  const res = await fetch(`${API_URL}/instagram-posts?populate=*`);
  if (!res.ok) throw new Error("Failed to load instagram posts");
  const data = await res.json();
  return data.data;
};

export const getProducts = async ({ category, tags } = {}) => {
  const params = new URLSearchParams();

  params.append("populate[category]", "true");
  params.append("populate[tags]", "true");
  params.append("populate[special_tag]", "true");
  params.append("populate[Images]", "true");

  if (category) {
    params.append("filters[category][slug][$eq]", category);
  }
  if (tags) {
    params.append("filters[tags][slug][$eq]", tags);
  }

  const res = await fetch(`${API_URL}/products?${params.toString()}`);
  if (!res.ok) {
    const errorData = await res.json();
    console.error("API Error:", errorData);
    throw new Error("Failed to load products");
  }
  const data = await res.json();
  return data.data;
};

export const getImageUrl = (image) => {
  if (!image?.data) return null;
  const url = image.data.attributes.url;
  if (!url) return null;
  return url.startsWith("http") ? url : `${API_URL.replace("/api", "")}${url}`;
};
