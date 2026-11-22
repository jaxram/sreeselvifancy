"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Volume2, VolumeX, Sparkles, Copy, Check, MapPin, Phone, Shield } from "lucide-react";
import { useStore } from "../context/StoreContext";

export default function TopAnnouncementBar() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const { promoMessages, storeSettings, soundEnabled, setSoundEnabled, replayIntro, discounts, isAdminLoggedIn } = useStore();

  const activeCoupon = discounts.find((d) => d.active)?.code || "SELVI15";

  useEffect(() => {
    if (promoMessages.length === 0) return;
    const timer = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % promoMessages.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [promoMessages.length]);

  const handleNext = () => {
    if (promoMessages.length === 0) return;
    setCurrentIdx((prev) => (prev + 1) % promoMessages.length);
  };

  const handlePrev = () => {
    if (promoMessages.length === 0) return;
    setCurrentIdx((prev) => (prev - 1 + promoMessages.length) % promoMessages.length);
  };

  const copyCoupon = () => {
    navigator.clipboard.writeText(activeCoupon);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="relative bg-gradient-to-r from-purple-900 via-pink-700 to-rose-800 text-white text-xs sm:text-sm py-2 px-3 sm:px-6 shadow-sm border-b border-pink-400/30 z-40">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
        {/* Left: Physical Store location & phone */}
        <div className="hidden lg:flex items-center gap-4 text-pink-200">
          <span className="flex items-center gap-1.5 hover:text-white transition">
            <MapPin size={14} className="text-pink-300" />
            <span>Kovilpatti, Tamil Nadu</span>
          </span>
          <a
            href={`tel:${storeSettings.primaryPhone.replace(/[^0-9+]/g, "")}`}
            className="flex items-center gap-1 hover:text-white transition font-medium"
          >
            <Phone size={13} className="text-pink-300" />
            <span>{storeSettings.primaryPhone}</span>
          </a>
        </div>

        {/* Center: Dynamic Sliding Promo Banner */}
        <div className="flex-1 flex items-center justify-center gap-2 max-w-2xl mx-auto overflow-hidden">
          {promoMessages.length > 1 && (
            <button
              onClick={handlePrev}
              aria-label="Previous promo"
              className="p-1 text-pink-300 hover:text-white transition rounded-full hover:bg-white/10"
            >
              <ChevronLeft size={16} />
            </button>
          )}

          <div className="text-center font-medium truncate px-2 transition-all duration-500 ease-in-out">
            <span className="inline-flex items-center gap-1.5">
              <span>{promoMessages[currentIdx % promoMessages.length] || "Welcome to Sree Selvi Fancy Store!"}</span>
            </span>
          </div>

          {promoMessages.length > 1 && (
            <button
              onClick={handleNext}
              aria-label="Next promo"
              className="p-1 text-pink-300 hover:text-white transition rounded-full hover:bg-white/10"
            >
              <ChevronRight size={16} />
            </button>
          )}

          {/* Quick Copy Promo Code Button */}
          {activeCoupon && (
            <button
              onClick={copyCoupon}
              className="hidden sm:inline-flex items-center gap-1 bg-white/20 hover:bg-white/30 text-white text-xs px-2.5 py-1 rounded-full border border-white/30 transition-all font-semibold active:scale-95"
              title={`Click to copy code ${activeCoupon}`}
            >
              {copied ? (
                <>
                  <Check size={12} className="text-emerald-300" />
                  <span>COPIED!</span>
                </>
              ) : (
                <>
                  <Copy size={12} />
                  <span>CODE: {activeCoupon}</span>
                </>
              )}
            </button>
          )}
        </div>

        {/* Right: Audio Chime Toggle, Intro & Admin Link */}
        <div className="flex items-center gap-2 text-pink-200">
          <button
            onClick={() => setSoundEnabled((prev: boolean) => !prev)}
            title={soundEnabled ? "Mute interactive chimes" : "Enable sound chimes"}
            className="p-1.5 hover:text-white rounded-lg hover:bg-white/10 transition flex items-center gap-1 text-xs"
          >
            {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
            <span className="hidden md:inline">{soundEnabled ? "Sound" : "Muted"}</span>
          </button>

          <button
            onClick={replayIntro}
            title="Replay intro animation"
            className="p-1.5 hover:text-white rounded-lg hover:bg-white/10 transition hidden md:flex items-center gap-1 text-xs text-pink-200"
          >
            <Sparkles size={14} className="text-amber-300" />
            <span>Intro</span>
          </button>

          {/* Admin Dashboard Navigation Link */}
          <Link
            href="/admin"
            className={`p-1.5 px-2.5 rounded-full border text-xs font-bold transition flex items-center gap-1 ${
              isAdminLoggedIn
                ? "bg-amber-400 text-slate-900 border-amber-300 shadow-sm"
                : "bg-white/10 hover:bg-white/25 text-pink-200 border-white/30"
            }`}
            title="Manage Collections, Discounts, Categories, & Banners"
          >
            <Shield size={13} />
            <span>{isAdminLoggedIn ? "Admin Panel" : "Admin"}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
