// src/components/Hero.jsx
import React from "react";
import { motion } from "framer-motion";
import { FiCalendar, FiMapPin, FiUsers, FiArrowRight } from "react-icons/fi";

function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.3 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 20 } },
  };

  const floatingVariants = {
    animate: {
      y: [0, -10, 0],
      transition: { duration: 6, repeat: Infinity, ease: "easeInOut" },
    },
  };

  return (
    <section className="relative flex items-center justify-center min-h-screen bg-gray-50 text-center px-4 pt-24 sm:pt-28 overflow-hidden">
      
      {/* Subtle floating circles */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/4 -left-10 w-64 h-64 bg-gray-200 rounded-full opacity-20"
          variants={floatingVariants}
          animate="animate"
        />
        <motion.div
          className="absolute bottom-1/4 -right-10 w-80 h-80 bg-gray-300 rounded-full opacity-20"
          variants={floatingVariants}
          animate="animate"
          transition={{ delay: 2 }}
        />
      </div>

      <motion.div
        className="relative max-w-5xl mx-auto z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Badge */}
        <motion.div
          variants={itemVariants}
          className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-2 mb-6 shadow-sm"
        >
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm font-medium text-gray-700">
            Early Bird Registration Now Open
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 leading-tight text-gray-900"
        >
          Tech Conference <br /> 2025
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          className="text-xl sm:text-2xl md:text-3xl text-gray-600 max-w-3xl mx-auto mb-10 font-light"
        >
          Where <span className="font-semibold text-gray-800">visionaries</span> gather to shape the future of{" "}
          <span className="font-semibold text-gray-800">technology</span>
        </motion.p>

        {/* Info Stats */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          <div className="flex items-center gap-2 text-gray-700 bg-white px-4 py-2 rounded-xl border border-gray-200 shadow-sm">
            <FiCalendar className="text-blue-500" />
            <span className="font-medium">Oct 20, 2025</span>
          </div>
          <div className="flex items-center gap-2 text-gray-700 bg-white px-4 py-2 rounded-xl border border-gray-200 shadow-sm">
            <FiMapPin className="text-red-500" />
            <span className="font-medium">San Francisco, CA</span>
          </div>
          <div className="flex items-center gap-2 text-gray-700 bg-white px-4 py-2 rounded-xl border border-gray-200 shadow-sm">
            <FiUsers className="text-green-500" />
            <span className="font-medium">5,000+ Attendees</span>
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
        >
          <motion.a
            href="#register"
            className="bg-gray-800 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow hover:bg-gray-900 transition"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Register Now <FiArrowRight className="inline ml-2" />
          </motion.a>

          <motion.a
            href="#highlights"
            className="bg-white text-gray-800 px-8 py-4 rounded-xl font-semibold text-lg border border-gray-300 shadow hover:shadow-md transition"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Watch 2024 Highlights <FiArrowRight className="inline ml-2" />
          </motion.a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col items-center gap-1 text-gray-500"
        >
          <span className="text-sm font-medium">Scroll to explore</span>
          <motion.div
            className="w-6 h-8 border-2 border-gray-400 rounded-full flex justify-center"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="w-1 h-3 bg-gray-400 rounded-full mt-2" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default Hero;
