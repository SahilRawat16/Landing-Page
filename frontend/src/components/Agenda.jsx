// src/components/Agenda.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiClock, FiMapPin, FiUsers, FiChevronDown, FiCalendar, FiPlay } from "react-icons/fi";

const agendaData = {
  "Day 1": [
    {
      id: 1,
      time: "08:00 AM",
      duration: "30 min",
      title: "Registration & Breakfast",
      description: "Check-in and enjoy breakfast while networking with fellow attendees",
      type: "networking",
      location: "Main Lobby",
      speaker: null,
      capacity: "All Attendees",
      tags: ["Networking", "Welcome"]
    },
    {
      id: 2,
      time: "09:00 AM",
      duration: "60 min",
      title: "Opening Keynote: The Future of Web Development",
      description: "Join our keynote speaker as they explore the evolving landscape of web technologies and what's coming next in 2025 and beyond.",
      type: "keynote",
      location: "Grand Ballroom",
      speaker: "Alice Johnson",
      capacity: "All Attendees",
      tags: ["Keynote", "Web Development", "Future Trends"],
      featured: true
    },
    {
      id: 3,
      time: "10:30 AM",
      duration: "90 min",
      title: "Advanced React Patterns Workshop",
      description: "Deep dive into advanced React patterns including compound components, render props, and state management strategies for large-scale applications.",
      type: "workshop",
      location: "Room 201",
      speaker: "David Kim",
      capacity: "50 attendees",
      tags: ["React", "Workshop", "Advanced"],
      level: "Advanced"
    },
    {
      id: 4,
      time: "10:30 AM",
      duration: "90 min",
      title: "Getting Started with TypeScript",
      description: "Perfect for developers new to TypeScript. Learn the fundamentals and best practices for type-safe JavaScript development.",
      type: "workshop",
      location: "Room 202",
      speaker: "Bob Smith",
      capacity: "40 attendees",
      tags: ["TypeScript", "Beginner", "Fundamentals"],
      level: "Beginner"
    },
    {
      id: 5,
      time: "12:30 PM",
      duration: "90 min",
      title: "Networking Lunch",
      description: "Connect with speakers and fellow developers over a curated lunch experience. Perfect for making new connections.",
      type: "networking",
      location: "Dining Hall",
      speaker: null,
      capacity: "All Attendees",
      tags: ["Networking", "Lunch"]
    },
    {
      id: 6,
      time: "02:00 PM",
      duration: "60 min",
      title: "Building Scalable Backend Systems",
      description: "Explore architecture patterns and best practices for building backend systems that scale to millions of users.",
      type: "talk",
      location: "Room 301",
      speaker: "Frank Zhang",
      capacity: "100 attendees",
      tags: ["Backend", "Scalability", "Architecture"]
    },
    {
      id: 7,
      time: "03:30 PM",
      duration: "60 min",
      title: "Design Systems in Practice",
      description: "Learn how to build and maintain effective design systems that improve consistency and developer experience.",
      type: "talk",
      location: "Room 302",
      speaker: "Carol Lee",
      capacity: "80 attendees",
      tags: ["Design Systems", "UI/UX", "Development"]
    }
  ],
};

function Agenda() {
  const [activeDay, setActiveDay] = useState("Day 1");
  const [expandedSession, setExpandedSession] = useState(null);

  const getTypeColor = (type) => {
    const colors = {
      keynote: "from-purple-500 to-pink-500",
      workshop: "from-blue-500 to-cyan-500",
      talk: "from-green-500 to-emerald-500",
      networking: "from-orange-500 to-red-500",
      panel: "from-indigo-500 to-purple-500"
    };
    return colors[type] || "from-gray-500 to-gray-600";
  };

  const getTypeIcon = (type) => {
    const icons = {
      keynote: "🎤",
      workshop: "🛠️",
      talk: "💬",
      networking: "🤝",
      panel: "👥"
    };
    return icons[type] || "📅";
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } }
  };

  return (
    <section id="agenda" className="relative py-24 bg-gray-50 px-4 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-80 h-80 bg-gray-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-gray-300/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-6xl mx-auto z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 bg-black/80 text-white px-4 py-2 rounded-full mb-6 shadow-lg">
            <FiCalendar className="text-white" />
            <span className="text-sm font-medium">October 20, 2025</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 text-gray-900">
            Conference Agenda
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            One Day of immersive learning, networking, and innovation. Plan your perfect conference experience.
          </p>
        </motion.div>

        {/* Day Selector */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          {Object.keys(agendaData).map((day) => (
            <button
              key={day}
              onClick={() => setActiveDay(day)}
              className={`px-6 py-3 rounded-2xl font-semibold transition-all duration-300 ${
                activeDay === day
                  ? "bg-black text-white shadow-lg transform scale-105"
                  : "bg-white text-gray-600 hover:bg-gray-900 hover:text-white border border-gray-200/50 hover:scale-105"
              }`}
            >
              {day}
            </button>
          ))}
        </motion.div>

        {/* Agenda Timeline */}
        <motion.div
          className="relative max-w-4xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Timeline Line */}
          <div className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gray-300 transform -translate-x-1/2 hidden sm:block"></div>

          {(agendaData[activeDay] || []).map((session, index) => (
            <motion.div
              key={session.id}
              variants={itemVariants}
              className={`relative flex flex-col sm:flex-row items-start mb-8 group ${
                index % 2 === 0 ? "sm:flex-row-reverse" : ""
              }`}
            >
              {/* Time Dot */}
              <div className="absolute left-6 sm:left-1/2 w-4 h-4 bg-black rounded-full transform -translate-x-1/2 z-10 hidden sm:block"></div>

              {/* Time Label - Mobile */}
              <div className="sm:hidden bg-black text-white px-4 py-2 rounded-2xl font-bold mb-4 shadow-lg">
                {session.time}
              </div>

              {/* Session Card */}
              <div className={`sm:w-5/12 ${index % 2 === 0 ? "sm:pr-12" : "sm:pl-12"}`}>
                <motion.div
                  className={`bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl border border-gray-200 cursor-pointer transition-all duration-300 group-hover:scale-105 ${
                    session.featured ? "ring-2 ring-purple-500/50" : ""
                  }`}
                  whileHover={{ y: -5 }}
                  onClick={() =>
                    setExpandedSession(expandedSession === session.id ? null : session.id)
                  }
                >
                  {/* Session Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 bg-black text-white rounded-xl flex items-center justify-center text-lg font-bold`}
                      >
                        {getTypeIcon(session.type)}
                      </div>
                      <div>
                        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold capitalize bg-gray-100 text-gray-800">
                          {session.type}
                        </span>
                        {session.level && (
                          <span className="inline-block px-2 py-1 rounded-full text-xs font-semibold ml-2 bg-gray-200 text-gray-700">
                            {session.level}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-gray-500">
                      <FiClock size={16} />
                      <span className="text-sm font-medium">{session.duration}</span>
                    </div>
                  </div>

                  {/* Session Content */}
                  <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight">
                    {session.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">{session.description}</p>

                  {/* Session Meta */}
                  <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-1">
                      <FiMapPin size={14} />
                      <span>{session.location}</span>
                    </div>
                    {session.speaker && (
                      <div className="flex items-center gap-1">
                        <FiUsers size={14} />
                        <span>{session.speaker}</span>
                      </div>
                    )}
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {session.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Expand Button */}
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200/50">
                    <span className="text-black text-sm font-semibold flex items-center gap-1">
                      {session.capacity}
                    </span>
                    <motion.div
                      animate={{ rotate: expandedSession === session.id ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <FiChevronDown className="text-gray-400" />
                    </motion.div>
                  </div>

                  {/* Expanded Details */}
                  <AnimatePresence>
                    {expandedSession === session.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="mt-4 pt-4 border-t border-gray-200/50"
                      >
                        <div className="space-y-3">
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-2">About this session</h4>
                            <p className="text-gray-600 text-sm leading-relaxed">
                              {session.description}
                            </p>
                          </div>

                          {session.speaker && (
                            <div>
                              <h4 className="font-semibold text-gray-900 mb-1">Speaker</h4>
                              <p className="text-blue-500 text-sm">{session.speaker}</p>
                            </div>
                          )}

                          <div className="flex gap-4">
                            <div>
                              <h4 className="font-semibold text-gray-900 mb-1">Duration</h4>
                              <p className="text-gray-600 text-sm">{session.duration}</p>
                            </div>
                            <div>
                              <h4 className="font-semibold text-gray-900 mb-1">Capacity</h4>
                              <p className="text-gray-600 text-sm">{session.capacity}</p>
                            </div>
                          </div>

                          <button className="w-full bg-black text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-all duration-300 mt-2">
                            <FiPlay size={16} />
                            Add to My Schedule
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>

              {/* Time Label - Desktop */}
              <div className={`hidden sm:block sm:w-5/12 ${index % 2 === 0 ? "text-left pr-12" : "text-right pl-12"}`}>
                <div className="bg-white px-4 py-3 rounded-2xl shadow-lg border border-gray-200/50 inline-block">
                  <div className="font-bold text-gray-900 text-lg">{session.time}</div>
                  <div className="text-gray-500 text-sm">{session.duration}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <p className="text-gray-600 mb-6">Ready to plan your conference experience?</p>
          <button className="bg-black text-white px-8 py-4 rounded-2xl font-semibold shadow-lg hover:shadow-xl hover:scale-105 transform transition-all duration-300">
            Download Full Schedule
          </button>
        </motion.div>
      </div>
    </section>
  );
}

export default Agenda;
