"use client";

import React from "react";
import Image from "next/image";
import { Sparkles, Heart, Award } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-20 relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 bg-pink-100 border border-pink-300 text-pink-700 px-3.5 py-1 rounded-full text-xs font-bold mb-3 shadow-sm">
          <Heart size={14} className="text-pink-500 fill-pink-500" />
          <span>OUR HEARTFELT STORY</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
          About Sree Selvi Fancy Store
        </h2>

        <p className="mt-3 text-sm sm:text-base text-gray-600 leading-relaxed">
          Where beauty meets tradition, and every customer is welcomed like family.
        </p>
      </div>

      {/* Main Grid: Story & Logo Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
        
        {/* Left: Brand Emblem & Visual (5 cols) */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-3xl bg-gradient-to-tr from-pink-200 via-rose-100 to-pink-300 p-2 shadow-2xl border-4 border-white">
            <div className="relative w-full h-full rounded-2xl overflow-hidden bg-white flex items-center justify-center p-4">
              <Image
                src="/sfslogo.jpg"
                alt="Sree Selvi Fancy Store Emblem"
                fill
                className="object-cover rounded-2xl hover:scale-105 transition-transform duration-700"
              />
            </div>

            {/* Floating Tag */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-md border border-pink-300 text-pink-700 text-xs font-extrabold px-4 py-2 rounded-full shadow-lg flex items-center gap-2 whitespace-nowrap">
              <span>🌸</span>
              <span>Where Elegance Meets In Kovilpatti</span>
            </div>
          </div>
        </div>

        {/* Right: Narrative & Tribute to Ms. Chellammal (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="p-6 sm:p-8 rounded-3xl bg-white/90 backdrop-blur-md border border-pink-200 shadow-lg space-y-4">
            <h3 className="text-xl sm:text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-700">
              Rooted in Love, Dedicated to Spreading Smiles
            </h3>

            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
              At <strong className="text-pink-600">Sree Selvi Fancy Store</strong>, we believe every woman, child, and family
              deserves to shine on their special days without breaking the bank. Located in the heart of{" "}
              <strong>Kovilpatti, Tamil Nadu</strong>, our boutique store has been a trusted haven for premium
              bridal jewellery, velvet cosmetics, hair adornments, evening bags, and heartfelt festival gifts.
            </p>

            {/* Special Tribute Box */}
            <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-pink-50 to-purple-50 border-l-4 border-pink-500">
              <p className="text-xs sm:text-sm text-gray-800 italic leading-relaxed">
                &ldquo;Started with the eternal remembrance and blessed inspiration of{" "}
                <strong className="text-pink-700">Ms. Chellammal</strong>, whose warmth, generosity, and grace continue
                to guide our store in serving every family with utmost integrity, joy, and dedication.&rdquo;
              </p>
            </div>

            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Whether you are preparing for a once-in-a-lifetime wedding, a festive celebration, or simply picking
              an everyday touch of glamour, our team is committed to curating pieces that make you feel truly celebrated.
            </p>
          </div>
        </div>

      </div>

      {/* Motto & Scope Dual Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        
        {/* Our Motto Card */}
        <div className="p-7 sm:p-8 rounded-3xl bg-gradient-to-br from-purple-900 to-pink-900 text-white shadow-xl relative overflow-hidden group hover:scale-[1.01] transition-transform duration-300">
          <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/20 rounded-full blur-2xl" />
          
          <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center mb-4 text-amber-300">
            <Sparkles size={24} />
          </div>

          <h3 className="text-xl sm:text-2xl font-bold mb-3 flex items-center gap-2">
            <span>✨ Our Motto</span>
          </h3>

          <p className="text-sm text-pink-100 leading-relaxed">
            &ldquo;To spread happiness and timeless style with every accessory we offer — making everyday moments
            a little more magical, elegant, and accessible for everyone at fair and affordable prices.&rdquo;
          </p>
        </div>

        {/* Our Scope & Vision Card */}
        <div className="p-7 sm:p-8 rounded-3xl bg-gradient-to-br from-rose-900 to-purple-950 text-white shadow-xl relative overflow-hidden group hover:scale-[1.01] transition-transform duration-300">
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/20 rounded-full blur-2xl" />
          
          <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center mb-4 text-rose-300">
            <Award size={24} />
          </div>

          <h3 className="text-xl sm:text-2xl font-bold mb-3 flex items-center gap-2">
            <span>🌟 Our Scope &amp; Vision</span>
          </h3>

          <p className="text-sm text-pink-100 leading-relaxed">
            We specialize in providing high-quality fancy products including bridal ornaments,
            decorative festival hampers, waterproof cosmetics, and trendy fashion accessories.
            Our vision is to serve families across <strong>Kovilpatti and beyond</strong> with memorable,
            handcrafted treasures.
          </p>
        </div>

      </div>

      {/* Trust Badges */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 text-center">
        <div className="bg-white/80 backdrop-blur-md p-5 rounded-2xl border border-pink-200 shadow-sm">
          <span className="text-2xl mb-1 block">💎</span>
          <h4 className="font-bold text-gray-900 text-xs sm:text-sm">Premium Quality</h4>
          <p className="text-[11px] text-gray-500 mt-0.5">Hand-tested accessories</p>
        </div>

        <div className="bg-white/80 backdrop-blur-md p-5 rounded-2xl border border-pink-200 shadow-sm">
          <span className="text-2xl mb-1 block">🏷️</span>
          <h4 className="font-bold text-gray-900 text-xs sm:text-sm">Affordable Pricing</h4>
          <p className="text-[11px] text-gray-500 mt-0.5">Transparent & fair rates</p>
        </div>

        <div className="bg-white/80 backdrop-blur-md p-5 rounded-2xl border border-pink-200 shadow-sm">
          <span className="text-2xl mb-1 block">📦</span>
          <h4 className="font-bold text-gray-900 text-xs sm:text-sm">Gift Packaging</h4>
          <p className="text-[11px] text-gray-500 mt-0.5">Complementary ribbons</p>
        </div>

        <div className="bg-white/80 backdrop-blur-md p-5 rounded-2xl border border-pink-200 shadow-sm">
          <span className="text-2xl mb-1 block">🤝</span>
          <h4 className="font-bold text-gray-900 text-xs sm:text-sm">Friendly Service</h4>
          <p className="text-[11px] text-gray-500 mt-0.5">Warm Kovilpatti hospitality</p>
        </div>
      </div>
    </section>
  );
}
