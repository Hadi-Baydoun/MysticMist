"use strict";

/**
 * wishlist controller
 */

const { createCoreController } = require("@strapi/strapi").factories;

module.exports = createCoreController(
  "api::wishlist.wishlist",
  ({ strapi }) => ({
    // Custom find implementation to filter by sessionId
    async find(ctx) {
      const { sessionId, filters } = ctx.query;

      // If filters provided (standard Strapi usage), defer to super
      if (filters) {
        return super.find(ctx);
      }

      // If custom sessionId param provided
      if (sessionId) {
        const { data, meta } = await super.find({
          ...ctx,
          query: {
            ...ctx.query,
            filters: {
              sessionId: sessionId,
            },
          },
        });
        return { data, meta };
      }
      return super.find(ctx);
    },
  })
);
