"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        setToast({ message: data.message || "Message sent successfully!", type: "success" });
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("error");
        setToast({ message: data.message || "Something went wrong. Please try again.", type: "error" });
      }
    } catch (error: any) {
      console.error(error);
      setStatus("error");
      setToast({ message: "Something went wrong. Please try again.", type: "error" });
    }
  };

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  return (
    <section className="flex flex-col items-center px-4 py-12 md:px-6 relative space-y-16">
      {/* Toast notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`fixed top-4 right-4 z-50 px-6 py-3 rounded shadow-md text-white font-medium ${
              toast.type === "success" ? "bg-green-600" : "bg-red-600"
            }`}
          >
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex flex-col md:flex-row w-full max-w-6xl rounded-2xl overflow-hidden gap-10 pt-20"
      >
        {/* LEFT SIDE */}
        <div className="flex-1 px-2 md:px-8">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">We are Here to Help</h2>
          <p className="text-gray-700 mb-4 leading-relaxed">
            Whether you have questions about prescriptions, medication delivery,
            or need advice from our pharmacists, we are always happy to assist you.
          </p>
          <p className="text-gray-700 mb-6 leading-relaxed">
            Our mission is to make healthcare affordable and accessible.  
            Reach out to us anytime; your well-being is our top priority.
          </p>
          <ul className="text-gray-700 space-y-2 text-sm sm:text-base">
            <li>📍 45 Beolard Street, Lagos, Nigeria</li>
            <li>📞 +234 812 345 6789</li>
            <li>✉️ support@beolard.com</li>
          </ul>
        </div>

        {/* RIGHT SIDE - FORM */}
        <div className="flex-1 px-2 md:px-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6">Contact Our Pharmacy</h1>
          <p className="text-gray-600 mb-8 text-sm sm:text-base">
            Have a question about your order, prescription, or health product?
            Send us a message below and we’ll respond soon.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                required
                value={formData.name}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-yellow-200"
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                required
                value={formData.email}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-yellow-200"
              />
            </div>

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-yellow-200"
            />

            <textarea
              name="message"
              placeholder="Your Message"
              rows={5}
              required
              value={formData.message}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-yellow-200"
            />

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full bg-yellow-200 hover:bg-yellow-300 text-black font-semibold py-3 rounded-lg transition duration-300"
            >
              {status === "loading" ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </motion.div>

      {/* MAP SECTION */}
      <div className="w-full max-w-6xl h-[400px] rounded-xl overflow-hidden shadow-lg">
        <iframe
          title="Beolard Pharmacy Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.567112233445!2d3.379206314794574!3d6.524379523783219!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103bf3e9279b2f3f%3A0x1c7e4fae5b8f45a2!2sBeolard%20Street%2C%20Lagos%2C%20Nigeria!5e0!3m2!1sen!2sng!4v1700000000000!5m2!1sen!2sng"
          width="100%"
          height="100%"
          className="border-0"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}
