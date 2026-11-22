"use client";

import React from "react";
import { Star, CheckCircle2 } from "lucide-react";

const REVIEWS = [
  {
    name: "Kavitha Sundaram",
    role: "Bride from Kovilpatti",
    rating: 5,
    comment:
      "I purchased my entire wedding reception Kundan jewellery set and bridal hair pins from Sree Selvi Fancy. Everyone at the mandapam praised the royal shine! The prices are so reasonable compared to gold shops.",
    date: "2 weeks ago",
    badge: "Verified Buyer",
  },
  {
    name: "Meena Muthukumar",
    role: "Regular Customer",
    rating: 5,
    comment:
      "The 16-hour velvet matte lipsticks and clutches are top-tier quality. Smudge-proof throughout long temple events and functions. The shop owners are very kind and patient.",
    date: "1 month ago",
    badge: "Frequent Shopper",
  },
  {
    name: "Rajeswari P.",
    role: "Function Host",
    rating: 5,
    comment:
      "We ordered 120 custom return gift potli pouches for my daughter's ear-piercing ceremony. Delivered neatly packed with satin ribbons on time in Kovilpatti. Highly recommended!",
    date: "3 weeks ago",
    badge: "Event Order",
  },
  {
    name: "Anitha Vijay",
    role: "College Student",
    rating: 5,
    comment:
      "Best place in Kovilpatti for trendy Korean hair claws, silk scrunchies, and Arabian perfumes. Always has the latest viral collections in stock!",
    date: "Just now",
    badge: "Verified Buyer",
  },
];

export default function CustomerReviewsSection() {

  return (
    <section className="py-20 relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 bg-pink-100 border border-pink-300 text-pink-700 px-3.5 py-1 rounded-full text-xs font-bold mb-3 shadow-sm">
          <Star size={14} className="text-amber-500 fill-amber-500" />
          <span>CUSTOMER LOVE &amp; REVIEWS</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
          Cherished by Kovilpatti Shoppers
        </h2>

        <p className="mt-3 text-sm sm:text-base text-gray-600 leading-relaxed">
          Read genuine experiences from brides, families, and everyday style lovers
          who shop at Sree Selvi Fancy Store.
        </p>
      </div>

      {/* Testimonials Grid / Carousel */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {REVIEWS.map((rev, idx) => (
          <div
            key={idx}
            className="bg-white/90 backdrop-blur-md rounded-3xl p-6 border border-pink-200/80 shadow-md hover:shadow-xl hover:shadow-pink-500/15 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              {/* Star rating */}
              <div className="flex items-center gap-1 text-amber-400 mb-3">
                {Array.from({ length: rev.rating }).map((_, i) => (
                  <Star key={i} size={15} className="fill-amber-400 text-amber-400" />
                ))}
              </div>

              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed italic mb-4">
                &ldquo;{rev.comment}&rdquo;
              </p>
            </div>

            <div className="pt-4 border-t border-pink-100 flex items-center justify-between">
              <div>
                <h4 className="text-xs font-bold text-gray-900">{rev.name}</h4>
                <p className="text-[10px] text-gray-500">{rev.role}</p>
              </div>

              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                <CheckCircle2 size={11} />
                <span>{rev.badge}</span>
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
