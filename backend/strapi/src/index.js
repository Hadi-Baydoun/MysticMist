"use strict";

module.exports = {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register(/*{ strapi }*/) {},

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  async bootstrap({ strapi }) {
    // Cleanup expired carts and wishlists
    const cleanupExpiredSessions = async () => {
      try {
        const now = new Date();
        const oneDayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000); // 24 hours ago

        // Clean up expired carts
        const expiredCarts = await strapi.query("api::cart.cart").findMany({
          where: {
            updatedAt: {
              $lt: oneDayAgo.toISOString(),
            },
          },
          limit: 100, // Process in batches to avoid memory issues
        });

        if (expiredCarts && expiredCarts.length > 0) {
          console.log(
            `[Cron Job] Found ${expiredCarts.length} expired cart(s) to delete`
          );

          for (const cart of expiredCarts) {
            try {
              const cartId = cart.documentId || cart.id;
              await strapi.entityService.delete("api::cart.cart", cartId);
              console.log(
                `[Cron Job] Deleted expired cart: ${cart.sessionId || cartId}`
              );
            } catch (error) {
              console.error(
                `[Cron Job] Error deleting cart ${cart.documentId || cart.id}:`,
                error.message
              );
            }
          }
        }

        // Clean up expired wishlists
        const expiredWishlists = await strapi
          .query("api::wishlist.wishlist")
          .findMany({
            where: {
              updatedAt: {
                $lt: oneDayAgo.toISOString(),
              },
            },
            limit: 100, // Process in batches to avoid memory issues
          });

        if (expiredWishlists && expiredWishlists.length > 0) {
          console.log(
            `[Cron Job] Found ${expiredWishlists.length} expired wishlist(s) to delete`
          );

          for (const wishlist of expiredWishlists) {
            try {
              const wishlistId = wishlist.documentId || wishlist.id;
              await strapi.entityService.delete(
                "api::wishlist.wishlist",
                wishlistId
              );
              console.log(
                `[Cron Job] Deleted expired wishlist: ${wishlist.sessionId || wishlistId}`
              );
            } catch (error) {
              console.error(
                `[Cron Job] Error deleting wishlist ${wishlist.documentId || wishlist.id}:`,
                error.message
              );
            }
          }
        }

        if (
          (expiredCarts && expiredCarts.length > 0) ||
          (expiredWishlists && expiredWishlists.length > 0)
        ) {
          console.log(`[Cron Job] Cleanup completed at ${now.toISOString()}`);
        }
      } catch (error) {
        console.error("[Cron Job] Error during cleanup:", error);
      }
    };

    // Run cleanup immediately on startup (optional - can be removed if you only want scheduled runs)
    // await cleanupExpiredSessions();

    // Run cleanup every 24 hours (86400000 milliseconds)
    const cleanupInterval = 24 * 60 * 60 * 1000; // 24 hours
    setInterval(cleanupExpiredSessions, cleanupInterval);

    console.log(
      "[Cron Job] Expired cart/wishlist cleanup scheduled to run every 24 hours (24 hour expiry)"
    );
  },
};
