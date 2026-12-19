import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star,
  ShoppingCart,
  Heart,
  Share2,
  ChevronLeft,
  Sparkles,
  Truck,
  ShieldCheck,
  Clock,
  Minus,
  Plus,
  Trash2,
} from "lucide-react";
import { getProductById, getImageUrl } from "../utils/api";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { toast } from "sonner";
import {
  getMiniBoxScents,
  isMiniBoxProduct,
  isSoldOutProduct,
} from "../utils/productHelpers";

const MINIBOX_GALLERY = [
  "/images/product_minibox_1_1200x1600.jpg",
  "/images/product_minibox_2_1200x1600.jpg",
  "/images/product_minibox_3_1200x1600.jpg",
];

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart, removeFromCart, cart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [selectedScent, setSelectedScent] = useState("");

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        const data = await getProductById(id);

        console.log("data:", data);

        // Normalize data structure
        const attr = data.attributes || data;
        const mappedProduct = {
          id: data.id,
          name: attr.Title || attr.title || "",
          description:
            attr.Description || attr.description || "No description available.",
          price: parseFloat(attr.Price || attr.price || 0),
          salePrice: parseFloat(
            attr.Price_After_Sale || attr.price_after_sale || 0
          ),
          category:
            attr.category?.data?.attributes?.name ||
            attr.category?.name ||
            attr.Category?.data?.attributes?.name ||
            attr.Category?.name,
          images:
            attr.Images?.data?.map((img) => getImageUrl(img.attributes.url)) ||
            attr.Images?.map((img) => getImageUrl(img.url)) ||
            [],
          stock: attr.Stock || attr.stock || null,
          sku: `MM-${data.id.toString().padStart(4, "0")}`,
          tags:
            attr.tags?.data?.map((t) => t.attributes.Name) ||
            attr.tags?.map((t) => t.Name) ||
            [],
          specialTag:
            attr.special_tag?.data?.attributes?.Name ||
            attr.special_tag?.Name ||
            null,
        };

        if (isMiniBoxProduct(mappedProduct)) {
          mappedProduct.images = [
            ...MINIBOX_GALLERY,
            ...mappedProduct.images.filter(
              (img) => !MINIBOX_GALLERY.includes(img)
            ),
          ];
        }

        setProduct(mappedProduct);
        setSelectedScent("");
        setSelectedImage(0);
      } catch (error) {
        console.error("Error loading product:", error);
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F5F5]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#E5C6ED] border-t-[#a156b4] rounded-full animate-spin mx-auto mb-4" />
          <h2
            style={{ fontFamily: "var(--font-heading)" }}
            className="text-[#a156b4] text-xl"
          >
            Fetching product details...
          </h2>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#F5F5F5]">
        <h2
          style={{ fontFamily: "var(--font-heading)" }}
          className="text-[#a156b4] text-3xl mb-4"
        >
          Product Not Found
        </h2>
        <Link
          to="/shop"
          className="px-8 py-3 bg-[#a156b4] text-white rounded-full hover:bg-[#8e4a9f] transition-colors"
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  const soldOut = isSoldOutProduct(product);
  const needsScent = isMiniBoxProduct(product);

  const handleQuantityChange = (value) => {
    const newQty = quantity + value;
    const maxStock = product.stock ?? 99;
    if (newQty >= 1 && newQty <= maxStock) {
      setQuantity(newQty);
    }
  };

  // Check if product is in cart (match scent for Mini Box variants)
  const isInCart = product
    ? cart.some(
        (item) =>
          item.id === product.id &&
          (!needsScent || item.scent === selectedScent)
      )
    : false;

  const handleCartToggle = () => {
    if (soldOut) {
      toast.error("This item is sold out");
      return;
    }

    if (needsScent && !selectedScent) {
      toast.error("Please choose a mist scent");
      return;
    }

    if (isInCart) {
      removeFromCart(product.id, selectedScent || undefined);
      toast.success("Item removed from cart");
    } else {
      addToCart(
        {
          ...product,
          scent: selectedScent || undefined,
        },
        quantity
      );
      toast.success("Item added successfully");
    }
  };

  const isWishlisted = product ? isInWishlist(product.id) : false;

  const handleWishlistToggle = () => {
    if (isWishlisted) {
      removeFromWishlist(product.id);
      toast.success("Item removed from wishlist");
    } else {
      addToWishlist(product);
      toast.success("Item added to wishlist");
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] pt-40 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-8">
          <Link to="/" className="hover:text-[#a156b4] transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-[#a156b4] transition-colors">
            Shop
          </Link>
          <span>/</span>
          <span className="text-[#a156b4] font-medium truncate max-w-[200px]">
            {product.name}
          </span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Image Gallery */}
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="relative aspect-square rounded-3xl overflow-hidden bg-white border border-[#E5C6ED]/50 shadow-lg"
            >
              <img
                src={product.images[selectedImage] || "/placeholder.jpg"}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.specialTag && !soldOut && (
                <div className="absolute top-4 left-4 px-4 py-2 bg-[#a156b4] text-white text-sm rounded-full shadow-lg backdrop-blur-md bg-opacity-90">
                  {product.specialTag}
                </div>
              )}
              {soldOut && (
                <div className="absolute top-4 left-4 px-4 py-2 bg-gray-900/85 text-white text-sm rounded-full shadow-lg backdrop-blur-md">
                  Sold out
                </div>
              )}
            </motion.div>
            <div className="flex space-x-4 overflow-x-auto pb-2 scrollbar-hide">
              {product.images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`relative flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                    selectedImage === index
                      ? "border-[#a156b4] ring-2 ring-[#E5C6ED]"
                      : "border-transparent hover:border-[#E5C6ED]"
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-6">
              {product.category && (
                <span className="inline-block px-3 py-1 bg-[#E5C6ED]/20 text-[#a156b4] text-sm rounded-full mb-3">
                  {product.category}
                </span>
              )}
              <h1
                style={{ fontFamily: "var(--font-heading)" }}
                className="text-4xl md:text-5xl text-[#a156b4] mb-2"
              >
                {product.name}
              </h1>
            </div>

            {/* Price */}
            <div className="flex items-end space-x-4 mb-8">
              <span
                style={{ fontFamily: "var(--font-heading)" }}
                className="text-4xl text-[#a156b4]"
              >
                ${product.salePrice > 0 ? product.salePrice : product.price}
              </span>
              {product.salePrice > 0 && product.salePrice < product.price && (
                <span className="text-xl text-gray-400 line-through mb-2">
                  ${product.price}
                </span>
              )}
            </div>

            {needsScent && (
              <div className="mb-6">
                <label
                  htmlFor="mini-box-scent"
                  className="block text-sm font-medium text-[#a156b4] mb-2"
                >
                  Choose your mist scent
                </label>
                <select
                  id="mini-box-scent"
                  value={selectedScent}
                  onChange={(e) => setSelectedScent(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-[#E5C6ED] bg-white text-gray-700 focus:outline-none focus:border-[#a156b4]"
                >
                  <option value="">Select a scent</option>
                  {getMiniBoxScents().map((scent) => (
                    <option key={scent} value={scent}>
                      {scent}
                    </option>
                  ))}
                </select>
                <p className="mt-2 text-xs text-gray-500">
                  Your Mini Box includes your choice of mist — pick the scent
                  you want before adding to cart.
                </p>
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-8 border-b border-[#E5C6ED]/30 pb-8">
              <div className="flex items-center justify-center sm:justify-start border border-[#E5C6ED] rounded-full p-1 w-full sm:w-auto">
                <button
                  onClick={() => handleQuantityChange(-1)}
                  className="p-3 sm:p-3 min-w-[44px] min-h-[44px] flex items-center justify-center hover:bg-[#E5C6ED]/20 rounded-full transition-colors text-[#a156b4] disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={quantity <= 1 || soldOut}
                >
                  <Minus className="w-5 h-5 sm:w-4 sm:h-4" />
                </button>
                <span className="w-16 sm:w-12 text-center font-medium text-[#a156b4] text-lg sm:text-base">
                  {quantity}
                </span>
                <button
                  onClick={() => handleQuantityChange(1)}
                  className="p-3 sm:p-3 min-w-[44px] min-h-[44px] flex items-center justify-center hover:bg-[#E5C6ED]/20 rounded-full transition-colors text-[#a156b4] disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={
                    soldOut ||
                    (product.stock != null && quantity >= product.stock)
                  }
                >
                  <Plus className="w-5 h-5 sm:w-4 sm:h-4" />
                </button>
              </div>

              <button
                onClick={handleCartToggle}
                disabled={soldOut}
                className={`flex-1 flex items-center justify-center gap-2 px-6 sm:px-8 py-4 sm:py-4 min-h-[48px] rounded-full font-medium transition-all shadow-lg active:scale-95 text-base sm:text-base disabled:opacity-60 disabled:cursor-not-allowed disabled:active:scale-100 ${
                  soldOut
                    ? "bg-gray-400 text-white shadow-none"
                    : isInCart
                      ? "bg-red-500 text-white hover:bg-red-600 shadow-red-500/20"
                      : "bg-[#a156b4] text-white hover:bg-[#8e4a9f] shadow-[#a156b4]/20"
                }`}
              >
                {soldOut ? (
                  <span>Sold out</span>
                ) : isInCart ? (
                  <>
                    <Trash2 className="w-5 h-5 sm:w-5 sm:h-5 flex-shrink-0" />
                    <span className="hidden sm:inline">Remove from Cart</span>
                    <span className="sm:hidden">Remove</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-5 h-5 sm:w-5 sm:h-5 flex-shrink-0" />
                    <span>Add to Cart</span>
                  </>
                )}
              </button>

              <button
                onClick={handleWishlistToggle}
                className={`p-4 sm:p-4 min-w-[48px] min-h-[48px] flex items-center justify-center border border-[#E5C6ED] rounded-full transition-colors flex-shrink-0 ${
                  isWishlisted
                    ? "bg-[#a156b4] text-white border-[#a156b4]"
                    : "text-[#a156b4] hover:bg-[#E5C6ED]/10"
                }`}
              >
                <Heart
                  className={`w-5 h-5 sm:w-5 sm:h-5 ${
                    isWishlisted ? "fill-current" : ""
                  }`}
                />
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Truck className="w-5 h-5 text-[#a156b4]" />
                <span>Delivery fee depends on your area</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <ShieldCheck className="w-5 h-5 text-[#a156b4]" />
                <span>Authenticity Guaranteed</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Clock className="w-5 h-5 text-[#a156b4]" />
                <span>Cash on delivery or Whish</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Sparkles className="w-5 h-5 text-[#a156b4]" />
                <span>Gift Wrapping Available</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-3xl p-4 sm:p-8 shadow-sm border border-[#E5C6ED]/30">
          <div className="flex flex-wrap gap-4 sm:gap-8 border-b border-[#E5C6ED]/30 pb-4 mb-6 sm:mb-8">
            {["description", "shipping"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative pb-4 px-2 sm:px-0 text-base sm:text-lg font-medium transition-colors min-h-[44px] flex items-center ${
                  activeTab === tab
                    ? "text-[#a156b4]"
                    : "text-gray-400 hover:text-[#a156b4]/70"
                }`}
              >
                <span className="capitalize">{tab}</span>
                {activeTab === tab && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#a156b4]"
                  />
                )}
              </button>
            ))}
          </div>

          <div className="min-h-[200px]">
            <AnimatePresence mode="wait">
              {activeTab === "description" && (
                <motion.div
                  key="description"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="prose max-w-none text-gray-600"
                >
                  <p className="leading-relaxed">{product.description}</p>
                  {product.tags.length > 0 && (
                    <div className="mt-6 flex flex-wrap gap-2">
                      {product.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-[#F5F5F5] text-gray-500 rounded-full text-sm"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}

              {activeTab === "shipping" && (
                <motion.div
                  key="shipping"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-gray-600 space-y-4"
                >
                  <p>
                    <strong>Delivery:</strong> Fee depends on your area. We’ll
                    confirm the exact amount when you place your order.
                  </p>
                  <p>
                    <strong>Payment:</strong> Cash on delivery or Whish.
                  </p>
                  <p>
                    <strong>Timing:</strong> Delivery usually takes 1–3 business
                    days within Lebanon, depending on your location.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
