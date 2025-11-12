import React from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star, Award, Users, Heart } from "lucide-react";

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
const Statistics = () => {
  return (
    <>
      {/* Stats Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#E5C6ED]/10 to-white relative">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            <FadeInSection delay={0.1}>
              <motion.div className="text-center" whileHover={{ y: -5 }}>
                <motion.div
                  className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-[#E5C6ED]/20 to-[#a156b4]/10 backdrop-blur-sm mb-6"
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <Users className="w-10 h-10 text-[#a156b4]" />
                </motion.div>
                <div
                  style={{ fontFamily: "var(--font-heading)" }}
                  className="text-5xl md:text-6xl text-[#a156b4] mb-3"
                >
                  1000+
                </div>
                <p className="text-gray-600 text-lg font-body">
                  Happy Customers
                </p>
              </motion.div>
            </FadeInSection>

            <FadeInSection delay={0.2}>
              <motion.div className="text-center" whileHover={{ y: -5 }}>
                <motion.div
                  className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-[#E5C6ED]/20 to-[#a156b4]/10 backdrop-blur-sm mb-6"
                  animate={{ rotate: [0, -5, 5, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                >
                  <Award className="w-10 h-10 text-[#a156b4]" />
                </motion.div>
                <div
                  style={{ fontFamily: "var(--font-heading)" }}
                  className="text-5xl md:text-6xl text-[#a156b4] mb-3"
                >
                  100%
                </div>
                <p className="text-gray-600 text-lg font-body">
                  Premium Quality
                </p>
              </motion.div>
            </FadeInSection>

            <FadeInSection delay={0.3}>
              <motion.div className="text-center" whileHover={{ y: -5 }}>
                <motion.div
                  className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-[#E5C6ED]/20 to-[#a156b4]/10 backdrop-blur-sm mb-6"
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                >
                  <Star className="w-10 h-10 text-[#a156b4]" />
                </motion.div>
                <div
                  style={{ fontFamily: "var(--font-heading)" }}
                  className="text-5xl md:text-6xl text-[#a156b4] mb-3"
                >
                  5/5
                </div>
                <p className="text-gray-600 text-lg font-body">Rating</p>
              </motion.div>
            </FadeInSection>

            <FadeInSection delay={0.4}>
              <motion.div className="text-center" whileHover={{ y: -5 }}>
                <motion.div
                  className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-[#E5C6ED]/20 to-[#a156b4]/10 backdrop-blur-sm mb-6"
                  animate={{
                    scale: [1, 1.1, 1],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Heart className="w-10 h-10 text-[#a156b4]" />
                </motion.div>
                <div
                  style={{ fontFamily: "var(--font-heading)" }}
                  className="text-5xl md:text-6xl text-[#a156b4] mb-3"
                >
                  25+
                </div>
                <p className="text-gray-600 text-lg font-body">Fragrances</p>
              </motion.div>
            </FadeInSection>
          </div>
        </div>
      </section>
    </>
  );
};

export default Statistics;
