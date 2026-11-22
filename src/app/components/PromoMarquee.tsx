"use client";

import React from "react";

const MARQUEE_ITEMS = [
  { text: "✨ BRIDAL JEWELLERY SETS", highlight: "FLAT 20% OFF" },
  { text: "💄 WATERPROOF 16-HR COSMETICS", highlight: "BESTSELLER" },
  { text: "👜 DESIGNER EVENING CLUTCHES", highlight: "NEW ARRIVALS" },
  { text: "🌸 TRADITIONAL KOVILPATTI HAIR GAJRA", highlight: "POPULAR" },
  { text: "💎 HIGH-CLARITY CRYSTAL TIARAS", highlight: "ROYAL LOOK" },
  { text: "🎁 CUSTOM LUXURY GIFT BOXES", highlight: "FREE WRAPPING" },
  { text: "⚡ SAME-DAY LOCAL DELIVERY IN KOVILPATTI", highlight: "EXPRESS" },
  { text: "🎀 TEMPLE GOLD PLATED BANGLES", highlight: "TRADITIONAL" },
];

export default function PromoMarquee() {
  return (
    <div className="relative py-4 bg-gradient-to-r from-pink-600 via-rose-500 to-purple-700 text-white overflow-hidden shadow-lg border-y border-pink-300/40">
      {/* Decorative gradient overlay edges */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-pink-600 to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-purple-700 to-transparent z-10 pointer-events-none" />

      {/* Marquee Track (Repeated for seamless loop) */}
      <div className="animate-marquee-continuous flex items-center gap-8 text-xs sm:text-sm font-extrabold tracking-wider uppercase select-none">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
          <div key={idx} className="flex items-center gap-3 shrink-0">
            <span>{item.text}</span>
            <span className="bg-white/20 backdrop-blur-sm text-yellow-200 text-[10px] sm:text-xs px-2 py-0.5 rounded-full border border-white/30 font-bold">
              {item.highlight}
            </span>
            <span className="text-pink-200">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}
