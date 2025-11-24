import React, { createContext, useContext, useState, useEffect } from "react";
import {
  getWishlist,
  createWishlist,
  updateWishlist,
  deleteWishlist,
} from "../utils/api";
import { useCart } from "./CartContext";

const WishlistContext = createContext();

// Reuse the same session ID key as CartContext
const getInitialSessionId = () => {
  try {
    const stored = localStorage.getItem("mysticMistSessionId");
    if (stored) return stored;
    const newId = crypto.randomUUID();
    localStorage.setItem("mysticMistSessionId", newId);
    return newId;
  } catch {
    return crypto.randomUUID();
  }
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }
  return context;
};

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState([]);
  const [wishlistId, setWishlistId] = useState(null);
  const [sessionId, setSessionId] = useState(getInitialSessionId);

  const { addToCart } = useCart();

  // Initial load
  useEffect(() => {
    const initWishlist = async () => {
      try {
        let remoteWishlist = await getWishlist(sessionId);

        if (remoteWishlist) {
           // Check for expiry (24 hours) - mimicking Cart logic
           const updatedAt = new Date(remoteWishlist.updatedAt).getTime();
           const now = Date.now();
           const oneDay = 24 * 60 * 60 * 1000;
 
           if (now - updatedAt > oneDay) {
             console.log("Wishlist expired, deleting...");
             const idToDelete = remoteWishlist.documentId || remoteWishlist.id;
             await deleteWishlist(idToDelete);
             // We don't reset session ID here because Cart might still be valid or it's shared.
             // Just clear local wishlist
             setWishlist([]);
             setWishlistId(null);
             return;
           }

          setWishlistId(remoteWishlist.documentId || remoteWishlist.id);
          setWishlist(remoteWishlist.items || []);
        } else {
            // No wishlist found, do nothing until items added
        }
      } catch (error) {
        console.error("Failed to initialize wishlist:", error);
      }
    };

    initWishlist();
  }, [sessionId]);

  const syncWishlist = async (newItems) => {
    // Optimistic update
    setWishlist(newItems);

    if (newItems.length === 0) {
      if (wishlistId) {
        try {
          setWishlistId(null);
          await deleteWishlist(wishlistId);
        } catch (e) {
          console.error("Failed to delete empty wishlist:", e);
        }
      }
      return;
    }

    if (!wishlistId) {
      if (newItems.length === 0) return;

      try {
        let remoteWishlist = await getWishlist(sessionId);
        if (remoteWishlist) {
           setWishlistId(remoteWishlist.documentId || remoteWishlist.id);
           await updateWishlist(remoteWishlist.documentId || remoteWishlist.id, newItems);
        } else {
           remoteWishlist = await createWishlist(sessionId, newItems);
           if (remoteWishlist) {
             setWishlistId(remoteWishlist.documentId || remoteWishlist.id);
           }
        }
      } catch (e) {
        console.error("Failed to create/sync wishlist:", e);
        if (e.message && e.message.includes("unique")) {
             // Retry logic could go here
        }
      }
      return;
    }

    try {
      await updateWishlist(wishlistId, newItems);
    } catch (error) {
      console.error("Failed to sync wishlist with server:", error);
      // Handle potential deletion/re-creation logic here if needed
    }
  };

  const addToWishlist = (product) => {
    if (isInWishlist(product.id)) return; // Prevent duplicates
    const newWishlist = [...wishlist, product];
    syncWishlist(newWishlist);
  };

  const removeFromWishlist = (productId) => {
    const newWishlist = wishlist.filter((item) => item.id !== productId);
    syncWishlist(newWishlist);
  };

  const isInWishlist = (productId) => {
    return wishlist.some((item) => item.id === productId);
  };

  const moveToCart = (product) => {
    addToCart(product);
    removeFromWishlist(product.id);
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        moveToCart,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

