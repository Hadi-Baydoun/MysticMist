import React from "react";
import { getTestimonials } from "../../utils/api";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star } from "lucide-react";
import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// const testimonials = [
//   {
//     id: 1,
//     name: "Sarah Martinez",
//     image:
//       "https://images.unsplash.com/photo-1545311630-51ea4a4c84de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHdvbWFuJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzYyNzIwMzA4fDA&ixlib=rb-4.1.0&q=80&w=1080",
//     rating: 5,
//     quote:
//       "The most divine body mists! The scent lasts all day and I constantly get compliments. MysticMist has become my signature.",
//     location: "New York, USA",
//   },
//   {
//     id: 2,
//     name: "Lina Khalil",
//     image:
//       "https://images.unsplash.com/photo-1734764627104-6ad22c48af6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWlsaW5nJTIwd29tYW4lMjBiZWF1dHl8ZW58MXx8fHwxNzYyNzc0ODIxfDA&ixlib=rb-4.1.0&q=80&w=1080",
//     rating: 5,
//     quote:
//       "Luxurious quality and beautiful packaging. The fragrances are unique and sophisticated. Worth every penny!",
//     location: "Dubai, UAE",
//   },
//   {
//     id: 3,
//     name: "Maya Roberts",
//     image:
//       "https://images.unsplash.com/photo-1562182856-e39faab686d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwd29tYW4lMjBzbWlsZXxlbnwxfHx8fDE3NjI2ODQ0MjV8MA&ixlib=rb-4.1.0&q=80&w=1080",
//     rating: 5,
//     quote:
//       "I've tried many luxury brands, but MysticMist stands out. The scents are elegant, long-lasting, and make me feel special every day.",
//     location: "London, UK",
//   },
// ];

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

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const testimonialsData = await getTestimonials();

        // Map the API response to match the component's expected format
        const mappedTestimonials = testimonialsData.map((testimonial) => {
          // Handle avatar image URL
          let imageUrl = null;
          if (testimonial.avatar) {
            if (testimonial.avatar.url) {
              const url = testimonial.avatar.url;
              imageUrl = url.startsWith("http")
                ? url
                : `http://localhost:1339${url}`;
            } else if (testimonial.avatar.data) {
              const url = testimonial.avatar.data.attributes?.url;
              if (url) {
                imageUrl = url.startsWith("http")
                  ? url
                  : `http://localhost:1339${url}`;
              }
            }
          }

          return {
            id: testimonial.id,
            name: testimonial.name || "",
            location: testimonial.location || "",
            rating: testimonial.rating || 5,
            quote: testimonial.text || "",
            image: imageUrl,
          };
        });

        setTestimonials(mappedTestimonials);
      } catch (error) {
        console.error("Error loading testimonials:", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);
  return (
    <>
      {/* Testimonials */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 relative lg:px-[10rem] bg-white">
        <div className="max-w-7xl mx-auto ">
          <FadeInSection>
            <div className="text-center mb-20">
              <motion.p
                style={{ fontFamily: "var(--font-heading)" }}
                className="text-[#a156b4]/70 tracking-[0.3em] uppercase mb-4 font-body"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                Testimonials
              </motion.p>
              <h2
                style={{ fontFamily: "var(--font-heading)" }}
                className="text-5xl md:text-6xl text-[#a156b4] mb-6"
              >
                What Our Customers Say
              </h2>
              <motion.div
                className="w-24 h-1 bg-gradient-to-r from-transparent via-[#E5C6ED] to-transparent mx-auto"
                animate={{ scaleX: [1, 1.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
          </FadeInSection>

          {loading ? (
            <div className="text-center py-12">
              <p
                style={{ fontFamily: "var(--font-heading)" }}
                className="text-gray-500"
              >
                Loading testimonials...
              </p>
            </div>
          ) : testimonials.length > 0 ? (
            <Swiper
              modules={[Autoplay, Navigation, Pagination]}
              slidesPerView={1}
              spaceBetween={30}
              loop={true}
              grabCursor={true}
              speed={600}
              resistanceRatio={0.85}
              observer={true}
              observeParents={true}
              autoplay={{ delay: 4000, disableOnInteraction: false }}
              breakpoints={{
                640: { slidesPerView: 2, spaceBetween: 20 },
                1024: { slidesPerView: 3, spaceBetween: 30 },
              }}
              className="!pb-12 !px-4 !pt-4"
            >
              {testimonials.map((testimonial, index) => (
                <SwiperSlide key={testimonial.id}>
                  <FadeInSection delay={index * 0.15}>
                    <motion.div
                      layout={false}
                      whileHover={{ y: -12, scale: 1.02 }}
                      transition={{ duration: 0.2 }}
                      className="group motion-safe p-8 rounded-3xl bg-gradient-to-br from-white/80 to-[#E5C6ED]/20 backdrop-blur-sm border border-[#E5C6ED]/30 shadow-xl group-hover:shadow-[0_25px_50px_-12px_rgba(161,86,180,0.4)] transition-all duration-200 h-full flex flex-col"
                    >
                      <div className="flex items-center space-x-4 mb-6">
                        <motion.div
                          className="w-16 h-16 rounded-full overflow-hidden ring-2 ring-[#E5C6ED]/50 bg-gradient-to-br from-[#E5C6ED] to-[#a156b4] flex items-center justify-center"
                          whileHover={{ scale: 1.1, rotate: 5 }}
                        >
                          {testimonial.image ? (
                            <img
                              src={testimonial.image}
                              alt={testimonial.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <span className="text-white text-xl font-bold">
                              {testimonial.name.charAt(0).toUpperCase()}
                            </span>
                          )}
                        </motion.div>
                        <div>
                          <h4
                            style={{ fontFamily: "var(--font-heading)" }}
                            className="text-lg text-[#a156b4]"
                          >
                            {testimonial.name}
                          </h4>
                          <p
                            style={{ fontFamily: "var(--font-heading)" }}
                            className="text-sm text-gray-500 font-body"
                          >
                            {testimonial.location}
                          </p>
                        </div>
                      </div>

                      <motion.div
                        className="flex mb-4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 + index * 0.1 }}
                      >
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <motion.div
                            key={i}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{
                              delay: 0.6 + i * 0.1,
                              type: "spring",
                            }}
                          >
                            <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                          </motion.div>
                        ))}
                      </motion.div>

                      <p
                        style={{ fontFamily: "var(--font-heading)" }}
                        className="text-gray-700 leading-relaxed flex-1 italic font-light"
                      >
                        "{testimonial.quote}"
                      </p>
                    </motion.div>
                  </FadeInSection>
                </SwiperSlide>
              ))}
            </Swiper>
          ) : (
            <div className="text-center py-12">
              <p
                style={{ fontFamily: "var(--font-heading)" }}
                className="text-gray-500"
              >
                No testimonials found.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Testimonials;
