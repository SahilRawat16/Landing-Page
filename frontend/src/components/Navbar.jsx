// src/components/Navbar.jsx
import React, { useState, useEffect } from "react";
import { FiMenu, FiX, FiChevronDown } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState("Home");

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { name: "Home", href: "/", hasDropdown: false },
    { name: "Speakers", href: "#speakers", hasDropdown: false },
    { name: "Agenda", href: "#agenda", hasDropdown: false },
    { name: "Register", href: "#register", hasDropdown: false },
    { name: "Sponsors", href: "#sponsors", hasDropdown: false },
  ];

  // Mobile menu animation
  const menuVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.08 } },
    exit: { opacity: 0, y: -20 },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 200 } },
  };

  return (
    <motion.nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white shadow-md py-2 border-b border-gray-200"
          : "bg-white/95 py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-3 cursor-pointer">
          <div className="w-10 h-10 bg-gray-800 text-white flex items-center justify-center rounded-lg font-bold text-lg">
            T
          </div>
          <div>
            <h1 className="text-xl font-semibold text-gray-900">Techo</h1>
            <p className="text-xs text-gray-500 -mt-1">2025</p>
          </div>
        </div>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-4">
          {links.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className={`px-3 py-2 rounded-lg font-medium transition-colors ${
                  activeLink === link.name
                    ? "text-white bg-gray-800"
                    : "text-gray-700 hover:text-gray-900 hover:bg-gray-100"
                }`}
                onClick={() => setActiveLink(link.name)}
              >
                {link.name}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#register"
              className="px-5 py-2 bg-gray-800 text-white rounded-lg font-semibold shadow hover:bg-gray-900 transition"
            >
              Get Tickets
            </a>
          </li>
        </ul>

        {/* Mobile Menu */}
        <div className="md:hidden flex items-center gap-3">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-lg bg-gray-100 text-gray-700"
          >
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Content */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="md:hidden absolute top-full left-0 right-0 bg-white shadow-lg border-t border-gray-200"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={menuVariants}
          >
            <div className="flex flex-col px-4 py-4 gap-3">
              {links.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  className={`block px-3 py-2 rounded-lg font-medium transition-colors ${
                    activeLink === link.name
                      ? "text-white bg-gray-800"
                      : "text-gray-700 hover:text-gray-900 hover:bg-gray-100"
                  }`}
                  onClick={() => setActiveLink(link.name)}
                  variants={itemVariants}
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.a
                href="#register"
                className="block px-4 py-2 bg-gray-800 text-white rounded-lg font-semibold shadow hover:bg-gray-900 transition mt-2 text-center"
                variants={itemVariants}
              >
                Get Tickets
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

export default Navbar;
