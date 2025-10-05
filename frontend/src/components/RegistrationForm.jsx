// src/components/RegistrationForm.jsx
import React, { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import { motion, AnimatePresence } from "framer-motion";
import { FiUser, FiMail, FiCheck, FiArrowRight, FiCalendar, FiMapPin, FiUsers, FiAward } from "react-icons/fi";
import "react-toastify/dist/ReactToastify.css";

const tickets = [
  { id: "general", name: "General Admission", price: "$29", features: ["All sessions", "Lunch & refreshments", "Swag bag"] },
  { id: "vip", name: "VIP Pass", price: "$59", features: ["Everything in General", "VIP lounge", "Speaker meet & greet"]},
  { id: "student", name: "Student Pass", price: "$9", features: ["All sessions", "Student networking", "Lunch included"]}
];

const workshops = ["React Advanced Patterns", "TypeScript Masterclass", "Cloud Infrastructure", "UI/UX Design Workshop", "AI/ML Fundamentals", "None"];

function RegistrationForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", company: "", ticket: "general", attendees: "1", dietary: "", workshop: "" });
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const next = () => setStep(prev => prev + 1);
  const prev = () => setStep(prev => prev - 1);

  const handleSubmit = async () => {
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 2000));
    toast.success("🎉 Registration Successful! Check your email for confirmation.", { position: "top-center" });
    setSubmitting(false);
    setForm({ name: "", email: "", phone: "", company: "", ticket: "general", attendees: "1", dietary: "", workshop: "" });
    setStep(1);
  };

  const stepVariants = { hidden: { opacity: 0, x: 50 }, visible: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -50 } };

  return (
    <section className="relative py-24 bg-gray-50 px-4 overflow-hidden" id="register">
      {/* Header / Hero Section */}
      <div className="max-w-4xl mx-auto text-center mb-16">
        <div className="inline-flex items-center gap-2 bg-gray-100 rounded-full px-4 py-2 mb-6 shadow">
          <FiAward className="text-purple-600" />
          <span className="text-sm font-medium text-gray-700">Limited Spots</span>
        </div>
        <h2 className="text-4xl font-bold mb-4 text-gray-900">Register Now</h2>
        <p className="text-gray-600">Join 5,000+ tech enthusiasts for an unforgettable experience!</p>
      </div>

      {/* Form Container */}
      <div className="max-w-4xl mx-auto bg-gray-50 p-8 rounded-2xl shadow-lg border border-gray-200">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div key="1" variants={stepVariants} initial="hidden" animate="visible" exit="exit" className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Choose Ticket</h3>
              <div className="grid md:grid-cols-3 gap-6">
                {tickets.map(ticket => (
                  <div key={ticket.id} className={`p-6 rounded-xl border cursor-pointer transition ${form.ticket===ticket.id?'border-black shadow':'border-gray-200 hover:border-gray-500'}`} onClick={() => setForm({ ...form, ticket: ticket.id })}>
                    {ticket.popular && <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-purple-600 text-white px-3 py-1 rounded-full text-xs font-bold">Popular</div>}
                    <h4 className="font-bold text-gray-900 text-center mb-2">{ticket.name}</h4>
                    <p className="text-black text-2xl font-bold text-center mb-2">{ticket.price}</p>
                    <ul className="space-y-1">
                      {ticket.features.map((f,i)=><li key={i} className="flex items-center gap-2 text-gray-700 text-sm"><FiCheck className="text-green-600"/> {f}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="flex justify-end mt-6">
                <button onClick={next} className="bg-black text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 hover:bg-gray-300 hover:text-black transition">
                  Continue <FiArrowRight />
                </button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="2" variants={stepVariants} initial="hidden" animate="visible" exit="exit" className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Your Information</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="relative">
                  <FiUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Full Name" className="w-full pl-10 p-3 border rounded-xl focus:ring-2 focus:ring-blue-600"/>
                </div>
                <div className="relative">
                  <FiMail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Email" className="w-full pl-10 p-3 border rounded-xl focus:ring-2 focus:ring-blue-600"/>
                </div>
                <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" className="w-full p-3 border rounded-xl"/>
                <input type="text" name="company" value={form.company} onChange={handleChange} placeholder="Company" className="w-full p-3 border rounded-xl"/>
                <select name="attendees" value={form.attendees} onChange={handleChange} className="w-full p-3 border rounded-xl">
                  {[1,2,3,4,5].map(n=><option key={n} value={n}>{n} {n===1?'person':'people'}</option>)}
                </select>
                <select name="workshop" value={form.workshop} onChange={handleChange} className="w-full p-3 border rounded-xl">
                  <option value="">Select Workshop</option>
                  {workshops.map(w=><option key={w} value={w}>{w}</option>)}
                </select>
                <input type="text" name="dietary" value={form.dietary} onChange={handleChange} placeholder="Dietary requirements" className="w-full p-3 border rounded-xl md:col-span-2"/>
              </div>
              <div className="flex justify-between mt-6">
                <button onClick={prev} className="px-6 py-2 border rounded-xl hover:bg-gray-100 transition">Back</button>
                <button onClick={next} className="bg-black text-white px-6 py-2 rounded-xl hover:bg-gray-300 hover:text-black transition flex items-center gap-2">
                  Continue <FiArrowRight />
                </button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="3" variants={stepVariants} initial="hidden" animate="visible" exit="exit" className="space-y-6 text-center">
              <h3 className="text-2xl font-bold mb-4">Confirm Registration</h3>
              <div className="bg-white p-6 rounded-xl border border-gray-200 space-y-2">
                <p><strong>Ticket:</strong> {tickets.find(t=>t.id===form.ticket)?.name}</p>
                <p><strong>Attendees:</strong> {form.attendees}</p>
                <p><strong>Total:</strong> {tickets.find(t=>t.id===form.ticket)?.price}</p>
                <p><strong>Name:</strong> {form.name}</p>
                <p><strong>Email:</strong> {form.email}</p>
                {form.company && <p><strong>Company:</strong> {form.company}</p>}
                {form.workshop && <p><strong>Workshop:</strong> {form.workshop}</p>}
              </div>
              <div className="flex justify-between mt-6">
                <button onClick={prev} className="px-6 py-2 border rounded-xl hover:bg-gray-100 transition">Back</button>
                <button onClick={handleSubmit} disabled={submitting} className="bg-green-600 text-white px-6 py-2 rounded-xl hover:bg-green-700 transition">
                  {submitting ? "Processing..." : "Complete Registration"}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <p className="text-center mt-6 text-gray-600 text-sm">
        Need help? <a href="mailto:registration@techconf2025.com" className="text-blue-600">Email us</a>
      </p>

      <ToastContainer position="top-center" autoClose={5000} />
    </section>
  );
}

export default RegistrationForm;
