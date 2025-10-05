// src/components/Footer.jsx
import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaYoutube,
  FaGithub,
  FaHeart, // ❤️ Added Heart Icon
} from "react-icons/fa";
import {
  FiMail,
  FiMapPin,
  FiArrowUp,
  FiCalendar,
} from "react-icons/fi";
import { motion } from "framer-motion";

function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "Speakers", href: "#speakers" },
    { name: "Agenda", href: "#agenda" },
    { name: "Register", href: "#register" },
    { name: "Sponsors", href: "#sponsors" },
    { name: "Venue", href: "#venue" },
  ];

  const resources = [
    { name: "Code of Conduct", href: "#" },
    { name: "FAQ", href: "#" },
    { name: "Travel Guide", href: "#" },
    { name: "Accommodation", href: "#" },
    { name: "Press Kit", href: "#" },
    { name: "Contact Us", href: "#" },
  ];

  const socialLinks = [
    { icon: FaFacebookF, href: "#", color: "hover:bg-blue-600" },
    { icon: FaTwitter, href: "#", color: "hover:bg-sky-500" },
    { icon: FaLinkedinIn, href: "#", color: "hover:bg-blue-700" },
    { icon: FaInstagram, href: "#", color: "hover:bg-pink-600" },
    { icon: FaYoutube, href: "#", color: "hover:bg-red-600" },
    { icon: FaGithub, href: "#", color: "hover:bg-gray-800" },
  ];

  return (
    <footer className="relative bg-gray-50 text-gray-700 font-inter overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-6 py-14 md:py-20 z-10">
        {/* Main Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-14 mb-10 text-center sm:text-left"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Brand Section */}
          <div className="flex flex-col items-center sm:items-start">
            <div className="flex items-center justify-center sm:justify-start gap-3 mb-4">
              <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-xl">T</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">Techo</h3>
                <p className="text-sm text-gray-600 font-medium">2025</p>
              </div>
            </div>
            <p className="text-gray-600 leading-relaxed mb-5 text-sm sm:text-base max-w-xs sm:max-w-none">
              Join the most anticipated tech conference of the year. Connect,
              learn, and innovate with industry leaders.
            </p>

            <ul className="space-y-2 text-sm sm:text-base">
              <li className="flex flex-col sm:flex-row sm:items-center justify-center sm:justify-start gap-2 text-gray-600">
                <FiMapPin className="text-blue-500 mx-auto sm:mx-0" />
                <span>Moscone Center, San Francisco</span>
              </li>
              <li className="flex flex-col sm:flex-row sm:items-center justify-center sm:justify-start gap-2 text-gray-600">
                <FiCalendar className="text-green-500 mx-auto sm:mx-0" />
                <span>October 20, 2025</span>
              </li>
              <li className="flex flex-col sm:flex-row sm:items-center justify-center sm:justify-start gap-2 text-gray-600">
                <FiMail className="text-purple-500 mx-auto sm:mx-0" />
                <span>hello@techconf2025.com</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-center sm:items-start">
            <h4 className="text-gray-900 font-bold text-lg mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm sm:text-base">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="hover:text-gray-900 transition-all duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="flex flex-col items-center sm:items-start">
            <h4 className="text-gray-900 font-bold text-lg mb-4">
              Resources
            </h4>
            <ul className="space-y-2 text-sm sm:text-base">
              {resources.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="hover:text-gray-900 transition-all duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social + Scroll Button */}
          <div className="flex flex-col items-center sm:items-start">
            <h4 className="text-gray-900 font-bold text-lg mb-4">
              Stay Connected
            </h4>
            <div className="flex flex-wrap justify-center sm:justify-start gap-3 mb-5">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  className={`w-10 h-10 bg-white rounded-xl flex items-center justify-center text-gray-700 border border-gray-200 transition-all duration-300 ${social.color}`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <social.icon size={16} />
                </motion.a>
              ))}
            </div>
            <button
              onClick={scrollToTop}
              className="flex items-center justify-center gap-2 px-4 py-2 bg-black text-white rounded-xl shadow-md hover:shadow-lg transition-all text-sm sm:text-base"
            >
              <FiArrowUp size={18} />
              <span>Back to Top</span>
            </button>
          </div>
        </motion.div>

        {/* Bottom Section */}
        <div className="border-t border-gray-300 pt-6 text-center text-gray-600 text-xs sm:text-sm flex flex-col sm:flex-row items-center justify-center gap-1">
          <span>© 2025 Tech Conference. All rights reserved. Made with</span>
          <FaHeart className="text-red-500 animate-pulse mx-1" size={14} />
          <span>by Innovators.</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
