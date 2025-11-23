import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Heart, Star, ShieldCheck, Users } from "lucide-react";

const About = () => {
  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const values = [
    {
      icon: <Heart className="w-6 h-6 text-[#a156b4]" />,
      title: "Crafted with Love",
      description:
        "Each fragrance is a labor of love, designed to evoke emotions and memories.",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-[#a156b4]" />,
      title: "Premium Quality",
      description:
        "We use only the finest ingredients, ensuring a long-lasting and luxurious scent.",
    },
    {
      icon: <Users className="w-6 h-6 text-[#a156b4]" />,
      title: "Community First",
      description:
        "We believe in building a community of scent lovers who share our passion for elegance.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F5F5] pt-20">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#E5C6ED]/20 to-transparent pointer-events-none" />
        
        {/* Decorative Elements */}
        <div className="absolute top-20 left-10 animate-pulse">
            <Sparkles className="w-8 h-8 text-[#E5C6ED]" />
        </div>
         <div className="absolute bottom-20 right-10 animate-pulse delay-700">
            <Sparkles className="w-6 h-6 text-[#a156b4]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center max-w-3xl mx-auto"
          >
            <motion.div
              className="inline-flex items-center gap-2 mb-6"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <Sparkles className="w-5 h-5 text-[#a156b4]" />
              <span
                style={{ fontFamily: "var(--font-heading)" }}
                className="text-[#a156b4]/70 tracking-[0.2em] uppercase text-sm font-light"
              >
                Our Story
              </span>
              <Sparkles className="w-5 h-5 text-[#a156b4]" />
            </motion.div>

            <h1
              style={{ fontFamily: "var(--font-heading)" }}
              className="text-5xl md:text-7xl text-[#a156b4] mb-8"
            >
              The Essence of MysticMist
            </h1>

            <p className="text-lg text-gray-600 leading-relaxed mb-10 font-light">
              Born from a desire to capture the ethereal beauty of nature in a
              bottle, MysticMist is more than just a fragrance brand. We are curators of moments,
              blending art and science to create scents that transport you to
              enchanted realms. Our journey began with a simple idea: that everyone deserves a touch of magic in their daily life.
            </p>

            <div className="h-1 w-32 bg-gradient-to-r from-transparent via-[#E5C6ED] to-transparent mx-auto" />
          </motion.div>
        </div>
      </section>

      {/* Image Split Section */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image Grid */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4 mt-8">
                  <img
                    src="https://images.unsplash.com/photo-1616080460795-8e07b82b741c?q=80&w=800&auto=format&fit=crop"
                    alt="Perfume Bottle"
                    className="rounded-2xl shadow-lg w-full h-64 object-cover"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1595425970339-8d0526a18f87?q=80&w=800&auto=format&fit=crop"
                    alt="Flowers"
                    className="rounded-2xl shadow-lg w-full h-48 object-cover"
                  />
                </div>
                <div className="space-y-4">
                  <img
                    src="https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?q=80&w=800&auto=format&fit=crop"
                    alt="Process"
                    className="rounded-2xl shadow-lg w-full h-48 object-cover"
                  />
                   <img
                    src="https://images.unsplash.com/photo-1541625602330-2277a4c46182?q=80&w=800&auto=format&fit=crop"
                    alt="Elegance"
                    className="rounded-2xl shadow-lg w-full h-64 object-cover"
                  />
                </div>
              </div>
              
              {/* Floating Badge */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-md p-6 rounded-full shadow-xl border border-[#E5C6ED]">
                 <div className="text-center">
                    <span style={{ fontFamily: "var(--font-heading)" }} className="block text-3xl text-[#a156b4]">Est.</span>
                    <span style={{ fontFamily: "var(--font-heading)" }} className="block text-xl text-[#a156b4]">2023</span>
                 </div>
              </div>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2
                style={{ fontFamily: "var(--font-heading)" }}
                className="text-4xl text-[#a156b4] mb-6"
              >
                Where Magic Meets Elegance
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                At MysticMist, we believe that a fragrance is the most intense form of memory. 
                Our perfumers work tirelessly to source the rarest ingredients from around the globe, 
                ensuring that every bottle we produce is a masterpiece of olfactory art.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                From the misty hills where our lavender grows to the sun-drenched orchards of our citrus fruits, 
                every element is chosen with purpose. We are committed to sustainable practices, ensuring that 
                our beauty does not come at the cost of our planet.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                 {values.map((value, index) => (
                    <div key={index} className="p-4 bg-white rounded-xl border border-[#E5C6ED]/50 hover:shadow-md transition-shadow text-center sm:text-left">
                        <div className="mb-3 inline-block p-2 bg-[#F5F5F5] rounded-full">{value.icon}</div>
                        <h3 className="font-medium text-[#a156b4] mb-1">{value.title}</h3>
                    </div>
                 ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Detail Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                className="text-center mb-16"
             >
                <h2
                    style={{ fontFamily: "var(--font-heading)" }}
                    className="text-4xl text-[#a156b4] mb-4"
                >
                    Our Core Values
                </h2>
                <div className="h-1 w-20 bg-[#E5C6ED] mx-auto" />
             </motion.div>

             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {values.map((value, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2, duration: 0.6 }}
                        className="text-center p-8 rounded-3xl bg-[#F5F5F5] border border-transparent hover:border-[#E5C6ED] hover:shadow-xl transition-all duration-300 group"
                    >
                        <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-full bg-white text-[#a156b4] shadow-md group-hover:scale-110 transition-transform duration-300">
                            {value.icon}
                        </div>
                        <h3
                            style={{ fontFamily: "var(--font-heading)" }}
                            className="text-2xl text-[#a156b4] mb-4"
                        >
                            {value.title}
                        </h3>
                        <p className="text-gray-600">{value.description}</p>
                    </motion.div>
                ))}
             </div>
        </div>
      </section>
    </div>
  );
};

export default About;
