"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHandshake,
  faHandHoldingHeart,
  faLightbulb,
  faWallet,
} from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";
import { motion } from "framer-motion";

const About = () => {
  const coreValues = [
    {
      icon: faHandshake,
      title: "INTEGRITY",
      desc: "We uphold the highest ethical standards in every interaction and transaction.",
    },
    {
      icon: faHandHoldingHeart,
      title: "CARE",
      desc: "We prioritize the health and well-being of our patients and community.",
    },
    {
      icon: faLightbulb,
      title: "INNOVATION",
      desc: "We continuously adopt modern solutions to improve healthcare access and services.",
    },
    {
      icon: faWallet,
      title: "AFFORDABILITY",
      desc: "We make essential healthcare products accessible without compromising quality.",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="w-full max-w-6xl mx-auto px-5 md:px-0 py-40 space-y-32"
    >
      {/* Intro Section */}
      <section className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-yellow-300 font-bold text-3xl md:text-3xl mb-5">
            WELCOME TO DOYKAY PHARMACY
          </h1>
          <p className="leading-relaxed text-gray-700">
            Doykay Pharmacy is a trusted community pharmacy committed to delivering high-quality health and wellness products at affordable prices.
          </p>
          <p className="leading-relaxed mt-4 text-gray-700">
            We are fully registered with the <strong>Corporate Affairs Commission (CAC)</strong> and licensed by the <strong>Pharmacists’ Council of Nigeria (PCN)</strong> to operate as a retail pharmacy, offering a wide range of pharmaceutical and healthcare services.
          </p>
          <p className="leading-relaxed mt-4 text-gray-700">
            Our mission is to make healthcare accessible, reliable, and affordable for everyone while maintaining the highest professional and ethical standards.
          </p>
          <p className="leading-relaxed mt-4 text-gray-700">
            At Doykay Pharmacy, we embrace modern pharmacy practices to redefine community healthcare. Our qualified, compassionate professionals are dedicated to improving your well-being.
          </p>
          <p className="leading-relaxed mt-4 text-gray-700">Our services include:</p>
          <ul className="list-disc list-inside space-y-2 mt-2 text-gray-700">
            <li>Professional dispensing of medications</li>
            <li>Personalized drug counseling & education</li>
            <li>Basic health checks & monitoring</li>
            <li>Free community medical outreaches</li>
            <li>Wellness essentials & skincare products</li>
          </ul>
        </div>

        <div className="relative w-full h-[450px] rounded-xl overflow-hidden shadow-lg">
          <Image
            src="/Images/Pharmacist.jpg"
            alt="Pharmacist consulting"
            fill
            className="object-cover"
            priority
          />
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="grid md:grid-cols-2 gap-10 items-center">
        <div className="relative w-full h-[450px] rounded-xl overflow-hidden shadow-lg">
          <Image
            src="/Images/Pharmacist-Mission.jpg"
            alt="Group of pharmacists"
            fill
            className="object-cover"
          />
        </div>

        <div className="space-y-12">
          {[
            {
              title: "OUR MISSION",
              desc: "To make healthcare accessible and reliable by providing trusted medications, wellness products, and expert advice both online and in-store."
            },
            {
              title: "OUR VISION",
              desc: "To become Nigeria’s most trusted digital pharmacy bridging healthcare and technology to build a healthier community."
            },
            {
              title: "WHY CHOOSE US?",
              desc: "We blend technology with healthcare to give you easy access to medications, supplements, and beauty products delivered directly to your doorstep."
            }
          ].map((section, idx) => (
            <div key={idx} className="text-center">
              <h2 className="text-yellow-300 font-extrabold text-2xl mb-2">{section.title}</h2>
              <p className="leading-relaxed text-gray-700">{section.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Core Values */}
      <section className="space-y-12">
        <h2 className="font-extrabold text-center text-3xl md:text-4xl text-gray-900">
          OUR CORE VALUES
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {coreValues.map((value, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center justify-center hover:shadow-2xl transition cursor-pointer"
            >
              <FontAwesomeIcon icon={value.icon} className="text-4xl mb-3 text-black" />
              <h3 className="font-bold text-lg mb-2 text-gray-900">{value.title}</h3>
              <p className="text-gray-600 text-sm">{value.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </motion.div>
  );
};

export default About;
