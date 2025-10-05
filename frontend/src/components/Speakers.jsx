// src/components/Speakers.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiTwitter, FiLinkedin, FiGithub, FiExternalLink } from "react-icons/fi";

const speakers = [
  {
    id: 1,
    name: "Alice Johnson",
    title: "Senior Frontend Architect",
    company: "Google",
    img: "/assets/speakers/alice.jpg",
    bio: "Leading frontend innovations with 10+ years experience in scalable web applications.",
    social: { twitter: "#", linkedin: "#", github: "#" },
    topics: ["React", "Performance", "Web3"],
    featured: true
  },
  {
    id: 2,
    name: "Bob Smith",
    title: "Backend Engineering Lead",
    company: "Microsoft",
    img: "/assets/speakers/bob.jpg",
    bio: "Specialized in distributed systems and cloud infrastructure at scale.",
    social: { twitter: "#", linkedin: "#" },
    topics: ["Microservices", "AWS", "Database"],
    featured: false
  },
  {
    id: 3,
    name: "Carol Lee",
    title: "Chief Design Officer",
    company: "Apple",
    img: "/assets/speakers/carol.jpg",
    bio: "Pioneering human-centered design with focus on accessibility and inclusion.",
    social: { twitter: "#", linkedin: "#", github: "#" },
    topics: ["UX Research", "Design Systems", "AI/ML"],
    featured: true
  },
  {
    id: 4,
    name: "David Kim",
    title: "Full-Stack Architect",
    company: "Netflix",
    img: "/assets/speakers/david.jpg",
    bio: "Building resilient systems that serve millions of users worldwide.",
    social: { twitter: "#", linkedin: "#", github: "#" },
    topics: ["TypeScript", "Node.js", "DevOps"],
    featured: false
  }
];

function Speakers() {
  const [selectedSpeaker, setSelectedSpeaker] = useState(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 100, damping: 15 } },
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.8, transition: { duration: 0.3 } },
    visible: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 200, damping: 25 } },
    exit: { opacity: 0, scale: 0.8, transition: { duration: 0.2 } },
  };

  return (
    <section id="speakers" className="relative py-24 bg-gray-50 px-4 overflow-hidden">
      <div className="relative max-w-7xl mx-auto z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-2 mb-6 shadow-sm">
            <span className="text-sm font-medium text-gray-700">Industry Leaders</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 text-gray-900">
            Featured Speakers
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Learn from the brightest minds shaping the future of technology.
          </p>
        </motion.div>

        {/* Speakers Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {speakers.map((speaker) => (
            <motion.div
              key={speaker.id}
              variants={cardVariants}
              className="group relative bg-white rounded-3xl shadow-sm hover:shadow-md overflow-hidden border border-gray-200 cursor-pointer"
              whileHover={{ y: -5, scale: 1.02 }}
              onClick={() => setSelectedSpeaker(speaker)}
            >
              {/* Featured Badge */}
              {speaker.featured && (
                <div className="absolute top-4 left-4 z-10 bg-gray-900 text-white px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                  Keynote
                </div>
              )}

              {/* Image */}
              <div className="h-64 w-full overflow-hidden relative">
                <img
                  src={speaker.img}
                  alt={speaker.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Info */}
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-gray-800 transition-colors">{speaker.name}</h3>
                <p className="text-gray-800 text-sm font-semibold">{speaker.title}</p>
                <p className="text-gray-600 text-sm mb-2">{speaker.company}</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {speaker.topics.map((topic) => (
                    <span key={topic} className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded-full">
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <button className="bg-gray-900 text-white px-8 py-4 rounded-2xl font-semibold shadow hover:shadow-md hover:scale-105 transform transition duration-300">
            Apply to Speak
          </button>
        </motion.div>
      </div>

      {/* Speaker Modal */}
      <AnimatePresence>
        {selectedSpeaker && (
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedSpeaker(null)}
          >
            <motion.div
              className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6"
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{selectedSpeaker.name}</h3>
                  <p className="text-gray-800 font-semibold">{selectedSpeaker.title}</p>
                  <p className="text-gray-700">{selectedSpeaker.company}</p>
                </div>
                {selectedSpeaker.featured && (
                  <div className="bg-gray-900 text-white font-bold px-3 py-1 rounded-full text-sm">
                    Keynote
                  </div>
                )}
              </div>
              <p className="text-gray-600 mb-4">{selectedSpeaker.bio}</p>
              <div className="flex gap-3 mb-4 text-gray-600">
                {selectedSpeaker.social.twitter && <FiTwitter size={20} className="hover:text-blue-500 transition" />}
                {selectedSpeaker.social.linkedin && <FiLinkedin size={20} className="hover:text-blue-600 transition" />}
                {selectedSpeaker.social.github && <FiGithub size={20} className="hover:text-black transition" />}
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedSpeaker.topics.map((topic) => (
                  <span key={topic} className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm">
                    {topic}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default Speakers;
