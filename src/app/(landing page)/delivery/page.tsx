"use client";

import { motion } from "framer-motion";
import { FaTruck, FaClock, FaMoneyBillWave, FaPhone, FaMotorcycle } from "react-icons/fa";
import Image from "next/image";
import { useRouter } from "next/navigation";

const DeliveryPage = () => {
  const router = useRouter();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 py-16 mt-16"
    >
      
      <button
        onClick={() => router.back()}
        className="mb-6 font-semibold  flex items-center gap-2"
      >
        ← Go Back
      </button>

      <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-12">
        Delivery & Shipping Information
      </h1>

      {/* Main Card */}
      <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-10 space-y-12">

        {/* DHL Info */}
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10">
          <div className="relative w-32 h-16 md:w-40 md:h-20 flex-shrink-0">
            <Image
              src="/Images/DHL.png"
              alt="DHL Logo"
              fill
              className="object-contain"
            />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl md:text-3xl font-semibold mb-3 text-yellow-500">
              DHL Express
            </h2>
            <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
              Nationwide shipping via DHL Express. Delivery usually takes 2-5 business days depending on your location. 
              Tracking number provided via email.
            </p>
          </div>
        </div>

        {/* Local Delivery Info */}
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10 mt-8">
          <FaMotorcycle className="text-4xl" />
          <div className="flex-1">
            <h2 className="text-2xl md:text-3xl font-semibold mb-3">
              Local Delivery
            </h2>
            <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
              Same-day or next-day delivery within Lagos and nearby cities. Delivery fees vary by distance.
              Track your local delivery via SMS or WhatsApp notifications.
            </p>
          </div>
        </div>

        {/* Delivery Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 mt-6">
          <div className="flex items-start gap-4 p-4 border-l-4 border-yellow-500 bg-yellow-50 rounded-lg shadow-sm">
            <FaClock className="text-yellow-500 text-2xl mt-1" />
            <div>
              <h3 className="font-semibold text-lg">Delivery Time</h3>
              <p className="text-gray-700 text-sm sm:text-base">
                DHL: 2-5 business days | Local: Same or next day within city
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-4 border-l-4 border-yellow-500 bg-yellow-50 rounded-lg shadow-sm">
            <FaMoneyBillWave className="text-yellow-500 text-2xl mt-1" />
            <div>
              <h3 className="font-semibold text-lg">Shipping Fee</h3>
              <p className="text-gray-700 text-sm sm:text-base">
                DHL: Varies by weight & location, free over ₦50,000 | Local: Based on distance
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-4 border-l-4 border-yellow-500 bg-yellow-50 rounded-lg shadow-sm">
            <FaTruck className="text-yellow-500 text-2xl mt-1" />
            <div>
              <h3 className="font-semibold text-lg">Tracking</h3>
              <p className="text-gray-700 text-sm sm:text-base">
                DHL tracking sent via email | Local delivery tracked via SMS/WhatsApp
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-4 border-l-4 border-yellow-500 bg-yellow-50 rounded-lg shadow-sm">
            <FaPhone className="text-yellow-500 text-2xl mt-1" />
            <div>
              <h3 className="font-semibold text-lg">Contact</h3>
              <p className="text-gray-700 text-sm sm:text-base">
                Questions? Call our support at <span className="font-medium">+234 703 8905 749</span>
              </p>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-10 w-full h-64 sm:h-80 md:h-96 rounded-xl overflow-hidden shadow-inner">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3967.043141511308!2d3.3792055759178497!3d6.605199024107678!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b903d8888888%3A0xabcdef1234567890!2sDHL%20Express!5e0!3m2!1sen!2sng!4v1698855555555!5m2!1sen!2sng"
            width="100%"
            height="100%"
            className="border-0"
            allowFullScreen
            loading="lazy"
            title="Delivery Location"
          ></iframe>
        </div>
      </div>
    </motion.div>
  );
};

export default DeliveryPage;





