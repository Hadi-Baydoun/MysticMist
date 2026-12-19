import React, { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Sparkles,
  Filter,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Tag,
  X,
  Search,
  Check,
} from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { getProducts, getCategories, getImageUrl } from "../utils/api";
import { BackToTop } from "../components/BackToTop";
import {
  applyProductImageOverrides,
  isSoldOutProduct,
} from "../utils/productHelpers";

function FadeInSection({ children, delay = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, delay, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </motion.div>
  );
}

const Shop = () => {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  // Get category from URL query params
  const categoryFromUrl = searchParams.get("category") || "all";

  // Applied Filters State (Actually used for fetching)
  const [filters, setFilters] = useState({
    category: categoryFromUrl,
    priceRange: { min: "", max: "" },
    sortBy: "createdAt:desc",
    searchQuery: "",
    onSale: false,
    page: 1,
  });

  // Draft Filter States (Used in UI before applying)
  const [draftFilters, setDraftFilters] = useState({
    category: categoryFromUrl,
    priceRange: { min: "", max: "" },
    sortBy: "createdAt:desc",
    searchQuery: "",
    onSale: false,
  });

  const [pagination, setPagination] = useState({
    pageCount: 1,
    total: 0,
  });

  // Initialize filters from URL params when component mounts or URL changes
  useEffect(() => {
    const categoryParam = searchParams.get("category") || "all";
    setFilters((prev) => ({
      ...prev,
      category: categoryParam,
      page: 1, // Reset to page 1 when category changes
    }));
    setDraftFilters((prev) => ({
      ...prev,
      category: categoryParam,
    }));
  }, [searchParams]);

  // Fetch Categories & Price Limits
  useEffect(() => {
    const init = async () => {
      try {
        const cats = await getCategories();
        setCategories(cats);
      } catch (error) {
        console.error("Error initializing shop:", error);
      }
    };
    init();
  }, []);

  // Fetch Products based on 'filters' state
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const data = await getProducts({
          category: filters.category,
          page: filters.page,
          limit: 6,
          sort: filters.sortBy,
          minPrice: filters.priceRange.min || undefined,
          maxPrice: filters.priceRange.max || undefined,
          search: filters.searchQuery,
          onSale: filters.onSale,
        });

        // Map products
        const mappedProducts = data.map((product) => {
          let specialTagsArray = [];
          if (product.attributes?.special_tag?.data) {
            const tagData = product.attributes.special_tag.data.attributes;
            if (tagData && (tagData.Name || tagData.name)) {
              specialTagsArray = [tagData.Name || tagData.name];
            }
          } else if (product.special_tag) {
            const specialTagName =
              product.special_tag.Name || product.special_tag.name || "";
            if (specialTagName) {
              specialTagsArray = [specialTagName];
            }
          }

          const attr = product.attributes || product;
          return {
            id: product.id,
            name: attr.Title || "",
            category:
              attr.category?.data?.attributes?.name || attr.category?.name,
            price: parseFloat(attr.Price || 0),
            salePrice: parseFloat(attr.Price_After_Sale || 0),
            stock: attr.Stock ?? attr.stock ?? null,
            specialTags: specialTagsArray,
            image: (() => {
              const cmsImage = getImageUrl(
                attr.Images?.data?.[0]?.attributes?.url ||
                  attr.Images?.[0]?.url ||
                  attr.Images?.data?.[0]?.attributes?.url
              );
              const overridden = applyProductImageOverrides(attr.Title || "", [
                cmsImage,
              ]).filter(Boolean);
              return overridden[0] || cmsImage;
            })(),
          };
        });

        setProducts(mappedProducts);

        if (data.meta && data.meta.pagination) {
          setPagination({
            pageCount: data.meta.pagination.pageCount,
            total: data.meta.pagination.total,
          });
        }
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [filters]); // Only re-run when applied filters change

  // Scroll to top when page changes
  useEffect(() => {
    if (!loading) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [filters.page, loading]);

  // Handlers for draft state changes
  const handleDraftChange = (key, value) => {
    setDraftFilters((prev) => ({ ...prev, [key]: value }));
  };

  // Apply Filters Button Click
  const applyFilters = () => {
    setFilters((prev) => ({
      ...prev,
      ...draftFilters,
      page: 1, // Reset to page 1 on new filter application
    }));
  };

  // Pagination Handler (Updates 'filters' state directly)
  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.pageCount) {
      setFilters((prev) => ({ ...prev, page: newPage }));
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] pt-40 pb-12">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <FadeInSection>
          <div className="text-center">
            <motion.div
              className="inline-flex items-center gap-2 mb-4"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <Sparkles className="w-5 h-5 text-[#a156b4]" />
              <p
                style={{ fontFamily: "var(--font-heading)" }}
                className="text-[#a156b4]/70 tracking-[0.4em] uppercase text-sm font-light"
              >
                Our Collection
              </p>
              <Sparkles className="w-5 h-5 text-[#a156b4]" />
            </motion.div>
            <h1
              style={{ fontFamily: "var(--font-heading)" }}
              className="text-5xl md:text-6xl text-[#a156b4] mb-6"
            >
              Shop All Products
            </h1>
            <div className="h-1 w-24 bg-gradient-to-r from-transparent via-[#E5C6ED] to-transparent mx-auto" />
          </div>
        </FadeInSection>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Mobile Filter Toggle */}
          <div className="lg:hidden mb-4">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="w-full flex items-center justify-between px-4 py-3 bg-white rounded-xl border border-[#E5C6ED] text-[#a156b4]"
            >
              <span className="flex items-center gap-2 font-medium">
                <Filter className="w-5 h-5" /> Filters
              </span>
              {showFilters ? (
                <X className="w-5 h-5" />
              ) : (
                <ChevronDown className="w-5 h-5" />
              )}
            </button>
          </div>

          {/* Sidebar Filters */}
          <aside
            className={`lg:w-1/4 space-y-8 ${
              showFilters ? "block" : "hidden lg:block"
            }`}
          >
            <div className="bg-white p-6 rounded-3xl border border-[#E5C6ED]/50 shadow-sm sticky top-24">
              {/* Search */}
              <div className="mb-8">
                <h3
                  style={{ fontFamily: "var(--font-heading)" }}
                  className="text-xl text-[#a156b4] mb-4"
                >
                  Search
                </h3>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={draftFilters.searchQuery}
                    onChange={(e) =>
                      handleDraftChange("searchQuery", e.target.value)
                    }
                    className="w-full pl-10 pr-4 py-2 rounded-lg border border-[#E5C6ED] focus:outline-none focus:border-[#a156b4]"
                  />
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                </div>
              </div>

              {/* Categories */}
              <div className="mb-8">
                <h3
                  style={{ fontFamily: "var(--font-heading)" }}
                  className="text-xl text-[#a156b4] mb-4"
                >
                  Categories
                </h3>
                <div className="space-y-2">
                  <button
                    onClick={() => handleDraftChange("category", "all")}
                    className={`block w-full text-left px-3 py-2 rounded-lg transition-colors ${
                      draftFilters.category === "all"
                        ? "bg-[#a156b4] text-white"
                        : "hover:bg-[#E5C6ED]/20 text-gray-600"
                    }`}
                  >
                    All Products
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        const slug = cat.attributes?.slug || cat.slug;
                        handleDraftChange("category", slug);
                      }}
                      className={`block w-full text-left px-3 py-2 rounded-lg transition-colors ${
                        draftFilters.category ===
                        (cat.attributes?.slug || cat.slug)
                          ? "bg-[#a156b4] text-white"
                          : "hover:bg-[#E5C6ED]/20 text-gray-600"
                      }`}
                    >
                      {cat.attributes?.name || cat.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* On Sale Toggle */}
              <div className="mb-8">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <div
                    className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${
                      draftFilters.onSale
                        ? "bg-[#a156b4] border-[#a156b4]"
                        : "border-[#E5C6ED] bg-white"
                    }`}
                  >
                    {draftFilters.onSale && (
                      <Check className="w-3 h-3 text-white" />
                    )}
                  </div>
                  <input
                    type="checkbox"
                    checked={draftFilters.onSale}
                    onChange={(e) =>
                      handleDraftChange("onSale", e.target.checked)
                    }
                    className="hidden"
                  />
                  <span className="text-gray-600 group-hover:text-[#a156b4] transition-colors">
                    On Sale Only
                  </span>
                </label>
              </div>

              {/* Sort */}
              <div className="mb-8">
                <h3
                  style={{ fontFamily: "var(--font-heading)" }}
                  className="text-xl text-[#a156b4] mb-4"
                >
                  Sort By
                </h3>
                <select
                  value={draftFilters.sortBy}
                  onChange={(e) => handleDraftChange("sortBy", e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#E5C6ED] focus:outline-none focus:border-[#a156b4] bg-white text-gray-600"
                >
                  <option value="createdAt:desc">Newest First</option>
                  <option value="Price:asc">Price: Low to High</option>
                  <option value="Price:desc">Price: High to Low</option>
                </select>
              </div>

              {/* Apply Filters Button */}
              <button
                onClick={applyFilters}
                className="w-full py-3 bg-[#a156b4] text-white rounded-xl hover:bg-[#8e4a9f] transition-colors font-medium shadow-sm shadow-[#a156b4]/20 active:scale-95"
              >
                Apply Filters
              </button>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="lg:w-3/4">
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="bg-gray-200 aspect-[3/4] rounded-3xl mb-4" />
                    <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto mb-2" />
                    <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto" />
                  </div>
                ))}
              </div>
            ) : products.length > 0 ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {products.map((product) => (
                    <Link
                      key={product.id}
                      to={`/product/${product.id}`}
                      className="block"
                    >
                      <div className="group relative max-w-xs mx-auto cursor-pointer transition-transform duration-300 ease-out">
                        <div className="relative aspect-[3/4] rounded-3xl overflow-hidden bg-gradient-to-br from-[#E5C6ED]/20 to-[#a156b4]/10 shadow-xl group-hover:shadow-[0_25px_50px_-12px_rgba(161,86,180,0.25)] border-2 border-white group-hover:border-[#E5C6ED] transition-all duration-500 mb-6">
                          {/* Sale Badge */}
                          {product.salePrice > 0 &&
                            product.salePrice < product.price &&
                            !isSoldOutProduct(product) && (
                              <div className="absolute top-0 right-0 z-30">
                                <div className="relative">
                                  <div className="px-3 py-1.5 rounded-bl-3xl rounded-tr-3xl bg-gradient-to-r from-[#a156b4] to-[#8e4a9f] text-white text-xs backdrop-blur-sm shadow-lg flex items-center space-x-1.5">
                                    <Tag className="w-3 h-3" />
                                    <span>
                                      -
                                      {Math.round(
                                        ((product.price - product.salePrice) /
                                          product.price) *
                                          100
                                      )}
                                      %
                                    </span>
                                  </div>
                                </div>
                              </div>
                            )}

                          {isSoldOutProduct(product) && (
                            <div className="absolute top-3 left-3 z-30 px-3 py-1.5 rounded-full bg-gray-900/80 text-white text-xs font-medium backdrop-blur-sm">
                              Sold out
                            </div>
                          )}

                          {/* Image */}
                          <div className="w-full h-full">
                            <img
                              src={product.image || "/placeholder.jpg"}
                              alt={product.name}
                              className={`w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ${
                                isSoldOutProduct(product) ? "opacity-60" : ""
                              }`}
                            />
                          </div>

                          {/* Hover Overlay */}
                          <div className="absolute inset-0 bg-[#a156b4]/0 group-hover:bg-[#a156b4]/10 transition-colors duration-500" />

                          {/* Quick View / Prices Desktop */}
                          <div className="hidden lg:block absolute bottom-0 left-0 right-0 z-20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
                            <div className="p-4 bg-gradient-to-t from-black/60 via-black/40 to-transparent backdrop-blur-sm">
                              <div className="flex items-center justify-center space-x-3">
                                <div className="flex items-center space-x-1">
                                  <span
                                    style={{
                                      fontFamily: "var(--font-heading)",
                                    }}
                                    className="text-3xl text-[#E5C6ED]"
                                  >
                                    $
                                    {product.salePrice > 0
                                      ? product.salePrice
                                      : product.price}
                                  </span>
                                </div>
                                {product.salePrice > 0 &&
                                  product.salePrice < product.price && (
                                    <span className="text-sm text-gray-300 line-through decoration-[#E5C6ED]/60">
                                      ${product.price}
                                    </span>
                                  )}
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Product Info */}
                        <div className="text-center">
                          <h3
                            style={{ fontFamily: "var(--font-heading)" }}
                            className="text-xl text-[#a156b4] mb-2 group-hover:text-[#8e4a9f] transition-colors"
                          >
                            {product.name}
                          </h3>

                          {/* Mobile Price Display */}
                          <div className="lg:hidden flex items-center justify-center space-x-2">
                            <span className="text-xl text-[#a156b4] font-medium">
                              $
                              {product.salePrice > 0
                                ? product.salePrice
                                : product.price}
                            </span>
                            {product.salePrice > 0 &&
                              product.salePrice < product.price && (
                                <span className="text-sm text-gray-400 line-through">
                                  ${product.price}
                                </span>
                              )}
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>

                {/* Pagination */}
                <div className="mt-16 flex justify-center items-center gap-4">
                  <button
                    onClick={() => handlePageChange(filters.page - 1)}
                    disabled={filters.page === 1}
                    className="p-3 rounded-full border border-[#E5C6ED] text-[#a156b4] disabled:opacity-50 hover:bg-[#E5C6ED]/20 transition-colors"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <span className="text-[#a156b4] font-medium">
                    Page {filters.page} of {pagination.pageCount}
                  </span>
                  <button
                    onClick={() => handlePageChange(filters.page + 1)}
                    disabled={filters.page === pagination.pageCount}
                    className="p-3 rounded-full border border-[#E5C6ED] text-[#a156b4] disabled:opacity-50 hover:bg-[#E5C6ED]/20 transition-colors"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </div>
              </>
            ) : (
              <div className="text-center py-20">
                <Sparkles className="w-12 h-12 text-[#E5C6ED] mx-auto mb-4" />
                <h3
                  style={{ fontFamily: "var(--font-heading)" }}
                  className="text-2xl text-[#a156b4] mb-2"
                >
                  No Products Found
                </h3>
                <p className="text-gray-500">
                  Try adjusting your filters or search terms to find what you're
                  looking for.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
      <BackToTop />
    </div>
  );
};

export default Shop;
