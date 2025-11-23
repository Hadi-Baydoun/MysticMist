import React, { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Mail, Phone, MapPin, Send, ArrowRight, Instagram, Facebook, Twitter } from "lucide-react";

const Contact = () => {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormState({ name: "", email: "", subject: "", message: "" });
  };

  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email Us",
      content: "hello@mysticmist.com",
      link: "mailto:hello@mysticmist.com",
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Call Us",
      content: "+1 (555) 123-4567",
      link: "tel:+15551234567",
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Visit Us",
      content: "123 Mist Avenue, Cloud City, NY 10001",
      link: "#",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F5F5] pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
            <motion.div
              className="inline-flex items-center gap-2 mb-4"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <Sparkles className="w-5 h-5 text-[#a156b4]" />
              <p
                style={{ fontFamily: "var(--font-heading)" }}
                className="text-[#a156b4]/70 tracking-[0.4em] uppercase text-sm font-light"
              >
                Get In Touch
              </p>
              <Sparkles className="w-5 h-5 text-[#a156b4]" />
            </motion.div>
            <motion.h1
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.6 }}
               style={{ fontFamily: "var(--font-heading)" }}
               className="text-5xl md:text-6xl text-[#a156b4] mb-6"
            >
               Let's Start a Conversation
            </motion.h1>
             <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="h-1 w-32 bg-gradient-to-r from-transparent via-[#E5C6ED] to-transparent mx-auto"
             />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Contact Info Cards */}
            <div className="lg:col-span-1 space-y-6">
                 {contactInfo.map((info, index) => (
                     <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.2, duration: 0.6 }}
                        className="bg-white p-8 rounded-3xl shadow-sm border border-[#E5C6ED]/30 hover:shadow-lg hover:border-[#E5C6ED] transition-all duration-300 group"
                     >
                        <div className="flex items-start space-x-4">
                             <div className="p-3 rounded-2xl bg-[#F5F5F5] text-[#a156b4] group-hover:bg-[#a156b4] group-hover:text-white transition-colors duration-300">
                                 {info.icon}
                             </div>
                             <div>
                                 <h3 style={{ fontFamily: "var(--font-heading)" }} className="text-xl text-[#a156b4] mb-1">{info.title}</h3>
                                 <a href={info.link} className="text-gray-600 hover:text-[#a156b4] transition-colors">
                                     {info.content}
                                 </a>
                             </div>
                        </div>
                     </motion.div>
                 ))}
                 
                 {/* Social Media */}
                 <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.6 }}
                    className="bg-gradient-to-br from-[#a156b4] to-[#8e4a9f] p-8 rounded-3xl shadow-lg text-white text-center"
                 >
                    <h3 style={{ fontFamily: "var(--font-heading)" }} className="text-2xl mb-6">Follow Our Journey</h3>
                    <div className="flex justify-center space-x-6">
                        <a href="#" className="p-3 bg-white/20 rounded-full hover:bg-white hover:text-[#a156b4] transition-all duration-300 backdrop-blur-sm">
                            <Instagram className="w-6 h-6" />
                        </a>
                         <a href="#" className="p-3 bg-white/20 rounded-full hover:bg-white hover:text-[#a156b4] transition-all duration-300 backdrop-blur-sm">
                            <Facebook className="w-6 h-6" />
                        </a>
                         <a href="#" className="p-3 bg-white/20 rounded-full hover:bg-white hover:text-[#a156b4] transition-all duration-300 backdrop-blur-sm">
                            <Twitter className="w-6 h-6" />
                        </a>
                    </div>
                 </motion.div>
            </div>

            {/* Contact Form */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="lg:col-span-2 bg-white rounded-[2.5rem] p-8 md:p-12 shadow-xl border border-[#E5C6ED]/50 relative overflow-hidden"
            >
                {/* Decorative background elements */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-[#E5C6ED]/30 to-transparent rounded-bl-full -mr-16 -mt-16 pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-[#a156b4]/10 to-transparent rounded-tr-full -ml-12 -mb-12 pointer-events-none" />

                {isSubmitted ? (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="h-full flex flex-col items-center justify-center text-center py-20"
                    >
                        <div className="w-20 h-20 bg-[#E5C6ED] rounded-full flex items-center justify-center mb-6 animate-bounce">
                            <Sparkles className="w-10 h-10 text-[#a156b4]" />
                        </div>
                        <h2 style={{ fontFamily: "var(--font-heading)" }} className="text-3xl text-[#a156b4] mb-4">Message Sent!</h2>
                        <p className="text-gray-600 text-lg max-w-md">Thank you for reaching out. We'll get back to you as soon as the mist clears.</p>
                        <button 
                            onClick={() => setIsSubmitted(false)}
                            className="mt-8 px-8 py-3 text-[#a156b4] border border-[#a156b4] rounded-full hover:bg-[#a156b4] hover:text-white transition-colors"
                        >
                            Send Another Message
                        </button>
                    </motion.div>
                ) : (
                    <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm text-[#a156b4] font-medium ml-2">Your Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formState.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-6 py-4 bg-[#F5F5F5] border-transparent focus:bg-white border-2 focus:border-[#E5C6ED] rounded-2xl outline-none transition-all duration-300 placeholder-gray-400"
                                    placeholder="John Doe"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm text-[#a156b4] font-medium ml-2">Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formState.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-6 py-4 bg-[#F5F5F5] border-transparent focus:bg-white border-2 focus:border-[#E5C6ED] rounded-2xl outline-none transition-all duration-300 placeholder-gray-400"
                                    placeholder="john@example.com"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm text-[#a156b4] font-medium ml-2">Subject</label>
                            <select
                                name="subject"
                                value={formState.subject}
                                onChange={handleChange}
                                className="w-full px-6 py-4 bg-[#F5F5F5] border-transparent focus:bg-white border-2 focus:border-[#E5C6ED] rounded-2xl outline-none transition-all duration-300 text-gray-600"
                            >
                                <option value="">Select a topic</option>
                                <option value="general">General Inquiry</option>
                                <option value="order">Order Support</option>
                                <option value="wholesale">Wholesale</option>
                                <option value="collab">Collaboration</option>
                            </select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm text-[#a156b4] font-medium ml-2">Message</label>
                            <textarea
                                name="message"
                                value={formState.message}
                                onChange={handleChange}
                                required
                                rows="6"
                                className="w-full px-6 py-4 bg-[#F5F5F5] border-transparent focus:bg-white border-2 focus:border-[#E5C6ED] rounded-2xl outline-none transition-all duration-300 placeholder-gray-400 resize-none"
                                placeholder="How can we help you today?"
                            />
                        </div>

                        <div className="pt-4">
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="group w-full sm:w-auto flex items-center justify-center gap-3 px-10 py-4 bg-[#a156b4] text-white rounded-full text-lg font-medium transition-all duration-300 hover:bg-[#8e4a9f] hover:shadow-xl hover:shadow-[#a156b4]/30 disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? (
                                    <span className="flex items-center gap-2">
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        Sending...
                                    </span>
                                ) : (
                                    <>
                                        <span>Send Message</span>
                                        <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                )}
            </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
