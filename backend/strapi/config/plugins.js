module.exports = {
  "auto-slug-manager": {
    enabled: true,
    config: {
      contentTypes: {
        "api::product.product": {
          field: "slug",
          references: "name",
        },
      },
    },
  },
};
