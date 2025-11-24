import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Trash2,
  ShoppingBag,
  ChevronLeft,
  ChevronRight,
  Tag,
} from "lucide-react";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import { motion } from "framer-motion";

const Wishlist = () => {
  const { wishlist, removeFromWishlist, moveToCart } = useWishlist();
  const { cart, removeFromCart } = useCart();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Check if item is in cart
  const isInCart = (productId) => {
    return cart.some((item) => item.id === productId);
  };

  // Pagination Logic
  const totalPages = Math.ceil(wishlist.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = wishlist.slice(startIndex, startIndex + itemsPerPage);

  // Scroll to top when page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  if (wishlist.length === 0) {
    return (
      <div className="min-h-screen bg-[#F5F5F5] pt-24 pb-12 flex flex-col items-center justify-center">
        <div className="text-center">
          <h2
            style={{ fontFamily: "var(--font-heading)" }}
            className="text-[#a156b4] text-3xl mb-4"
          >
            Your Wishlist is Empty
          </h2>
          <p className="text-gray-500 mb-8">
            Save items you love to your wishlist.
          </p>
          <Link
            to="/shop"
            className="px-8 py-3 bg-[#a156b4] text-white rounded-full hover:bg-[#8e4a9f] transition-colors"
          >
            Explore Shop
          </Link>
        </div>
      </div>
    );
  }

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] pt-40 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1
          style={{ fontFamily: "var(--font-heading)" }}
          className="text-4xl text-[#a156b4] mb-8"
        >
          Your Wishlist
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {currentItems.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-[#E5C6ED]/30 flex flex-col"
            >
              <div className="h-64 md:h-[24rem] bg-gray-100 relative group overflow-hidden">
                {/* Sale Badge */}
                {item.salePrice > 0 && item.salePrice < item.price && (
                  <div className="absolute top-0 left-0 z-10">
                    <div className="px-3 py-1 bg-gradient-to-r from-[#a156b4] to-[#8e4a9f] text-white text-xs rounded-br-xl shadow-lg flex items-center gap-1">
                      <Tag className="w-3 h-3" />
                      <span>
                        -
                        {Math.round(
                          ((item.price - item.salePrice) / item.price) * 100
                        )}
                        %
                      </span>
                    </div>
                  </div>
                )}

                <img
                  src={item.images?.[0] || "/placeholder.jpg"}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-4 flex-1 flex flex-col">
                {/* Category */}
                {item.category && (
                  <span className="text-xs text-[#a156b4] uppercase tracking-wider font-medium mb-1">
                    {item.category}
                  </span>
                )}

                <Link to={`/product/${item.id}`} className="block mb-2">
                  <h3 className="font-medium text-gray-800 hover:text-[#a156b4] transition-colors line-clamp-2">
                    {item.name}
                  </h3>
                </Link>

                {/* Price Section */}
                <div className="flex items-baseline gap-2 mb-4 mt-auto">
                  <span className="text-lg font-semibold text-[#a156b4]">
                    ${item.salePrice > 0 ? item.salePrice : item.price}
                  </span>
                  {item.salePrice > 0 && item.salePrice < item.price && (
                    <span className="text-sm text-gray-400 line-through">
                      ${item.price}
                    </span>
                  )}
                </div>

                {isInCart(item.id) ? (
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-[#a156b4] text-[#a156b4] rounded-xl hover:bg-[#a156b4]/10 transition-colors mb-2"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Remove from Cart</span>
                  </button>
                ) : (
                  <button
                    onClick={() => moveToCart(item)}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-[#a156b4] text-white rounded-xl hover:bg-[#8e4a9f] transition-colors mb-2"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </button>
                )}

                <button
                  onClick={() => removeFromWishlist(item.id)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-red-300 text-red-600 rounded-xl hover:bg-red-50 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Remove</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-12 flex justify-center items-center gap-4">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="p-2 rounded-full border border-[#E5C6ED] text-[#a156b4] disabled:opacity-50 hover:bg-[#E5C6ED]/20 transition-colors disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <span className="text-[#a156b4] font-medium">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="p-2 rounded-full border border-[#E5C6ED] text-[#a156b4] disabled:opacity-50 hover:bg-[#E5C6ED]/20 transition-colors disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
