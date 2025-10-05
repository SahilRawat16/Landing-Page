// src/pages/Home.jsx
import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Speakers from "../components/Speakers";
import Agenda from "../components/Agenda";
import RegistrationForm from "../components/RegistrationForm";
import Sponsors from "../components/Sponsors";
import Footer from "../components/Footer";

function Home() {
  return (
    <div className="font-[Inter]">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Speakers Section */}
      <Speakers />

      {/* Agenda Section */}
      <Agenda />

      {/* Registration Form */}
      <RegistrationForm />

      {/* Sponsors Section */}
      <Sponsors />

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default Home;
