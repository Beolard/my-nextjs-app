"use client";
import Link from "next/link";
import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faInstagram,
  faSquareFacebook,
  faTwitter,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";
import Image from "next/image";
import axios from "axios";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [notification, setNotification] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const handleSubscribe = async () => {
    if (!email) {
      setNotification({ message: "Please enter your email", type: "error" });
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/subscribe", { email });
      setNotification({ message: res.data.message || "Successfully subscribed!", type: "success" });
      setEmail("");
    } catch (err: any) {
      setNotification({ message: err.response?.data?.message || "Subscription failed", type: "error" });
    }

    // Remove notification after 3 seconds
    setTimeout(() => setNotification(null), 3000);
  };

  return (
    <>
      {/* Notification Popup */}
      {notification && (
        <div
          className={`fixed top-4 right-4 px-4 py-3 rounded shadow-md text-white z-50 transition-all ${
            notification.type === "success" ? "bg-green-500" : "bg-red-500"
          }`}
        >
          {notification.message}
        </div>
      )}

      <div className="bg-yellow-300 text-gray-800 mt-16">
        {/* Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 p-10">
          {/* ABOUT US */}
          <div>
            <h1 className="text-xl font-semibold mb-3">ABOUT US</h1>
            <p className="text-sm leading-relaxed">
              Doykay Pharmacy Limited is a trusted pharmacy in Nigeria dedicated
              to providing quality healthcare products and services. We help
              people achieve optimum health and vitality while delivering value to
              our customers and stakeholders.
            </p>
          </div>

          {/* PAGE LINKS */}
          <div>
            <h1 className="text-xl font-semibold mb-3">PAGE LINKS</h1>
            <ul className="space-y-2 text-sm">
              <li><Link href="#">Pharmacy Services</Link></li>
              <li><Link href="#">Career</Link></li>
              <li><Link href="#">Health Products</Link></li>
            </ul>
          </div>

          {/* ADDRESS */}
          <div>
            <h1 className="text-xl font-semibold mb-3">ADDRESS</h1>
            <p className="text-sm leading-relaxed">
              Plot 1, Ayorinde Close, Prospect School Junction, Wire & Cable Area,
              Apata, Ibadan.
            </p>
          </div>

          {/* NEWSLETTER */}
          <div className="flex flex-col gap-3">
            <h1 className="text-xl font-semibold">Subscribe To Our Newsletter</h1>
            <p className="text-sm">
              Join thousands of Nigerians getting access to discount alerts and
              new stock updates.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email..."
                className="outline-none rounded-lg p-3 w-full bg-white text-sm transition-all"
              />
              <button
                onClick={handleSubscribe}
                className="bg-black text-yellow-300 rounded-lg px-5 py-3 font-semibold hover:bg-gray-900 transition-all text-sm"
              >
                SUBSCRIBE
              </button>
            </div>
          </div>
        </div>

        {/* SEPARATOR */}
        <div className="border-t border-gray-400 mx-10" />

        {/* Social Media + Logos Section */}
        <div className="flex flex-col lg:flex-row items-center justify-between p-8 gap-6">
          <div>
            <h1 className="text-lg font-semibold text-center mb-3">
              SOCIAL MEDIA
            </h1>
            <ul className="flex space-x-5 text-2xl text-black">
              <li><Link href="https://instagram.com"><FontAwesomeIcon icon={faInstagram} /></Link></li>
              <li><Link href="https://facebook.com"><FontAwesomeIcon icon={faSquareFacebook} /></Link></li>
              <li><Link href="https://twitter.com"><FontAwesomeIcon icon={faTwitter} /></Link></li>
              <li><Link href="https://linkedin.com"><FontAwesomeIcon icon={faLinkedin} /></Link></li>
            </ul>
          </div>
          <div className="flex gap-8 items-center">
            <Image src="/Images/pcn.png" width={85} height={85} alt="PCN LOGO" />
            <Image src="/Images/Apcn.png" width={100} height={100} alt="APCN LOGO" />
          </div>
        </div>

        <div className="text-center text-sm py-4 text-gray-900 font-medium">
          All Rights Reserved. © 2025 Doykay Pharmacy.
        </div>
      </div>
    </>
  );
};

export default Footer;
