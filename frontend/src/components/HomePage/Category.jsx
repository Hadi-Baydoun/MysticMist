import React from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { getCategories, getImageUrl } from "../../utils/api";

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

const Category = () => {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch products and categories from Strapi
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const categories = await getCategories();

        // Map categories to collections format
        const mappedCollections = categories.slice(0, 3).map((category) => {
          const products = category.products || [];

          // Handle image URL - check if it has url directly or needs wrapping
          let imageUrl = null;
          if (category.Image) {
            if (category.Image.url) {
              // Direct url property
              const url = category.Image.url;
              imageUrl = url.startsWith("http")
                ? url
                : `http://localhost:1339${url}`;
            } else {
              // Try getImageUrl format
              imageUrl = getImageUrl({ data: category.Image });
            }
          }

          return {
            id: category.id,
            name: category.name || "",
            description: category.description || "",
            image: imageUrl,
            count: `${products.length} Product${
              products.length !== 1 ? "s" : ""
            }`,
          };
        });

        setCollections(mappedCollections);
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
      {/* Featured Collections */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <FadeInSection>
            <div className="text-center mb-20">
              <motion.p
                className="text-[#a156b4]/70 tracking-[0.3em] uppercase mb-4 font-body"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                Collections
              </motion.p>
              <h2
                style={{ fontFamily: "var(--font-heading)" }}
                className="text-5xl md:text-6xl text-[#a156b4] mb-6"
              >
                Shop by Category
              </h2>
              <motion.div
                className="w-24 h-1 bg-gradient-to-r from-transparent via-[#E5C6ED] to-transparent mx-auto"
                animate={{ scaleX: [1, 1.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
          </FadeInSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {collections.map((collection, index) => (
              <FadeInSection key={collection.id} delay={index * 0.15}>
                <Link to="/shop">
                  <motion.div
                    whileHover={{ y: -15, scale: 1.02 }}
                    transition={{ duration: 0.4, type: "spring" }}
                    className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#E5C6ED]/10 to-[#a156b4]/5 shadow-lg hover:shadow-2xl"
                  >
                    <div className="aspect-[4/5] overflow-hidden">
                      <motion.div
                        whileHover={{ scale: 1.15, rotate: 2 }}
                        transition={{ duration: 0.6 }}
                      >
                        <img
                          src={collection.image}
                          alt={collection.name}
                          className="w-full h-full object-cover"
                        />
                      </motion.div>
                    </div>

                    <div className="absolute inset-0 bg-gradient-to-t from-[#a156b4]/80 via-[#a156b4]/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                    {/* Animated shimmer */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                      animate={{ x: ["-100%", "200%"] }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        repeatDelay: 2,
                      }}
                    />

                    <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                      <motion.p
                        className="text-sm tracking-wider uppercase mb-2 text-[#E5C6ED] font-body"
                        animate={{ opacity: [0.7, 1, 0.7] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        {collection.count}
                      </motion.p>
                      <h3
                        style={{ fontFamily: "var(--font-heading)" }}
                        className="text-3xl md:text-4xl mb-3"
                      >
                        {collection.name}
                      </h3>
                      <p className="text-white/80 mb-4 font-body font-light">
                        {collection.description}
                      </p>
                      <motion.div
                        className="flex items-center text-[#E5C6ED]"
                        whileHover={{ x: 5 }}
                      >
                        <span className="mr-2 font-body">Explore</span>
                        <motion.div
                          animate={{ x: [0, 5, 0] }}
                          transition={{ duration: 1, repeat: Infinity }}
                        >
                          <ArrowRight className="w-5 h-5" />
                        </motion.div>
                      </motion.div>
                    </div>
                  </motion.div>
                </Link>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Category;
