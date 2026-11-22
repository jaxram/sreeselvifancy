"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, Heart, Phone, Mail, MapPin, Send, Check } from "lucide-react";
import { useStore } from "../context/StoreContext";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const { playSparkleSound } = useStore();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    playSparkleSound();
    setTimeout(() => {
      setEmail("");
      setSubscribed(false);
    }, 3500);
  };

  return (
    <footer className="relative bg-gradient-to-b from-purple-950 via-slate-950 to-pink-950 text-white overflow-hidden border-t-2 border-pink-400/30">
      {/* Decorative ambient glow */}
      <div className="absolute top-0 left-1/3 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main Footer Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Col 1: Brand Info & Tribute (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="relative w-14 h-14 rounded-full border-2 border-pink-400 overflow-hidden bg-white p-0.5 shadow-md">
                <Image
                  src="/sfslogo.jpg"
                  alt="Sree Selvi Fancy Store"
                  fill
                  className="object-cover rounded-full"
                />
              </div>
              <div>
                <h3 className="font-extrabold text-lg tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-rose-200 to-amber-200">
                  Sree Selvi Fancy Store
                </h3>
                <p className="text-[11px] font-semibold text-pink-300 tracking-wider uppercase">
                  Where Elegance Meets
                </p>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-pink-200/80 leading-relaxed">
              Your one-stop boutique store for royal bridal jewellery, waterproof makeup,
              dazzling clutches, hair pins, and festival gifts in Kovilpatti.
              Inspired with love in remembrance of <b>Ms. Chellammal</b>.
            </p>

            <div className="flex items-center gap-3 text-pink-300 text-xs">
              <span className="flex items-center gap-1">
                <Sparkles size={13} className="text-amber-400" />
                <span>100% Quality</span>
              </span>
              <span>•</span>
              <a href="tel:+919380917376" className="hover:underline">Direct Phone Orders: +91 9380917376</a>
            </div>
          </div>

          {/* Col 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-extrabold text-sm uppercase tracking-wider text-pink-300">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-pink-100/80">
              <li>
                <Link href="/" className="hover:text-pink-300 transition flex items-center gap-1.5">
                  <span>🌸</span>
                  <span>Home</span>
                </Link>
              </li>
              <li>
                <Link href="#products" className="hover:text-pink-300 transition flex items-center gap-1.5">
                  <span>💎</span>
                  <span>Collections</span>
                </Link>
              </li>
              <li>
                <Link href="#offers" className="hover:text-pink-300 transition flex items-center gap-1.5">
                  <span>🔥</span>
                  <span>Special Offers</span>
                </Link>
              </li>
              <li>
                <Link href="#services" className="hover:text-pink-300 transition flex items-center gap-1.5">
                  <span>✨</span>
                  <span>Our Services</span>
                </Link>
              </li>
              <li>
                <Link href="#about" className="hover:text-pink-300 transition flex items-center gap-1.5">
                  <span>💕</span>
                  <span>About Us</span>
                </Link>
              </li>
              <li>
                <Link href="#contact" className="hover:text-pink-300 transition flex items-center gap-1.5">
                  <span>📍</span>
                  <span>Visit Store</span>
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-amber-300 text-amber-200 transition font-bold flex items-center gap-1.5 pt-1">
                  <span>🛡️</span>
                  <span>Admin Dashboard</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Categories (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-extrabold text-sm uppercase tracking-wider text-pink-300">
              Popular Collections
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-pink-100/80">
              <li>
                <Link href="#products" className="hover:text-pink-300 transition">
                  👑 Kundan &amp; Temple Bridal Sets
                </Link>
              </li>
              <li>
                <Link href="#products" className="hover:text-pink-300 transition">
                  💄 16-Hour Velvet Matte Lipsticks
                </Link>
              </li>
              <li>
                <Link href="#products" className="hover:text-pink-300 transition">
                  👜 Butterfly Shimmer Evening Clutches
                </Link>
              </li>
              <li>
                <Link href="#products" className="hover:text-pink-300 transition">
                  🌸 Bridal Hair Gajra &amp; Tiara Pins
                </Link>
              </li>
              <li>
                <Link href="#products" className="hover:text-pink-300 transition">
                  ✨ Long-Lasting Arabian Perfumes
                </Link>
              </li>
              <li>
                <Link href="#products" className="hover:text-pink-300 transition">
                  🎁 Festive Celebration Gift Hampers
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Store Contact & Updates (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-extrabold text-sm uppercase tracking-wider text-pink-300">
              Store &amp; Contact
            </h4>
            
            <div className="space-y-2 text-xs sm:text-sm text-pink-100/85">
              <p className="flex items-start gap-2">
                <MapPin size={16} className="text-pink-400 shrink-0 mt-0.5" />
                <span>Rammayya Complex, Krishnan Kovil St, Kovilpatti, Tamil Nadu</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone size={15} className="text-pink-400 shrink-0" />
                <a href="tel:+919380917376" className="hover:text-pink-300 transition">
                  +91 9380917376 / +91 7397581665
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail size={15} className="text-pink-400 shrink-0" />
                <a href="mailto:sreeselvifancy@gmail.com" className="hover:text-pink-300 transition">
                  sreeselvifancy@gmail.com
                </a>
              </p>
            </div>

            {/* Newsletter input */}
            <div className="pt-2">
              <p className="text-xs font-semibold text-pink-200 mb-2">
                Get notified of festival discounts:
              </p>
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email / phone..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white/10 border border-pink-400/40 rounded-xl text-white placeholder-pink-300/50 focus:outline-none focus:ring-1 focus:ring-pink-400"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="px-3.5 py-2 bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white rounded-xl text-xs font-bold transition flex items-center justify-center shrink-0"
                >
                  {subscribed ? <Check size={14} /> : <Send size={14} />}
                </button>
              </form>
              {subscribed && (
                <span className="text-[11px] text-emerald-400 font-semibold block mt-1">
                  🎉 Thank you for subscribing!
                </span>
              )}
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Credits */}
        <div className="mt-12 pt-6 border-t border-pink-400/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-pink-300/70">
          <p>
            © {new Date().getFullYear()} Sree Selvi Fancy Store, Kovilpatti. All rights reserved.
          </p>

          <p className="flex items-center gap-1.5">
            <span>Made with</span>
            <Heart size={13} className="text-rose-500 fill-rose-500 animate-pulse" />
            <span>&amp; elegance in Kovilpatti</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
