const API_URL = import.meta.env.VITE_STRAPI_URL || "http://localhost:1339/api";
const STRAPI_BASE_URL =
  import.meta.env.VITE_STRAPI_BASE_URL ||
  import.meta.env.VITE_STRAPI_URL?.replace("/api", "") ||
  "http://localhost:1339";

const buildQuery = (entries) => {
  const params = new URLSearchParams();
  for (const [k, v] of entries) {
    if (v === undefined || v === null || v === "") continue;
    params.append(k, String(v));
  }
  return params.toString();
};

// Helper function to get full image URLss
// Handles both string URLs and Strapi image objects
export const getImageUrl = (imageOrUrl) => {
  if (!imageOrUrl) return null;

  // If it's a string URL
  if (typeof imageOrUrl === "string") {
    if (imageOrUrl.startsWith("http")) return imageOrUrl;
    // Remove leading slash if present to avoid double slashes
    const cleanUrl = imageOrUrl.startsWith("/") ? imageOrUrl : `/${imageOrUrl}`;
    return `${STRAPI_BASE_URL}${cleanUrl}`;
  }

  // If it's a Strapi image object with data structure
  if (imageOrUrl?.data?.attributes?.url) {
    const url = imageOrUrl.data.attributes.url;
    if (url.startsWith("http")) return url;
    return `${STRAPI_BASE_URL}${url.startsWith("/") ? url : `/${url}`}`;
  }

  // If it's a Strapi image object with direct url property
  if (imageOrUrl?.url) {
    const url = imageOrUrl.url;
    if (url.startsWith("http")) return url;
    return `${STRAPI_BASE_URL}${url.startsWith("/") ? url : `/${url}`}`;
  }

  return null;
};

export const getCategories = async () => {
  // Avoid populate=* (slow). Only request fields we actually render + image URL.
  const qs = buildQuery([
    ["fields[0]", "name"],
    ["fields[1]", "slug"],
    ["fields[2]", "description"],
    ["populate[Image][fields][0]", "url"],
  ]);
  const res = await fetch(`${API_URL}/categories?${qs}`);
  if (!res.ok) throw new Error("Failed to load categories");
  const data = await res.json();
  return data.data;
};

export const getTestimonials = async () => {
  const qs = buildQuery([
    ["fields[0]", "name"],
    ["fields[1]", "location"],
    ["fields[2]", "rating"],
    ["fields[3]", "text"],
    ["populate[avatar][fields][0]", "url"],
  ]);
  const res = await fetch(`${API_URL}/testimonials?${qs}`);
  if (!res.ok) throw new Error("Failed to load testimonials");
  const data = await res.json();
  return data.data;
};

export const getInstagramPosts = async () => {
  const qs = buildQuery([
    ["fields[0]", "createdAt"],
    ["fields[1]", "link"],
    ["populate[image][fields][0]", "url"],
    ["populate[image][fields][1]", "alternativeText"],
  ]);
  const res = await fetch(`${API_URL}/instagram-posts?${qs}`);
  if (!res.ok) throw new Error("Failed to load instagram posts");
  const data = await res.json();
  return data.data;
};

export const getProducts = async ({
  category,
  tags,
  page = 1,
  limit = 25,
  sort = "createdAt:desc",
  search,
  onSale,
} = {}) => {
  const params = new URLSearchParams();

  // Keep payload minimal: only fields we render.
  [
    "Title",
    "Description",
    "Price",
    "Price_After_Sale",
    "Stock",
    "createdAt",
  ].forEach((field, idx) => params.append(`fields[${idx}]`, field));

  // Populate only what's needed, and only required fields for each relation/media.
  params.append("populate[category][fields][0]", "name");
  params.append("populate[category][fields][1]", "slug");
  params.append("populate[tags][fields][0]", "Name");
  params.append("populate[special_tag][fields][0]", "Name");
  params.append("populate[Images][fields][0]", "url");

  params.append("pagination[page]", page);
  params.append("pagination[pageSize]", limit);

  if (sort) params.append("sort", sort);

  if (category && category !== "all") {
    params.append("filters[category][slug][$eq]", category);
  }
  if (tags) {
    params.append("filters[tags][slug][$eq]", tags);
  }

  if (search) {
    params.append("filters[$or][0][Title][$containsi]", search);
    params.append("filters[$or][1][Description][$containsi]", search);
    params.append("filters[$or][2][category][name][$containsi]", search);
    params.append("filters[$or][3][tags][Name][$containsi]", search);
  }

  if (onSale) params.append("filters[Price_After_Sale][$gt]", "0");

  const res = await fetch(`${API_URL}/products?${params.toString()}`);
  if (!res.ok) {
    const errorData = await res.json();
    console.error("API Error:", errorData);
    throw new Error("Failed to load products");
  }
  const response = await res.json();
  const data = response.data;
  // Attach meta to the array for pagination access without breaking existing code
  if (response.meta) {
    data.meta = response.meta;
  }
  return data;
};

export const getProductById = async (id) => {
  const params = new URLSearchParams();
  params.append("populate[category]", "true");
  params.append("populate[tags]", "true");
  params.append("populate[special_tag]", "true");
  params.append("populate[Images]", "true");

  try {
    const res = await fetch(`${API_URL}/products/${id}?${params.toString()}`);

    if (res.ok) {
      const data = await res.json();
      return data.data;
    } else {
      console.warn(`Direct fetch failed with status: ${res.status}`);
    }
  } catch (error) {
    console.warn("Direct ID fetch failed, trying fallback...", error);
  }

  // Fallback 1: Try finding by documentId
  const docParams = new URLSearchParams();
  docParams.append("populate[category]", "true");
  docParams.append("populate[tags]", "true");
  docParams.append("populate[special_tag]", "true");
  docParams.append("populate[Images]", "true");
  docParams.append("filters[documentId][$eq]", id);

  try {
    const fallbackRes = await fetch(
      `${API_URL}/products?${docParams.toString()}`,
    );

    if (fallbackRes.ok) {
      const fallbackData = await fallbackRes.json();
      if (fallbackData.data && fallbackData.data.length > 0) {
        return fallbackData.data[0];
      }
    }
  } catch (e) {
    console.warn("Fallback documentId fetch failed", e);
  }

  // Fallback 2: Try finding by numeric ID (legacy ID)
  const idParams = new URLSearchParams();
  idParams.append("populate[category]", "true");
  idParams.append("populate[tags]", "true");
  idParams.append("populate[special_tag]", "true");
  idParams.append("populate[Images]", "true");
  idParams.append("filters[id][$eq]", id);

  try {
    const idRes = await fetch(`${API_URL}/products?${idParams.toString()}`);
    if (idRes.ok) {
      const idData = await idRes.json();
      if (idData.data && idData.data.length > 0) {
        return idData.data[0];
      }
    }
  } catch (e) {
    console.error("Fallback ID fetch failed", e);
  }

  throw new Error("Failed to load product");
};

// Cart API Functions

export const getCart = async (sessionId) => {
  try {
    const res = await fetch(`${API_URL}/carts?sessionId=${sessionId}`);
    if (!res.ok) return null;

    const response = await res.json();

    return response.data && response.data.length > 0 ? response.data[0] : null;
  } catch (error) {
    console.error("Error fetching cart:", error);
    return null;
  }
};

export const createCart = async (sessionId, items = []) => {
  try {
    const res = await fetch(`${API_URL}/carts`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        data: {
          sessionId,
          items,
        },
      }),
    });
    if (!res.ok) throw new Error("Failed to create cart");
    const data = await res.json();
    return data.data;
  } catch (error) {
    console.error("Error creating cart:", error);
    throw error;
  }
};

export const updateCart = async (cartId, items) => {
  try {
    const res = await fetch(`${API_URL}/carts/${cartId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        data: {
          items,
        },
      }),
    });

    if (!res.ok) {
      throw new Error("Failed to update cart");
    }

    const data = await res.json();
    return data.data;
  } catch (error) {
    console.error("Error updating cart:", error);
    throw error;
  }
};

export const deleteCart = async (cartId) => {
  try {
    const res = await fetch(`${API_URL}/carts/${cartId}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Failed to delete cart");
    const data = await res.json();
    return data.data;
  } catch (error) {
    console.error("Error deleting cart:", error);
    throw error;
  }
};

// Wishlist API Functions

export const getWishlist = async (sessionId) => {
  try {
    const res = await fetch(`${API_URL}/wishlists?sessionId=${sessionId}`);
    if (!res.ok) return null;

    const response = await res.json();

    return response.data && response.data.length > 0 ? response.data[0] : null;
  } catch (error) {
    console.error("Error fetching wishlist:", error);
    return null;
  }
};

export const createWishlist = async (sessionId, items = []) => {
  try {
    const res = await fetch(`${API_URL}/wishlists`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        data: {
          sessionId,
          items,
        },
      }),
    });
    if (!res.ok) throw new Error("Failed to create wishlist");
    const data = await res.json();
    return data.data;
  } catch (error) {
    console.error("Error creating wishlist:", error);
    throw error;
  }
};

export const updateWishlist = async (wishlistId, items) => {
  try {
    const res = await fetch(`${API_URL}/wishlists/${wishlistId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        data: {
          items,
        },
      }),
    });

    if (!res.ok) {
      throw new Error("Failed to update wishlist");
    }

    const data = await res.json();
    return data.data;
  } catch (error) {
    console.error("Error updating wishlist:", error);
    throw error;
  }
};

export const deleteWishlist = async (wishlistId) => {
  try {
    const res = await fetch(`${API_URL}/wishlists/${wishlistId}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Failed to delete wishlist");
    const data = await res.json();
    return data.data;
  } catch (error) {
    console.error("Error deleting wishlist:", error);
    throw error;
  }
};
