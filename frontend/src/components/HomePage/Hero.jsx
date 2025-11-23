import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, ArrowRight, Sparkles } from "lucide-react";

const heroSlides = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1668191174012-7d5a78e454a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwd29tYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjI2ODA4NzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Awaken Your Senses",
    subtitle: "Discover the art of luxurious fragrance",
    cta: "Explore Collection",
    accent: "#E5C6ED",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1759793499819-bf60128a54b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGVsZWdhbnQlMjBwZXJmdW1lfGVufDF8fHx8MTc2Mjc3NDgyMHww&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Elegance in Every Drop",
    subtitle: "Premium body mists crafted with passion",
    cta: "Shop Now",
    accent: "#C8A2D0",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1610630277373-8cb0eb815de0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBiZWF1dHklMjBsaWZlc3R5bGV8ZW58MXx8fHwxNzYyNzc0ODE5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Your Signature Scent",
    subtitle: "Luxury fragrances that define you",
    cta: "Discover More",
    accent: "#a156b4",
  },
];

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + heroSlides.length) % heroSlides.length
    );
  };

  return (
    <div className="min-h-screen overflow-hidden">
      {/* Hero Slider with Crossfade */}
      <section className="relative h-screen w-full overflow-hidden bg-black">
        {/* Background Images Stack */}
        <div className="absolute inset-0">
          {heroSlides.map((slide, index) => (
            <motion.div
              key={slide.id}
              initial={false}
              animate={{
                opacity: index === currentSlide ? 1 : 0,
                scale: index === currentSlide ? 1 : 1.1,
              }}
              transition={{
                opacity: { duration: 1.2, ease: "easeInOut" },
                scale: { duration: 7, ease: "linear" },
              }}
              className="absolute inset-0"
            >
              <div className="relative w-full h-full">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover"
                />
                {/* Enhanced Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[--accent]/40 via-transparent to-transparent"
                  style={{ "--accent": slide.accent }}
                />
                {/* Vignette Effect */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,black_100%)] opacity-40" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Floating Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-[#E5C6ED] rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0, 0.6, 0],
                scale: [0, 1, 0],
              }}
              transition={{
                duration: 3 + Math.random() * 4,
                repeat: Infinity,
                delay: Math.random() * 5,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        {/* Content */}
        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center z-10">
          <div className="max-w-3xl">
            {/* Badge */}
            <motion.div
              key={`badge-${currentSlide}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 mb-8 group hover:bg-white/10 transition-all"
            >
              <motion.div>
                <Sparkles className="w-4 h-4 text-[#E5C6ED]" />
              </motion.div>
              <span
                style={{ fontFamily: "var(--font-heading)" }}
                className="text-sm text-white/90 font-medium tracking-wide"
              >
                Premium Fragrance Collection
              </span>
            </motion.div>

            {/* Title */}
            <motion.h1
              key={`title-${currentSlide}`}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.3,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{ fontFamily: "var(--font-heading)" }}
              className="text-6xl md:text-7xl lg:text-8xl text-white mb-6 leading-[0.95] tracking-tight font-bold"
            >
              {heroSlides[currentSlide].title.split(" ").map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
                  className="inline-block mr-4"
                >
                  {word}
                </motion.span>
              ))}
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              key={`subtitle-${currentSlide}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7 }}
              style={{ fontFamily: "var(--font-heading)" }}
              className="text-xl md:text-2xl text-white/80 mb-12 font-light tracking-wide max-w-2xl"
            >
              {heroSlides[currentSlide].subtitle}
            </motion.p>

            {/* CTA Button */}
            <motion.div
              key={`cta-${currentSlide}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.9 }}
            >
              <motion.button
                style={{ fontFamily: "var(--font-heading)" }}
                className="group relative inline-flex items-center gap-3 px-8 py-4 bg-[#B57DC2] border-2 border-[#B57DC2] text-white rounded-full text-base sm:text-lg font-medium transition-all duration-300 hover:bg-[#B57DC2]/90 hover:shadow-lg hover:shadow-[#B57DC2]/30 overflow-hidden"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Shimmer effect on hover */}
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-[#E5C6ED] group-hover:text-white transition-colors duration-300" />

                <span className="relative z-10">
                  {heroSlides[currentSlide].cta}
                </span>

                <motion.div
                  className="relative z-10"
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <ArrowRight className="w-5 h-5" />
                </motion.div>
              </motion.button>
            </motion.div>
          </div>
        </div>

        {/* Enhanced Slider Controls */}
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex items-center space-x-8 z-20">
          {/* Previous Button */}
          <motion.button
            onClick={prevSlide}
            whileHover={{ scale: 1.15, x: -3 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
            className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center hover:bg-white/20 hover:border-white/30 transition-all duration-300 ease-out group shadow-lg"
          >
            <ChevronLeft className="w-6 h-6 text-white group-hover:text-[#E5C6ED] transition-colors duration-300 ease-out" />
          </motion.button>

          {/* Progress Indicators */}
          <div className="flex items-center space-x-3 px-6 py-3 rounded-full bg-white/5 backdrop-blur-xl border border-white/10">
            {heroSlides.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className="relative group"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  animate={{
                    width: index === currentSlide ? "48px" : "8px",
                    backgroundColor:
                      index === currentSlide
                        ? "#E5C6ED"
                        : "rgba(255, 255, 255, 0.4)",
                  }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="h-2 rounded-full hover:bg-[#E5C6ED]/60 transition-colors"
                />

                {/* Active Indicator Animation */}
                {index === currentSlide && (
                  <motion.div
                    layoutId="activeSlide"
                    className="absolute inset-0 bg-[#E5C6ED]/20 rounded-full"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </motion.button>
            ))}
          </div>

          {/* Next Button */}
          <motion.button
            onClick={nextSlide}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
            className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center hover:bg-white/20 hover:border-white/30 transition-all duration-300 ease-out group shadow-lg"
          >
            <ChevronRight className="w-6 h-6 text-white group-hover:text-[#E5C6ED] transition-colors duration-300 ease-out" />
          </motion.button>
        </div>
      </section>
    </div>
  );
}
