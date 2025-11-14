import React from "react";
import { motion, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import { getProducts, getImageUrl } from "../../utils/api";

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

const Favorites = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch products and categories from Strapi
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const products = await getProducts({ limit: 100 });

        // Map products to component format
        const mappedProducts = products.slice(0, 4).map((product) => {
          const firstImage = product.Images?.[0];
          const category = product.category;

          // Handle image URL - check if it has url directly or needs wrapping
          let imageUrl = null;
          if (firstImage) {
            if (firstImage.url) {
              // Direct url property
              const url = firstImage.url;
              imageUrl = url.startsWith("http")
                ? url
                : `http://localhost:1339${url}`;
            } else {
              // Try getImageUrl format
              imageUrl = getImageUrl({ data: firstImage });
            }
          }

          return {
            id: product.id,
            name: product.Title || "",
            category: category?.name || "Product",
            price: parseFloat(product.Price || 0),
            image: imageUrl,
            badge: "Featured",
          };
        });

        setFeaturedProducts(mappedProducts);
      } catch (error) {
        console.error("Error loading data from Strapi:", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  return (
    <>
      {/* Featured Products */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white via-[#E5C6ED]/10 to-white relative">
        <div className="max-w-7xl mx-auto">
          <FadeInSection>
            <div className="text-center mb-20">
              <motion.p
                className="text-[#a156b4]/70 tracking-[0.3em] uppercase mb-4 font-body"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
              >
                Bestsellers
              </motion.p>
              <h2
                style={{ fontFamily: "var(--font-heading)" }}
                className="text-5xl md:text-6xl text-[#a156b4] mb-6"
              >
                Customer Favorites
              </h2>
              <motion.div
                className="w-24 h-1 bg-gradient-to-r from-transparent via-[#E5C6ED] to-transparent mx-auto"
                animate={{ scaleX: [1, 1.5, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              />
            </div>
          </FadeInSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {loading ? (
              <div className="col-span-full text-center py-12">
                <p className="text-gray-500">Loading products from Strapi...</p>
              </div>
            ) : featuredProducts && featuredProducts.length > 0 ? (
              featuredProducts.map((product, index) => (
                <FadeInSection key={product.id || index} delay={index * 0.1}>
                  <motion.div
                    whileHover={{ y: -15, rotate: -1 }}
                    transition={{
                      duration: 0.4,
                      type: "spring",
                      stiffness: 300,
                    }}
                    className="group relative"
                  >
                    <div className="relative aspect-[3/4] rounded-3xl overflow-hidden bg-gradient-to-br from-[#E5C6ED]/20 to-[#a156b4]/10 shadow-lg group-hover:shadow-2xl transition-shadow mb-6">
                      {/* Animated Badge */}
                      <motion.div
                        className="absolute top-4 left-4 z-10 px-4 py-2 rounded-full bg-[#E5C6ED] text-[#a156b4] text-sm backdrop-blur-sm font-body"
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        {product.badge}
                      </motion.div>

                      <motion.div
                        whileHover={{ scale: 1.2, rotate: 5 }}
                        transition={{ duration: 0.6 }}
                        className="w-full h-full"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </motion.div>

                      <div className="absolute inset-0 bg-gradient-to-t from-[#a156b4]/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                      {/* Shimmer */}
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                        <motion.div
                          className="absolute inset-0"
                          style={{
                            background:
                              "linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.3) 50%, transparent 100%)",
                          }}
                          animate={{
                            x: ["-100%", "200%"],
                          }}
                          transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            repeatDelay: 1,
                          }}
                        />
                      </div>
                    </div>

                    <div className="text-center">
                      <p className="text-sm text-[#a156b4]/70 uppercase tracking-wider mb-2 font-body">
                        {product.category}
                      </p>
                      <h3
                        style={{ fontFamily: "var(--font-heading)" }}
                        className="text-2xl text-[#a156b4] mb-3"
                      >
                        {product.name}
                      </h3>
                      <motion.p
                        style={{ fontFamily: "var(--font-heading)" }}
                        className="text-3xl text-[#a156b4]"
                        whileHover={{ scale: 1.1 }}
                      >
                        ${product.price}
                      </motion.p>
                    </div>
                  </motion.div>
                </FadeInSection>
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <p className="text-gray-500">
                  No products found. Please add products in Strapi.
                </p>
              </div>
            )}
          </div>

          <FadeInSection delay={0.5}>
            <div className="text-center mt-16">
              <Link to="/shop">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <button className="bg-gradient-to-r from-[#E5C6ED] to-[#a156b4] hover:from-[#a156b4] hover:to-[#E5C6ED] text-white px-12 py-6 rounded-full text-lg shadow-xl shadow-[#E5C6ED]/40 font-body">
                    View All Products
                    <motion.div
                      className="inline-block ml-2"
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <ArrowRight className="w-5 h-5" />
                    </motion.div>
                  </button>
                </motion.div>
              </Link>
            </div>
          </FadeInSection>
        </div>
      </section>
    </>
  );
};

export default Favorites;
