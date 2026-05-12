"use client";

import { motion } from "framer-motion";

interface Review {
  _id: string;
  name: string;
  comment: string;
  rating: number;
}

interface PharmacyReviewSliderProps {
  reviews: Review[];
}

export default function PharmacyReviewSlider({ reviews }: PharmacyReviewSliderProps) {
  if (!reviews || reviews.length === 0) return null;

  // Duplicate reviews so scrolling appears continuous
  const loopedReviews = [...reviews, ...reviews];

  return (
    <div className="w-full overflow-hidden relative py-6">
      <motion.div
        className="flex gap-6"
        style={{ display: "flex" }}
        animate={{ x: ["0%", "-50%"] }} // move by half (because we duplicated)
        transition={{ repeat: Infinity, duration: 20, ease: "linear" }} // adjust duration as needed
      >
        {loopedReviews.map((r, i) => (
          <div
            key={`${r._id}-${i}`}
            className="min-w-[300px] p-4 bg-white shadow rounded flex-shrink-0"
          >
            <h4 className="font-bold">{r.name}</h4>
            <p className="text-gray-700">{r.comment}</p>
            <p className="text-yellow-500 font-semibold">⭐ {r.rating}</p>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
