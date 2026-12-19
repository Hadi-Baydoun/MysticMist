import React from "react";
import { Link } from "react-router-dom";
import { Trash2, Minus, Plus, MessageCircle } from "lucide-react";
import { useCart } from "../context/CartContext";
import { motion } from "framer-motion";

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } =
    useCart();

  const handleWhatsAppOrder = () => {
    const phoneNumber = "+96176936883";

    let message = "Hello! I would like to place an order:\n\n";
    cart.forEach((item) => {
      const scentLabel = item.scent || item.note;
      message += `- ${item.name}${
        scentLabel ? ` (Scent: ${scentLabel})` : ""
      } (${item.category || "General"}) x${item.quantity}: $${(
        (item.salePrice > 0 ? item.salePrice : item.price) * item.quantity
      ).toFixed(2)}\n`;
    });

    message += `\nSubtotal: $${cartTotal.toFixed(2)}`;
    message +=
      "\nDelivery fee: depends on my area (please confirm the amount)";
    message += "\nPayment: Cash on delivery or Whish";
    message += "\n\nPlease confirm delivery fee and payment details. Thank you!";

    const encodedMessage = encodeURIComponent(message);
    window.open(
      `https://wa.me/${phoneNumber}?text=${encodedMessage}`,
      "_blank"
    );
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-[#F5F5F5] pt-24 pb-12 flex flex-col items-center justify-center">
        <div className="text-center">
          <h2
            style={{ fontFamily: "var(--font-heading)" }}
            className="text-[#a156b4] text-3xl mb-4"
          >
            Your Cart is Empty
          </h2>
          <p className="text-gray-500 mb-8">
            Looks like you haven't added anything yet.
          </p>
          <Link
            to="/shop"
            className="px-8 py-3 bg-[#a156b4] text-white rounded-full hover:bg-[#8e4a9f] transition-colors"
          >
            Continue Shopping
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
          Your Cart
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <motion.div
                key={`${item.id}-${item.scent || item.note || "default"}`}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-white rounded-2xl p-4 flex items-center gap-4 shadow-sm border border-[#E5C6ED]/30"
              >
                <div className="w-24 h-24 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
                  <img
                    src={item.images?.[0] || item.image || "/placeholder.jpg"}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1">
                  <h3 className="font-medium text-gray-800 mb-1">
                    {item.name}
                  </h3>
                  {(item.scent || item.note) && (
                    <p className="text-sm text-gray-500 mb-1">
                      Scent: {item.scent || item.note}
                    </p>
                  )}
                  <p className="text-[#a156b4] font-medium">
                    ${item.salePrice > 0 ? item.salePrice : item.price}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center border border-[#E5C6ED] rounded-full p-1">
                    <button
                      onClick={() =>
                        updateQuantity(
                          item.id,
                          item.quantity - 1,
                          item.scent || item.note
                        )
                      }
                      className="p-1 hover:bg-[#E5C6ED]/20 rounded-full transition-colors text-[#a156b4]"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-8 text-center text-sm font-medium text-gray-600">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        updateQuantity(
                          item.id,
                          item.quantity + 1,
                          item.scent || item.note
                        )
                      }
                      className="p-1 hover:bg-[#E5C6ED]/20 rounded-full transition-colors text-[#a156b4]"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    onClick={() =>
                      removeFromCart(item.id, item.scent || item.note)
                    }
                    className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#E5C6ED]/30 sticky top-24">
              <h3
                style={{ fontFamily: "var(--font-heading)" }}
                className="text-2xl text-[#a156b4] mb-6"
              >
                Order Summary
              </h3>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between gap-4 text-gray-600">
                  <span>Delivery</span>
                  <span className="text-sm text-right text-gray-500">
                    Fee depends on your area
                  </span>
                </div>
                <div className="rounded-2xl bg-[#F8F1FA] border border-[#E5C6ED]/40 px-4 py-3 text-sm text-gray-600">
                  <p className="font-medium text-[#a156b4] mb-1">Payment</p>
                  <p>Cash on delivery or Whish</p>
                </div>
                <div className="h-px bg-[#E5C6ED]/30" />
                <div className="flex justify-between text-lg font-medium text-[#a156b4]">
                  <span>Total</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <p className="text-xs text-gray-400">
                  Final total will include your area’s delivery fee.
                </p>
              </div>

              <button
                onClick={handleWhatsAppOrder}
                className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-[#25D366] text-white rounded-full font-medium hover:bg-[#20bd5a] transition-all shadow-lg shadow-[#25D366]/20 active:scale-95"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Order via WhatsApp</span>
              </button>

              <p className="text-xs text-center text-gray-400 mt-4">
                You will be redirected to WhatsApp to complete your purchase
                directly with our team.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
