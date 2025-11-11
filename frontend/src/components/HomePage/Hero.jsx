import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  Star,
  Award,
  Users,
  Heart,
  Instagram,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const heroSlides = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1668191174012-7d5a78e454a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwd29tYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjI2ODA4NzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Awaken Your Senses",
    subtitle: "Discover the art of luxurious fragrance",
    cta: "Explore Collection",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1759793499819-bf60128a54b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGVsZWdhbnQlMjBwZXJmdW1lfGVufDF8fHx8MTc2Mjc3NDgyMHww&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Elegance in Every Drop",
    subtitle: "Premium body mists crafted with passion",
    cta: "Shop Now",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1610630277373-8cb0eb815de0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBiZWF1dHklMjBsaWZlc3R5bGV8ZW58MXx8fHwxNzYyNzc0ODE5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Your Signature Scent",
    subtitle: "Luxury fragrances that define you",
    cta: "Discover More",
  },
];

const collections = [
  {
    id: 1,
    name: "Body Mists",
    description: "Light, refreshing fragrances for everyday luxury",
    image:
      "https://images.unsplash.com/photo-1759794108525-94ff060da692?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwZXJmdW1lJTIwbWlzdCUyMGJvdHRsZXxlbnwxfHx8fDE3NjI3Njc5OTN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    count: "12 Products",
  },
  {
    id: 2,
    name: "Body Lotions",
    description: "Nourishing formulas with captivating scents",
    image:
      "https://images.unsplash.com/photo-1582616698198-f978da534162?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1pbmluZSUyMGJlYXV0eSUyMHByb2R1Y3RzfGVufDF8fHx8MTc2Mjc2Nzk5M3ww&ixlib=rb-4.1.0&q=80&w=1080",
    count: "8 Products",
  },
  {
    id: 3,
    name: "Gift Sets",
    description: "Curated collections for the perfect gift",
    image:
      "https://images.unsplash.com/photo-1569385210018-127685230669?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjBwcm9kdWN0JTIwZmxhdCUyMGxheXxlbnwxfHx8fDE3NjI3NDU1MTh8MA&ixlib=rb-4.1.0&q=80&w=1080",
    count: "5 Sets",
  },
];

const testimonials = [
  {
    id: 1,
    name: "Sarah Martinez",
    image:
      "https://images.unsplash.com/photo-1545311630-51ea4a4c84de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHdvbWFuJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzYyNzIwMzA4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 5,
    quote:
      "The most divine body mists! The scent lasts all day and I constantly get compliments. MysticMist has become my signature.",
    location: "New York, USA",
  },
  {
    id: 2,
    name: "Lina Khalil",
    image:
      "https://images.unsplash.com/photo-1734764627104-6ad22c48af6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWlsaW5nJTIwd29tYW4lMjBiZWF1dHl8ZW58MXx8fHwxNzYyNzc0ODIxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 5,
    quote:
      "Luxurious quality and beautiful packaging. The fragrances are unique and sophisticated. Worth every penny!",
    location: "Dubai, UAE",
  },
  {
    id: 3,
    name: "Maya Roberts",
    image:
      "https://images.unsplash.com/photo-1562182856-e39faab686d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwd29tYW4lMjBzbWlsZXxlbnwxfHx8fDE3NjI2ODQ0MjV8MA&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 5,
    quote:
      "I've tried many luxury brands, but MysticMist stands out. The scents are elegant, long-lasting, and make me feel special every day.",
    location: "London, UK",
  },
];

const featuredProducts = [
  {
    id: 1,
    name: "Velvet Dreams",
    category: "Body Mist",
    price: 45,
    image:
      "https://images.unsplash.com/photo-1713999327513-1f45210c47ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaW5rJTIwcGVyZnVtZSUyMGJvdHRsZXxlbnwxfHx8fDE3NjI3Njc5OTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    badge: "Bestseller",
  },
  {
    id: 2,
    name: "Rose Glow",
    category: "Body Lotion",
    price: 38,
    image:
      "https://images.unsplash.com/photo-1668025757022-a75458371576?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib2R5JTIwbG90aW9uJTIwYm90dGxlfGVufDF8fHx8MTc2Mjc2MDc2Mnww&ixlib=rb-4.1.0&q=80&w=1080",
    badge: "New",
  },
  {
    id: 3,
    name: "Lavender Serenity",
    category: "Gift Set",
    price: 65,
    image:
      "https://images.unsplash.com/photo-1629380108574-40c083555579?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGElMjBiZWF1dHklMjBwcm9kdWN0c3xlbnwxfHx8fDE3NjI3Njc5OTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    badge: "Popular",
  },
  {
    id: 4,
    name: "Vanilla Bliss",
    category: "Body Mist",
    price: 42,
    image:
      "https://images.unsplash.com/photo-1759794108525-94ff060da692?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwZXJmdW1lJTIwbWlzdCUyMGJvdHRsZXxlbnwxfHx8fDE3NjI3Njc5OTN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    badge: "Trending",
  },
];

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

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setDirection(1);
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentSlide(
      (prev) => (prev - 1 + heroSlides.length) % heroSlides.length
    );
  };

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      x: direction > 0 ? -1000 : 1000,
      opacity: 0,
    }),
  };

  return (
    <div className="min-h-screen overflow-hidden">
      {/* Hero Slider - Horizontal Movement */}
      <section className="relative h-screen w-full overflow-hidden">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentSlide}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 200, damping: 30 },
              opacity: { duration: 0.4 },
            }}
            className="absolute inset-0"
          >
            <img
              src={heroSlides[currentSlide].image}
              alt={heroSlides[currentSlide].title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#a156b4]/30 via-transparent to-transparent" />
          </motion.div>
        </AnimatePresence>

        {/* Animated sparkles in corner */}
        {/* <motion.div
          className="absolute top-20 right-20 z-10"
          animate={{
            rotate: 360,
            scale: [1, 1.2, 1],
          }}
          transition={{
            rotate: { duration: 20, repeat: Infinity, ease: "linear" },
            scale: { duration: 2, repeat: Infinity, ease: "easeInOut" },
          }}
        >
          <Sparkles className="w-16 h-16 text-[#E5C6ED]/40" />
        </motion.div> */}

        {/* Slider Content */}
        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
          <motion.div
            key={`content-${currentSlide}`}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="max-w-3xl"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="inline-flex items-center space-x-2 px-5 py-2 rounded-full bg-[#E5C6ED]/20 backdrop-blur-md border border-[#E5C6ED]/30 mb-6"
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              >
                <Sparkles className="w-4 h-4 text-[#E5C6ED]" />
              </motion.div>
              <span className="text-sm text-white font-body">
                Premium Fragrance
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              style={{ fontFamily: "var(--font-heading)" }}
              className="text-6xl md:text-7xl lg:text-8xl text-white mb-6 leading-[1.1]"
            >
              {heroSlides[currentSlide].title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="text-xl md:text-2xl text-white/90 mb-10 font-body font-light"
            >
              {heroSlides[currentSlide].subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              <Link to="/shop">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <button className="bg-gradient-to-r from-[#E5C6ED] to-[#a156b4] hover:from-[#a156b4] hover:to-[#E5C6ED] text-white px-10 py-7 rounded-full text-lg shadow-2xl shadow-[#E5C6ED]/30 backdrop-blur-sm group font-body">
                    {heroSlides[currentSlide].cta}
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
            </motion.div>
          </motion.div>
        </div>

        {/* Slider Controls */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center space-x-6 z-20">
          <motion.button
            onClick={prevSlide}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center hover:bg-white/20 transition-all"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </motion.button>

          <div className="flex space-x-2">
            {heroSlides.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => {
                  setDirection(index > currentSlide ? 1 : -1);
                  setCurrentSlide(index);
                }}
                animate={{
                  scale: index === currentSlide ? 1 : 0.8,
                }}
                className={`h-2 rounded-full transition-all ${
                  index === currentSlide
                    ? "w-12 bg-[#E5C6ED]"
                    : "w-2 bg-white/40"
                }`}
              />
            ))}
          </div>

          <motion.button
            onClick={nextSlide}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center hover:bg-white/20 transition-all"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </motion.button>
        </div>
      </section>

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
            {featuredProducts.map((product, index) => (
              <FadeInSection key={product.id} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -15, rotate: -1 }}
                  transition={{ duration: 0.4, type: "spring", stiffness: 300 }}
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
            ))}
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

      {/* Testimonials */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <FadeInSection>
            <div className="text-center mb-20">
              <motion.p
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <FadeInSection key={testimonial.id} delay={index * 0.15}>
                <motion.div
                  whileHover={{ y: -12, scale: 1.02 }}
                  transition={{ duration: 0.4 }}
                  className="p-8 rounded-3xl bg-gradient-to-br from-white/80 to-[#E5C6ED]/20 backdrop-blur-sm border border-[#E5C6ED]/30 shadow-xl h-full flex flex-col"
                >
                  <div className="flex items-center space-x-4 mb-6">
                    <motion.div
                      className="w-16 h-16 rounded-full overflow-hidden ring-2 ring-[#E5C6ED]/50"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                    >
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                    <div>
                      <h4
                        style={{ fontFamily: "var(--font-heading)" }}
                        className="text-lg text-[#a156b4]"
                      >
                        {testimonial.name}
                      </h4>
                      <p className="text-sm text-gray-500 font-body">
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
                        transition={{ delay: 0.6 + i * 0.1, type: "spring" }}
                      >
                        <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      </motion.div>
                    ))}
                  </motion.div>

                  <p
                    style={{ fontFamily: "var(--font-body)" }}
                    className="text-gray-700 leading-relaxed flex-1 italic font-light"
                  >
                    "{testimonial.quote}"
                  </p>
                </motion.div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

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
              <p className="text-gray-600 text-lg font-body">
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
                  <button className="border-2 border-[#E5C6ED] text-[#a156b4] hover:bg-[#E5C6ED]/10 px-10 py-6 rounded-full text-lg font-body">
                    Follow Us on Instagram
                    <Instagram className="w-5 h-5 ml-2" />
                  </button>
                </motion.div>
              </a>
            </div>
          </FadeInSection>
        </div>
      </section>
    </div>
  );
}
