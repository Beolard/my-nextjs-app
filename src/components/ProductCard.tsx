"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Product } from "@/Type";


const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

export default function ProductCard(p: Product) {
  

  
  return (
    <motion.div
      key={p._id}
      className="relative bg-white rounded-lg p-3 shadow-sm hover:shadow-md transition transform will-change-transform"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={cardVariants}
      whileHover={{ scale: 1.03 }}
    >
      <Link href={`/Products/${p._id}`} className="block">
        {p.isBestsellers && (
          <span className="absolute top-3 left-3 bg-yellow-200 text-yellow-900 text-xs font-semibold px-2 py-1 rounded-full z-20 shadow-sm flex items-center gap-1">
            <svg
              className="w-3 h-3"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden
            >
              <path d="M12 2l2.9 6.26L21 9.27l-5 4.87L17.8 21 12 17.77 6.2 21 7 14.14 2 9.27l6.1-1.01L12 2z" />
            </svg>
            Best
          </span>
        )}

        <div className="w-full h-40 sm:h-44 md:h-48 overflow-hidden rounded-md bg-gray-50">
          {p.image ? (
            <Image
              src={p.image}
              alt={p.name}
              width={600}
              height={600}
              className="w-full h-full object-cover transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              No Image
            </div>
          )}
        </div>

        <div className="p-3 text-center">
          <div className="mt-2 items-center justify-center gap-2">
            <h4>{p.name}</h4>
            <p>₦{Number(p.price).toLocaleString()}</p>
            <p className="line-through text-gray-500">
              ₦{(Number(p.price) * 1.2).toLocaleString()}
            </p>
          </div>
        </div>
      </Link>

    
    </motion.div>
  );
}
