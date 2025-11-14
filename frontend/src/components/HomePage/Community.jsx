import React from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Instagram } from "lucide-react";

const instagramPosts = [
  "https://images.unsplash.com/photo-1713999327513-1f45210c47ce?w=400",
  "https://images.unsplash.com/photo-1582616698198-f978da534162?w=400",
  "https://images.unsplash.com/photo-1629380108574-40c083555579?w=400",
  "https://images.unsplash.com/photo-1668025757022-a75458371576?w=400",
  "https://images.unsplash.com/photo-1759794108525-94ff060da692?w=400",
  "https://images.unsplash.com/photo-1569385210018-127685230669?w=400",
];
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
  return (
    <>
      {/* Instagram Feed */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-[#E5C6ED]/10">
        <div className="max-w-7xl mx-auto">
          <FadeInSection>
            <div className="text-center mb-16">
              <div className="flex items-center justify-center space-x-3 mb-6">
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  <Instagram className="w-8 h-8 text-[#a156b4]" />
                </motion.div>
                <h2
                  style={{ fontFamily: "var(--font-heading)" }}
                  className="text-4xl md:text-5xl text-[#a156b4]"
                >
                  @mystic.mist.lb
                </h2>
              </div>
              <p
                style={{ fontFamily: "var(--font-heading)" }}
                className="text-gray-600 text-lg font-body"
              >
                Join our fragrance community
              </p>
            </div>
          </FadeInSection>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {instagramPosts.map((post, index) => (
              <FadeInSection key={index} delay={index * 0.05}>
                <motion.a
                  href="https://instagram.com/mystic.mist.lb"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, rotate: 3, zIndex: 10 }}
                  className="aspect-square rounded-2xl overflow-hidden shadow-lg relative group block"
                >
                  <img
                    src={post}
                    alt={`Instagram post ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#a156b4]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      <Instagram className="w-8 h-8 text-white" />
                    </motion.div>
                  </div>
                </motion.a>
              </FadeInSection>
            ))}
          </div>

          <FadeInSection delay={0.4}>
            <div className="text-center mt-12">
              <a
                href="https://instagram.com/mystic.mist.lb"
                target="_blank"
                rel="noopener noreferrer"
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <button
                    style={{ fontFamily: "var(--font-heading)" }}
                    className="border-2 border-[#E5C6ED] text-[#a156b4] hover:bg-[#E5C6ED]/10 px-10 py-6 rounded-full text-lg font-body"
                  >
                    Follow Us on Instagram
                    <Instagram className="w-5 h-5 ml-2" />
                  </button>
                </motion.div>
              </a>
            </div>
          </FadeInSection>
        </div>
      </section>
    </>
  );
};

export default Community;
