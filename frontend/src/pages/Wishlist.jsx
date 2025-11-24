import React from "react";
import { Link } from "react-router-dom";
import { Trash2, ShoppingBag } from "lucide-react";
import { useWishlist } from "../context/WishlistContext";
import { motion } from "framer-motion";

const Wishlist = () => {
  const { wishlist, removeFromWishlist, moveToCart } = useWishlist();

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
          {wishlist.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-[#E5C6ED]/30 flex flex-col"
            >
              <div className="aspect-square bg-gray-100 relative group">
                <img
                  src={item.images?.[0] || "/placeholder.jpg"} // Assuming images structure matches cart
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => removeFromWishlist(item.id)}
                  className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-sm rounded-full text-gray-400 hover:text-red-500 transition-colors shadow-sm opacity-0 group-hover:opacity-100"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>

              <div className="p-4 flex-1 flex flex-col">
                <Link to={`/product/${item.id}`} className="block">
                  <h3 className="font-medium text-gray-800 mb-1 hover:text-[#a156b4] transition-colors">
                    {item.name}
                  </h3>
                </Link>
                <p className="text-[#a156b4] font-medium mb-4">
                  ${item.salePrice > 0 ? item.salePrice : item.price}
                </p>

                <button
                  onClick={() => moveToCart(item)}
                  className="mt-auto w-full flex items-center justify-center gap-2 px-4 py-2 bg-[#a156b4] text-white rounded-xl hover:bg-[#8e4a9f] transition-colors"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Cart</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;
