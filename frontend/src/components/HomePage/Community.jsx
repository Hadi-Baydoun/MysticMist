import React from "react";
// eslint-disable-next-line no-unused-vars
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Instagram } from "lucide-react";
import { useState, useEffect } from "react";

import { ArrowRight, Sparkles } from "lucide-react";
import { getInstagramPosts } from "../../utils/api";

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
const Community = () => {
  const [instagramPosts, setInstagramPosts] = useState([]);

  useEffect(() => {
    getInstagramPosts().then((data) => {
      // Sort by createdAt (newest first) and take only the latest 6
      const sortedPosts = [...data]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 6);
      setInstagramPosts(sortedPosts);
    });
  }, []);

  const getImageUrl = (image) => {
    if (!image?.url) return null;
    const API_URL =
      import.meta.env.VITE_STRAPI_URL || "http://localhost:1339/api";
    const BASE_URL = API_URL.replace("/api", "");
    return image.url.startsWith("http") ? image.url : `${BASE_URL}${image.url}`;
  };
  return (
    <>
      {/* Instagram Feed */}
      <section className="py-12 pb-32 px-4 sm:px-6 lg:px-[11rem] bg-gradient-to-b from-white to-[#E5C6ED]/10 relative overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-[#E5C6ED]/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-[#a156b4]/10 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto relative z-10">
          <FadeInSection>
            <div className="text-center mb-20">
              {/* Decorative Top Line with Sparkles */}
              <div className="flex items-center justify-center mb-8">
                <motion.div
                  animate={{ rotate: [0, 360], scale: [1, 1.2, 1] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
                >
                  <Sparkles className="w-6 h-6 text-[#a156b4]" />
                </motion.div>
                <motion.div
                  className="h-px w-24 bg-gradient-to-r from-transparent via-[#E5C6ED] to-transparent mx-4"
                  animate={{ scaleX: [1, 1.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />

                <Instagram className="w-10 h-10 text-[#a156b4]" />

                <motion.div
                  className="h-px w-24 bg-gradient-to-l from-transparent via-[#E5C6ED] to-transparent mx-4"
                  animate={{ scaleX: [1, 1.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                />
                <motion.div
                  animate={{ rotate: [0, 360], scale: [1, 1.2, 1] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
                >
                  <Sparkles className="w-6 h-6 text-[#a156b4]" />
                </motion.div>
              </div>

              {/* Title */}
              {/* <a
                href="https://www.instagram.com/mystic.mist.lb"
                target="_blank"
                rel="noopener noreferrer"
              >
                <motion.h2
                  style={{ fontFamily: "var(--font-heading)" }}
                  className="text-5xl md:text-6xl text-[#a156b4] mb-12 cursor-pointer"
                  whileHover={{ letterSpacing: "0.05em" }}
                  transition={{ duration: 0.3 }}
                >
                  @mystic.mist.lb
                </motion.h2>
              </a> */}

              {/* Subtitle with Badge */}
              <div className="flex items-center justify-center space-x-3">
                <motion.div
                  className="px-5 py-2 rounded-full bg-gradient-to-r from-[#E5C6ED]/30 to-[#a156b4]/20 backdrop-blur-sm border border-[#E5C6ED]/40"
                  animate={{
                    boxShadow: [
                      "0 0 0px rgba(229, 198, 237, 0)",
                      "0 0 20px rgba(229, 198, 237, 0.5)",
                      "0 0 0px rgba(229, 198, 237, 0)",
                    ],
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <p className="text-[#a156b4] text-lg font-body">
                    Join Our Fragrance Community
                  </p>
                </motion.div>
              </div>

              {/* Post Count Badge */}
              <motion.div
                className="inline-flex items-center space-x-2 mt-6 px-6 py-3 rounded-full bg-white/80 backdrop-blur-md shadow-lg border border-[#E5C6ED]/50"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <div className="w-2 h-2 rounded-full bg-[#a156b4] animate-pulse" />
                <span className="text-sm text-[#a156b4] font-body">
                  Latest {instagramPosts.length} Posts
                </span>
              </motion.div>
            </div>
          </FadeInSection>

          {/* Instagram Grid - Creative Masonry-style Layout */}
          <div className="relative">
            {/* Grid Container with Staggered Animation */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {instagramPosts.map((post, index) => (
                <FadeInSection key={index} delay={index * 0.08}>
                  <motion.div
                    layout={false}
                    initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{
                      delay: index * 0.1,
                      type: "spring",
                      stiffness: 200,
                      damping: 20,
                    }}
                    whileHover={{
                      scale: 1.1,
                      zIndex: 20,
                    }}
                    style={{ willChange: "transform" }}
                    className="relative group"
                  >
                    <a
                      href={post.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                    >
                      {/* Post Card */}
                      <div
                        className="relative aspect-square rounded-3xl overflow-hidden shadow-lg transition-shadow duration-300 group-hover:shadow-2xl"
                        style={{
                          transform: "translateZ(0)",
                          willChange: "transform",
                        }}
                      >
                        {/* Image */}
                        {getImageUrl(post.image) && (
                          <img
                            src={getImageUrl(post.image)}
                            alt={
                              post.image?.alternativeText ||
                              `Instagram post ${index + 1}`
                            }
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                            style={{ transform: "translateZ(0)" }}
                          />
                        )}

                        {/* Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#a156b4]/80 via-[#a156b4]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                        {/* Simplified Shimmer Effect */}
                        <div
                          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 overflow-hidden"
                          style={{ transform: "translateZ(0)" }}
                        >
                          <motion.div
                            className="absolute inset-0"
                            style={{
                              background:
                                "linear-gradient(135deg, transparent 30%, rgba(255, 255, 255, 0.3) 50%, transparent 70%)",
                              width: "200%",
                              height: "200%",
                            }}
                            animate={{
                              x: ["-100%", "100%"],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              repeatDelay: 1.5,
                              ease: "easeInOut",
                            }}
                          />
                        </div>

                        {/* Instagram Icon with Pulse */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <motion.div
                            className="relative"
                            animate={{
                              scale: [1, 1.15, 1],
                            }}
                            transition={{
                              duration: 1.5,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }}
                            style={{ willChange: "transform" }}
                          >
                            {/* Outer Ring */}
                            <motion.div
                              className="absolute inset-0 -m-6 rounded-full border-2 border-white/50"
                              animate={{
                                scale: [1, 1.4, 1],
                                opacity: [0.5, 0, 0.5],
                              }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut",
                              }}
                              style={{ willChange: "transform, opacity" }}
                            />
                            {/* Icon */}
                            <div className="relative bg-white/20 backdrop-blur-sm p-4 rounded-full">
                              <Instagram className="w-8 h-8 text-white" />
                            </div>
                          </motion.div>
                        </div>

                        {/* Corner Sparkle */}
                        <motion.div
                          className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                          animate={{
                            rotate: 360,
                          }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                          style={{ willChange: "transform" }}
                        >
                          <Sparkles className="w-5 h-5 text-white drop-shadow-lg" />
                        </motion.div>
                      </div>
                    </a>
                  </motion.div>
                </FadeInSection>
              ))}
            </div>
          </div>

          {/* Follow Button - Luxury Design */}
          <FadeInSection delay={0.6}>
            <div className="text-center mt-20">
              <a
                href="https://instagram.com/mystic.mist.lb"
                target="_blank"
                rel="noopener noreferrer"
              >
                <motion.button
                  style={{ fontFamily: "var(--font-heading)" }}
                  className="group relative inline-flex items-center gap-3 px-8 py-4 bg-transparent border-2 border-[#a156b4] text-[#a156b4] rounded-full text-base sm:text-lg font-medium transition-all duration-300 hover:bg-[#a156b4] hover:text-white hover:shadow-lg hover:shadow-[#a156b4]/30 overflow-hidden"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {/* Shimmer effect on hover */}
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                  <Instagram className="w-4 h-4 sm:w-5 sm:h-5 text-[#a156b4] group-hover:text-white transition-colors duration-300" />

                  <span className="relative z-10">Follow Us on Instagram</span>

                  <motion.div
                    className="relative z-10"
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <ArrowRight className="w-5 h-5 text-[#a156b4] group-hover:text-white transition-colors duration-300" />
                  </motion.div>
                </motion.button>
              </a>
            </div>
          </FadeInSection>
        </div>
      </section>
    </>
  );
};

export default Community;
