import React, { createContext, useContext, useState, useEffect } from "react";
import {
  getCart,
  createCart,
  updateCart as updateCartApi,
  deleteCart,
} from "../utils/api";

const CartContext = createContext();

// Helper function outside component to prevent recreation
const getInitialSessionId = () => {
  try {
    const stored = localStorage.getItem("mysticMistSessionId");
    if (stored) return stored;
    const newId = crypto.randomUUID();
    localStorage.setItem("mysticMistSessionId", newId);
    return newId;
  } catch {
    // Fallback if localStorage fails (e.g. private mode sometimes)
    return crypto.randomUUID();
  }
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [cartId, setCartId] = useState(null); // Strapi ID (documentId or id) of the cart
  const [sessionId, setSessionId] = useState(getInitialSessionId);

  // Initial load: Fetch, Create, or Check Expiry
  useEffect(() => {
    const initCart = async () => {
      try {
        // 1. Try to find existing cart
        let remoteCart = await getCart(sessionId);

        if (remoteCart) {
          // Check for expiry (24 hours)
          const updatedAt = new Date(remoteCart.updatedAt).getTime();
          const now = Date.now();
          const oneDay = 24 * 60 * 60 * 1000;

          if (now - updatedAt > oneDay) {
            console.log("Cart expired, deleting and creating new session...");
            // Delete expired cart
            const idToDelete = remoteCart.documentId || remoteCart.id;
            await deleteCart(idToDelete);

            // Clear local state and generate new session
            localStorage.removeItem("mysticMistSessionId");
            const newId = crypto.randomUUID();
            localStorage.setItem("mysticMistSessionId", newId);
            setSessionId(newId);
            setCart([]);
            setCartId(null);
            // The new session will trigger this effect again if we depend on sessionId,
            // but we set it in state so it should re-run.
            return;
          }
        }

        if (!remoteCart) {
          // 2. If no cart exists, do NOT create one yet.
          // Only create when items are added.
          console.log("No cart found for session:", sessionId);
        }

        // 3. Set state
        if (remoteCart) {
          // Store the Strapi ID for future updates (Strapi 5 uses documentId, 4 uses id)
          setCartId(remoteCart.documentId || remoteCart.id);
          setCart(remoteCart.items || []); // Ensure items is an array
        }
      } catch (error) {
        console.error("Failed to initialize cart:", error);
      }
    };

    initCart();
  }, [sessionId]);

  // Helper to sync local state and API
  const syncCart = async (newCartItems) => {
    // Optimistic update
    setCart(newCartItems);

    // If we are clearing the cart (empty items), delete from backend
    if (newCartItems.length === 0) {
      // Only try to delete if we actually have a cartId to delete
      if (cartId) {
        try {
          console.log("Cart empty, deleting from backend...");
          // Optimistically clear local state first to prevent race conditions
          setCartId(null);
          await deleteCart(cartId);
        } catch (e) {
          console.error("Failed to delete empty cart:", e);
        }
      }
      // Always return early if empty - NEVER proceed to create/update below
      return;
    }

    // If we don't have a cartId yet, it might be initializing.
    if (!cartId) {
      if (newCartItems.length === 0) {
        // Should we verify if it exists on server just in case?
        // If we don't have an ID, we can't update.
        // If items are empty, we don't want to create.
        return;
      }

      console.log("No cart ID, attempting to initialize...");
      try {
        // 1. Check if cart already exists for this session
        let remoteCart = await getCart(sessionId);

        if (remoteCart) {
          // If found, use it and update
          setCartId(remoteCart.documentId || remoteCart.id);
          await updateCartApi(
            remoteCart.documentId || remoteCart.id,
            newCartItems
          );
        } else {
          // 2. If not found, create new cart
          // CAREFUL: Double check we didn't just create it in a parallel request
          remoteCart = await createCart(sessionId, newCartItems);
          if (remoteCart) {
            setCartId(remoteCart.documentId || remoteCart.id);
          }
        }
      } catch (e) {
        console.error("Failed to recover cart sync:", e);
        // If validation error (sessionId unique), it means it exists!
        // We should try getCart again or handle the error gracefully.
        if (e.message && e.message.includes("unique")) {
          console.log("Cart unique constraint hit, retrying fetch...");
          try {
            let existing = await getCart(sessionId);
            if (existing) {
              setCartId(existing.documentId || existing.id);
              await updateCartApi(
                existing.documentId || existing.id,
                newCartItems
              );
            }
          } catch (retryError) {
            console.error("Retry failed", retryError);
          }
        }
      }
      return;
    }

    try {
      await updateCartApi(cartId, newCartItems);
    } catch (error) {
      console.error("Failed to sync cart with server:", error);
      // Handle 404 Not Found: Cart might have been deleted by backend cleanup or manual action
      if (error.message && error.message.includes("Failed to update cart")) {
        // Check if it's a 404? api.js just throws "Failed to update cart".
        // Let's assume if update fails we might need to re-create.
        console.log(
          "Cart update failed, possibly deleted. Attempting to re-create..."
        );
        setCartId(null); // Clear ID
        // Retry sync (which will trigger the create flow above)
        // But since we are in syncCart, we can't recursively call easily without risk.
        // Just attempt create directly:
        try {
          let remoteCart = await createCart(sessionId, newCartItems);
          if (remoteCart) {
            setCartId(remoteCart.documentId || remoteCart.id);
          }
        } catch (createError) {
          console.error("Re-creation failed", createError);
        }
      }
    }
  };

  const cartItemKey = (item) =>
    `${item.id}::${item.scent || item.note || ""}`;

  const addToCart = (product, quantity = 1) => {
    const prevCart = [...cart];
    const incomingKey = cartItemKey(product);
    const existingItemIndex = prevCart.findIndex(
      (item) => cartItemKey(item) === incomingKey
    );

    let newCart;
    if (existingItemIndex >= 0) {
      newCart = [...prevCart];
      newCart[existingItemIndex].quantity += quantity;
    } else {
      newCart = [...prevCart, { ...product, quantity }];
    }
    syncCart(newCart);
  };

  const removeFromCart = (productId, scent) => {
    const newCart = cart.filter((item) => {
      if (item.id !== productId) return true;
      if (scent === undefined) return false;
      return (item.scent || item.note || "") !== scent;
    });
    syncCart(newCart);
  };

  const updateQuantity = (productId, newQuantity, scent) => {
    if (newQuantity < 1) return;
    const newCart = cart.map((item) => {
      const sameProduct = item.id === productId;
      const sameScent =
        scent === undefined || (item.scent || item.note || "") === scent;
      return sameProduct && sameScent
        ? { ...item, quantity: newQuantity }
        : item;
    });
    syncCart(newCart);
  };

  const clearCart = () => {
    syncCart([]);
  };

  const cartTotal = cart.reduce(
    (total, item) =>
      total +
      (item.salePrice > 0 ? item.salePrice : item.price) * item.quantity,
    0
  );

  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
        cartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
