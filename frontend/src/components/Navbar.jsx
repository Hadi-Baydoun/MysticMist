import { Link, useLocation } from "react-router-dom";
import { ShoppingBag, Menu, X, Heart, User } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logoImage from "../assets/logo.png";
export function Navbar() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/shop", label: "Shop" },
    { path: "/contact", label: "Contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/95 backdrop-blur-xl shadow-lg border-b border-purple-100/50"
          : "bg-white/70 backdrop-blur-md border-b border-purple-100/30"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ">
        <div className="flex justify-between items-center h-24">
          {/* Logo with Animation */}
          <Link to="/" className="flex items-center group relative">
            <AnimatePresence mode="wait">
              {!scrolled ? (
                // Typed Text - When at top
                <motion.div
                  key="text-logo"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8, rotateY: 90 }}
                  transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                  className="relative"
                >
                  <h1
                    style={{ fontFamily: "var(--font-heading)" }}
                    className="text-2xl md:text-3xl  bg-clip-text text-[#a156b4] font-bold tracking-wider"
                  >
                    MYSTIC MIST
                  </h1>
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-[#E5C6ED]/20 to-[#a156b4]/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity"
                    animate={{
                      scale: [1, 1.3, 1],
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />
                </motion.div>
              ) : (
                // M Logo - When scrolled
                <motion.div
                  key="m-logo"
                  initial={{ opacity: 0, scale: 0.8, rotateY: -90 }}
                  animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                  className="relative"
                >
                  {logoImage ? (
                    <motion.img
                      src={logoImage}
                      alt="MysticMist"
                      className="h-16 w-auto object-contain"
                      whileHover={{ scale: 1.05, rotate: -3 }}
                      transition={{ duration: 0.3 }}
                    />
                  ) : (
                    <motion.div
                      className="h-16 w-16 rounded-full bg-gradient-to-r from-[#E5C6ED] to-[#a156b4] flex items-center justify-center text-white font-bold text-2xl"
                      whileHover={{ scale: 1.05, rotate: -3 }}
                      transition={{ duration: 0.3 }}
                    >
                      M
                    </motion.div>
                  )}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-[#E5C6ED]/20 to-[#a156b4]/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity"
                    animate={{
                      scale: [1, 1.2, 1],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-10">
            {navLinks.map((link, index) => (
              <Link key={link.path} to={link.path} className="relative group">
                <motion.span
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className={`text-sm tracking-wider uppercase transition-colors font-body ${
                    location.pathname === link.path
                      ? "text-purple-700 font-medium"
                      : "text-gray-600 hover:text-purple-600"
                  }`}
                  whileHover={{ y: -2 }}
                >
                  {link.label}
                </motion.span>

                {/* Animated underline */}
                <motion.span
                  className={`absolute -bottom-2 left-0 h-0.5 bg-gradient-to-r from-[#E5C6ED] via-[#a156b4] to-[#E5C6ED] ${
                    location.pathname === link.path ? "w-full" : "w-0"
                  } group-hover:w-full transition-all duration-300`}
                  initial={false}
                />

                {/* Hover glow */}
                <motion.span
                  className="absolute -inset-2 bg-gradient-to-r from-[#E5C6ED]/10 to-[#a156b4]/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity -z-10 blur-sm"
                  initial={false}
                />
              </Link>
            ))}
          </nav>

          {/* Right Side Icons */}
          <div className="flex items-center space-x-4">
            {/* Wishlist */}
            <motion.button
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              className="hidden md:block relative p-2 text-purple-700 hover:text-purple-900 transition-colors group"
            >
              <Heart className="w-6 h-6" />
              <motion.span
                className="absolute -top-1 -right-1 bg-gradient-to-r from-pink-500 to-purple-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 15 }}
              >
                0
              </motion.span>
              <span className="absolute inset-0 bg-purple-100 rounded-full opacity-0 group-hover:opacity-100 transition-opacity -z-10 blur" />
            </motion.button>

            {/* Cart */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="relative p-2 text-purple-700 hover:text-purple-900 transition-colors group"
            >
              <ShoppingBag className="w-6 h-6" />
              <motion.span
                className="absolute -top-1 -right-1 bg-gradient-to-r from-[#E5C6ED] to-[#a156b4] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center shadow-lg"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 500, damping: 15 }}
              >
                0
              </motion.span>
              <span className="absolute inset-0 bg-purple-100 rounded-full opacity-0 group-hover:opacity-100 transition-opacity -z-10 blur" />
            </motion.button>
            {/* Account */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="hidden md:block relative p-2 text-purple-700 hover:text-purple-900 transition-colors group"
            >
              <User className="w-6 h-6" />
              <span className="absolute inset-0 bg-purple-100 rounded-full opacity-0 group-hover:opacity-100 transition-opacity -z-10 blur" />
            </motion.button>

            {/* Mobile Menu Button */}
            <motion.button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              whileTap={{ scale: 0.95 }}
              className="lg:hidden p-2 text-purple-900 rounded-lg hover:bg-purple-50 transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-purple-100/50 overflow-hidden"
          >
            <nav className="px-4 py-6 space-y-2">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block py-3 px-6 rounded-xl text-lg transition-all font-body ${
                      location.pathname === link.path
                        ? "bg-gradient-to-r from-[#E5C6ED]/30 to-[#a156b4]/20 text-purple-900 shadow-sm"
                        : "text-gray-700 hover:bg-purple-50"
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              {/* Mobile Actions */}
              <div className="pt-4 border-t border-purple-100 space-y-2">
                <motion.button
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                  className="w-full flex items-center space-x-3 py-3 px-6 rounded-xl text-gray-700 hover:bg-purple-50 transition-colors font-body"
                >
                  <User className="w-5 h-5" />
                  <span>Account</span>
                </motion.button>
                <motion.button
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                  className="w-full flex items-center space-x-3 py-3 px-6 rounded-xl text-gray-700 hover:bg-purple-50 transition-colors font-body"
                >
                  <Heart className="w-5 h-5" />
                  <span>Wishlist (0)</span>
                </motion.button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
