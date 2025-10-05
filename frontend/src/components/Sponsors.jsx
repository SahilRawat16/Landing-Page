// src/components/Sponsors.jsx
import React from "react";
import { motion } from "framer-motion";

// Replace with your real logos in /assets/sponsors
const sponsors = [
  { id: 1, name: "Google", logo: "/assets/sponsors/google.png" },
  { id: 2, name: "Microsoft", logo: "/assets/sponsors/microsoft.png" },
  { id: 3, name: "Apple", logo: "/assets/sponsors/apple.png" },
  { id: 4, name: "Amazon", logo: "/assets/sponsors/amazon.png" },
  { id: 5, name: "Facebook", logo: "/assets/sponsors/facebook.png" },
];

function Sponsors() {
  return (
    <section className="py-20 px-4 bg-gray-50" id="sponsors">
      <motion.h2
        className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-12"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        Our Sponsors
      </motion.h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 items-center justify-items-center">
        {sponsors.map((sponsor, index) => (
          <motion.div
            key={sponsor.id}
            className="p-6 bg-white rounded-2xl shadow-sm hover:shadow-md flex items-center justify-center transition-all cursor-pointer"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(0,0,0,0.15)" }}
            transition={{ delay: index * 0.15, type: "spring", stiffness: 120 }}
            viewport={{ once: true }}
          >
            <img
              src={sponsor.logo}
              alt={sponsor.name}
              className="max-h-16 object-contain"
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Sponsors;
