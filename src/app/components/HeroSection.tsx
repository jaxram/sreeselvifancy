"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, Phone, ArrowRight, Star } from "lucide-react";
import MagneticButton from "./MagneticButton";
import { useStore } from "../context/StoreContext";

const HERO_SLIDES = [
  {
    image: "/sfsimg1.png",
    tag: "Bridal Jewellery",
    title: "Royal Kundan Chokers",
    price: "From ₹899",
  },
  {
    image: "/mkp1.png",
    tag: "Cosmetics & Glamour",
    title: "16-Hr Velvet Lipsticks",
    price: "Flat 35% OFF",
  },
  {
    image: "/sfsimg3.png",
    tag: "Party Handbags",
    title: "Crystal Shimmer Clutches",
    price: "From ₹999",
  },
  {
    image: "/sfsimg15.png",
    tag: "Bridal Accessories",
    title: "Imperial Princess Tiaras",
    price: "From ₹599",
  },
  {
    image: "/sfsimg7.png",
    tag: "Fragrances",
    title: "Arabian Amber Oud",
    price: "Long-Lasting 24h",
  },
];

const HERO_PHRASES = [
  "Where Elegance Meets Style",
  "Kovilpatti's Premium Fancy Hub",
  "Bridal Jewellery & Glamour Sets",
  "Trendy Handbags & Accessories",
];

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const { playSparkleSound, callToOrder } = useStore();

  // Typewriter effect
  useEffect(() => {
    const currentPhrase = HERO_PHRASES[phraseIdx];
    const typingSpeed = isDeleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting && typedText === currentPhrase) {
        setTimeout(() => setIsDeleting(true), 1800);
      } else if (isDeleting && typedText === "") {
        setIsDeleting(false);
        setPhraseIdx((prev) => (prev + 1) % HERO_PHRASES.length);
      } else {
        setTypedText(
          isDeleting
            ? currentPhrase.substring(0, typedText.length - 1)
            : currentPhrase.substring(0, typedText.length + 1)
        );
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, phraseIdx]);

  // Slideshow timer
  useEffect(() => {
    const slideTimer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => clearInterval(slideTimer);
  }, []);

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center animated-pink-hero pt-8 pb-16 overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-pink-300/40 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute bottom-10 -right-20 w-96 h-96 bg-cyan-200/40 rounded-full blur-3xl pointer-events-none" />

      {/* Floating Sparkles & Badges */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <span className="absolute top-[15%] left-[8%] text-3xl animate-bounce delay-300">🌸</span>
        <span className="absolute top-[35%] right-[10%] text-2xl animate-spin text-amber-400" style={{ animationDuration: "12s" }}>✨</span>
        <span className="absolute bottom-[20%] left-[12%] text-2xl animate-pulse text-pink-400">🦋</span>
        <span className="absolute bottom-[25%] right-[15%] text-2xl animate-bounce delay-700">👑</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-20 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* ================= LEFT CONTENT COLUMN (7 cols) ================= */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            
            {/* Store Badge */}
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-md border border-pink-300/80 px-4 py-1.5 rounded-full shadow-sm text-pink-700 text-xs sm:text-sm font-bold">
              <span className="flex h-2 w-2 rounded-full bg-pink-500 animate-ping" />
              <span>SREE SELVI FANCY STORE • KOVILPATTI</span>
              <span className="text-amber-500">✨</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight leading-[1.15]">
              Sparkle With Grace,{" "}
              <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-purple-700 to-rose-600">
                {typedText}
              </span>
              <span className="text-pink-500 animate-pulse font-normal">|</span>
            </h1>

            {/* Sub-description */}
            <p className="text-base sm:text-lg text-gray-700 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Step into Kovilpatti&apos;s most loved haven for dazzling bridal jewellery,
              velvet cosmetics, designer clutches, radiant hair accessories, and heartwarming
              gift hampers. Curated with passion and remembrance of <b>Ms. Chellammal</b>.
            </p>

            {/* Magnetic CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link href="#products">
                <MagneticButton
                  variant="primary"
                  className="px-8 py-4 text-sm font-bold tracking-wide"
                  onClick={playSparkleSound}
                >
                  <Sparkles size={18} />
                  <span>Explore Collections</span>
                  <ArrowRight size={16} />
                </MagneticButton>
              </Link>

              <button onClick={() => callToOrder()}>
                <MagneticButton
                  variant="outline"
                  className="px-7 py-4 text-sm font-bold"
                >
                  <Phone size={16} className="text-emerald-600 animate-pulse" />
                  <span>Call to Order: +91 9380917376</span>
                </MagneticButton>
              </button>
            </div>

            {/* Trust highlights & Proof */}
            <div className="pt-6 border-t border-pink-200/80 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0">
              <div className="flex flex-col items-center lg:items-start">
                <div className="flex items-center gap-1 text-pink-600 font-extrabold text-lg sm:text-xl">
                  <span>10,000+</span>
                </div>
                <span className="text-xs text-gray-600 font-medium">Happy Shoppers</span>
              </div>

              <div className="flex flex-col items-center lg:items-start">
                <div className="flex items-center gap-1 text-amber-500 font-extrabold text-lg sm:text-xl">
                  <Star size={18} className="fill-amber-400" />
                  <span>4.9 / 5</span>
                </div>
                <span className="text-xs text-gray-600 font-medium">Customer Rating</span>
              </div>

              <div className="flex flex-col items-center lg:items-start">
                <div className="flex items-center gap-1 text-purple-700 font-extrabold text-lg sm:text-xl">
                  <span>100%</span>
                </div>
                <span className="text-xs text-gray-600 font-medium">Quality Guaranteed</span>
              </div>
            </div>

          </div>

          {/* ================= RIGHT 3D SHOWCASE COLUMN (5 cols) ================= */}
          <div className="lg:col-span-5 flex justify-center relative">
            
            {/* Outer Halo Rings */}
            <div className="relative w-80 h-80 sm:w-96 sm:h-96 md:w-[420px] md:h-[420px] flex items-center justify-center">
              
              {/* Rotating Gradient Border Ring */}
              <div
                className="absolute inset-0 rounded-full bg-gradient-to-tr from-pink-400 via-cyan-300 to-amber-300 p-1 shadow-2xl shadow-pink-500/30 animate-spin"
                style={{ animationDuration: "25s" }}
              />

              {/* Main Circular Showcase Card */}
              <div className="relative w-[96%] h-[96%] rounded-full bg-white/95 backdrop-blur-md p-6 flex flex-col items-center justify-center overflow-hidden border-4 border-white shadow-xl">
                
                {/* Brand Logo in Top Center */}
                <div className="relative w-16 h-16 rounded-full border-2 border-pink-300 overflow-hidden shadow-md mb-2 bg-white">
                  <Image
                    src="/sfslogo.jpg"
                    alt="Logo"
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Slideshow Image with Zoom */}
                <div className="relative w-44 h-44 sm:w-52 sm:h-52 my-1">
                  {HERO_SLIDES.map((slide, i) => (
                    <div
                      key={i}
                      className={`absolute inset-0 transition-all duration-700 ease-in-out transform flex items-center justify-center ${
                        i === currentSlide
                          ? "opacity-100 scale-100"
                          : "opacity-0 scale-90 pointer-events-none"
                      }`}
                    >
                      <Image
                        src={slide.image}
                        alt={slide.title}
                        fill
                        className="object-contain drop-shadow-lg"
                      />
                    </div>
                  ))}
                </div>

                {/* Slide Info Pill */}
                <div className="text-center z-10 bg-pink-50/90 border border-pink-200 px-4 py-1.5 rounded-full mt-1">
                  <p className="text-xs font-bold text-gray-900 truncate">
                    {HERO_SLIDES[currentSlide].title}
                  </p>
                  <p className="text-[11px] font-extrabold text-pink-600">
                    {HERO_SLIDES[currentSlide].price}
                  </p>
                </div>

                {/* Slide indicator dots */}
                <div className="flex gap-1.5 mt-2">
                  {HERO_SLIDES.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentSlide(i)}
                      aria-label={`Go to slide ${i + 1}`}
                      className={`h-1.5 rounded-full transition-all ${
                        i === currentSlide ? "w-5 bg-pink-600" : "w-1.5 bg-pink-300"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Floating Orbiting Satellite Badges */}
              <div className="absolute -top-3 -right-2 bg-white/90 backdrop-blur-md border border-pink-300 text-pink-700 text-xs font-bold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5 animate-bounce">
                <span>💄</span>
                <span>Bridal Combos</span>
              </div>

              <div className="absolute -bottom-2 -left-3 bg-white/90 backdrop-blur-md border border-pink-300 text-purple-700 text-xs font-bold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5 animate-pulse">
                <span>👑</span>
                <span>Temple Bangles</span>
              </div>

              <div className="absolute top-1/2 -left-6 transform -translate-y-1/2 bg-white/90 backdrop-blur-md border border-pink-300 text-pink-600 text-xs font-bold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5 hidden sm:flex">
                <span>🎀</span>
                <span>Handbags</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
