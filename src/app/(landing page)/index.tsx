"use client";

import HeroCarousel from "@/components/HeroCarousel";

import ProductCard from "@/components/ProductCard";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Product } from "@/Type";
import PharmacyReviewSlider from "@/components/PharmacyReveiw";

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [newArrivals, setNewArrivals] = useState<Product[]>([]);
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(true);


    // Show button after scrolling down 300px
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) setShow(true);
      else setShow(false);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

 

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const [featuredRes, newArrivalsRes] = await Promise.all([
          fetch("http://localhost:5000/api/products/featured"),
          fetch("http://localhost:5000/api/products/newarrivals"),
        ]);

        if (!featuredRes.ok || !newArrivalsRes.ok) throw new Error("Failed to fetch products");

        const featuredData = await featuredRes.json();
        const newArrivalsData = await newArrivalsRes.json();

        setFeaturedProducts(Array.isArray(featuredData) ? featuredData : featuredData.products || []);
        setNewArrivals(newArrivalsData.products || []);
      } catch (err) {
        console.error("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading)
    return <p className="p-6 text-gray-600 text-center">Loading products...</p>;

 

  return (
    <div className="relative bg-gray-50">
      {/* Hero Carousel */}
      <HeroCarousel />

      <div className="px-6 sm:px-10 py-16">
        {/* Latest Products */}
        <motion.section
          className="mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">Latest Arrivals</h2>
            <a
              href="/New-arrivals"
              className="text-sm sm:text-base font-medium hover:underline flex items-center gap-1"
            >
              View more →
            </a>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {newArrivals.slice(0, 5).map((p) => (
              <ProductCard key={p._id} {...p} />
            ))}
          </div>
        </motion.section>

        {/* Featured Products */}
        <motion.section
          className="mb-5"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
        >
          <div className="flex justify-between items-center ">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">Featured Products</h2>
            <a
              href="/Featured"
              className="text-sm sm:text-base font-medium  hover:underline flex items-center gap-1"
            >
              View more →
            </a>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {featuredProducts.slice(0, 10).map((p) => (
              <ProductCard key={p._id} {...p} />
            ))}
          </div>
        </motion.section>
      </div>

      {/* Promo Banner */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-6xl mx-auto mb-16"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        viewport={{ once: false, amount: 0.2 }}
      >
        {/* Pharmacy Section */}
        <a
          href="/Pharmacy"
          className="relative h-[260px] sm:h-[300px] md:h-[360px] rounded-xl overflow-hidden shadow-xl group cursor-pointer"
        >
          <Image
            src="/Images/Mission.jpg"
            alt="Pharmacy"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 to-transparent" />

          <div className="absolute bottom-6 left-6 space-y-2 text-white">
            <h3 className="text-xl md:text-2xl font-extrabold">Pharmacy</h3>
            <p className="text-sm text-gray-200">Medicines & Wellness</p>

            {/* CTA */}
            <span className="inline-block bg-yellow-300 text-black text-xs md:text-sm font-semibold px-4 py-2 rounded-full shadow-md group-hover:bg-yellow-300 group-hover:scale-105 transition-all duration-300">
              Shop Pharmacy →
            </span>
          </div>
        </a>

        {/* Supermarket Section */}
        <a
          href="/Supermarket"
          className="relative h-[260px] sm:h-[300px] md:h-[360px] rounded-xl overflow-hidden shadow-xl group cursor-pointer"
        >
          <Image
            src="/Images/Shop.jpg"
            alt="Supermarket"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 to-transparent" />

          <div className="absolute bottom-6 left-6 space-y-2 text-white">
            <h3 className="text-xl md:text-2xl font-extrabold">Supermarket</h3>
            <p className="text-sm text-gray-200">Groceries & Daily Needs</p>

            {/* CTA */}
            <span className="inline-block bg-yellow-300 text-black text-xs md:text-sm font-semibold px-4 py-2 rounded-full shadow-md group-hover:bg-yellow-300 group-hover:scale-105 transition-all duration-300">
              Shop Supermarket →
            </span>
          </div>
        </a>
      </motion.div>
 
      {show && (
        <div className="fixed bottom-52 right-4 z-50 flex items-center space-x-3 
                        bg-green-500 hover:bg-green-600 text-white rounded-full 
                        shadow-lg px-4 py-3 cursor-pointer transition-all duration-300">
          <Link
            href="https://wa.me/2347038905749?text=Hi,%20I%20would%20like%20to%20talk%20to%20a%20pharmacist"
            target="_blank"
            className="flex items-center space-x-3"
          >
            <FontAwesomeIcon icon={faWhatsapp} className="text-2xl" />
            <span className="hidden sm:inline text-sm font-medium">
              Chat with a pharmacist
            </span>
          </Link>
        </div>
      )}
  {/* Delivery Service Section */}
<div className="w-full bg-blue-50 py-10 mt-16">
  <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 px-6">
    {/* Text Section */}
    <div className="flex-1 space-y-3">
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
        Fast & Reliable Delivery
      </h2>
      <p className="text-gray-600 text-sm sm:text-base">
        Get your medicines and essentials delivered to your doorstep quickly and safely.
        Our delivery service covers major cities across Nigeria with tracking updates
        and dedicated support.
      </p>
      <Link
        href="/delivery"
        className="inline-block mt-2 bg-yellow-300 font-medium px-5 py-2 rounded-lg shadow hover:bg-yellow-300 transition-colors"
      >
        Learn More
      </Link>
    </div>

  
    <div className="flex-1">
      <Image
        src="/Images/Delivery.jpg" 
        alt="Delivery Service"
        width={400}
        height={250}
        className="rounded-xl shadow-lg object-cover"
      />
    </div>
  </div>
</div>

<PharmacyReviewSlider
  reviews={[
    { _id: "1", name: "John", comment: "Great service!", rating: 5 },
    { _id: "2", name: "Jane", comment: "Fast delivery", rating: 4 },
    { _id: "2", name: "Jane", comment: "Fast delivery", rating: 4 },
    { _id: "2", name: "Jane", comment: "Fast delivery", rating: 4 },
    { _id: "2", name: "Jane", comment: "Fast delivery", rating: 4 },
    { _id: "2", name: "Jane", comment: "Fast delivery", rating: 4 },
    { _id: "2", name: "Jane", comment: "Fast delivery", rating: 4 },
  ]}
/>

    </div>
  );
}
