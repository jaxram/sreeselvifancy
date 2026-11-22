"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Sparkles, Clock, Flame, Gift, ArrowRight, Phone } from "lucide-react";
import MagneticButton from "./MagneticButton";
import { useStore } from "../context/StoreContext";

export default function SpecialOffersSection() {
  const { products, discounts, callToOrder, playSparkleSound, storeSettings } = useStore();
  const [timeLeft, setTimeLeft] = useState({ hours: 8, minutes: 45, seconds: 20 });
  const [scratched, setScratched] = useState(false);

  const activeCoupon = discounts.find((d) => d.active) || discounts[0] || {
    code: "SELVI15",
    discountPercent: 15,
  };

  // Live countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 12, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const flashProduct = products[0];

  if (!flashProduct) return null;

  return (
    <section id="offers" className="py-20 relative overflow-hidden bg-gradient-to-br from-purple-950 via-pink-900 to-rose-950 text-white">
      {/* Decorative ambient background spots */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-rose-500/30 border border-rose-400/50 text-rose-300 px-3.5 py-1 rounded-full text-xs font-bold mb-3">
            <Flame size={15} className="text-rose-400 animate-bounce" />
            <span>LIMITED TIME PROMOTIONS</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-pink-200 via-rose-100 to-amber-200">
            Exclusive Deals &amp; Rewards
          </h2>

          <p className="mt-3 text-sm sm:text-base text-pink-200/80 leading-relaxed">
            Grab our handpicked festival specials, bridal discounts, and reveal your
            secret Kovilpatti store coupon to quote when calling!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* ================= LEFT: Deal of the Day Card (7 cols) ================= */}
          <div className="lg:col-span-7 bg-white/10 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-pink-400/30 shadow-2xl relative overflow-hidden">
            <div className="flex flex-col sm:flex-row gap-6 items-center">
              
              {/* Product Image Stage */}
              <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-2xl bg-gradient-to-b from-pink-500/20 to-purple-500/20 border border-pink-400/30 p-3 shrink-0 flex items-center justify-center">
                <Image
                  src={flashProduct.image}
                  alt={flashProduct.name}
                  fill
                  className="object-contain p-2 hover:scale-110 transition-transform duration-500"
                />
                <span className="absolute top-2 left-2 bg-gradient-to-r from-amber-500 to-rose-500 text-slate-900 text-[10px] font-extrabold px-2 py-0.5 rounded-full shadow-md">
                  35% OFF
                </span>
              </div>

              {/* Deal Info */}
              <div className="flex-1 text-center sm:text-left space-y-3">
                <span className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center justify-center sm:justify-start gap-1">
                  <Clock size={13} />
                  <span>Ends In Today&apos;s Flash Window:</span>
                </span>

                {/* Countdown Timer Blocks */}
                <div className="flex items-center justify-center sm:justify-start gap-2">
                  <div className="bg-black/40 border border-pink-400/40 rounded-xl px-3 py-1.5 text-center min-w-[50px]">
                    <span className="text-lg font-extrabold text-pink-200 block">
                      {String(timeLeft.hours).padStart(2, "0")}
                    </span>
                    <span className="text-[9px] uppercase tracking-wider text-pink-300">Hours</span>
                  </div>
                  <span className="text-pink-300 font-bold">:</span>
                  <div className="bg-black/40 border border-pink-400/40 rounded-xl px-3 py-1.5 text-center min-w-[50px]">
                    <span className="text-lg font-extrabold text-pink-200 block">
                      {String(timeLeft.minutes).padStart(2, "0")}
                    </span>
                    <span className="text-[9px] uppercase tracking-wider text-pink-300">Mins</span>
                  </div>
                  <span className="text-pink-300 font-bold">:</span>
                  <div className="bg-black/40 border border-pink-400/40 rounded-xl px-3 py-1.5 text-center min-w-[50px]">
                    <span className="text-lg font-extrabold text-amber-300 block">
                      {String(timeLeft.seconds).padStart(2, "0")}
                    </span>
                    <span className="text-[9px] uppercase tracking-wider text-pink-300">Secs</span>
                  </div>
                </div>

                <h3 className="font-bold text-lg text-white line-clamp-1">
                  {flashProduct.name}
                </h3>

                <div className="flex items-baseline gap-2 justify-center sm:justify-start">
                  <span className="text-2xl font-extrabold text-amber-300">
                    ₹{flashProduct.price}
                  </span>
                  <span className="text-sm line-through text-pink-300/60">
                    ₹{flashProduct.originalPrice}
                  </span>
                </div>

                {/* Stock progress */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] text-pink-200 font-medium">
                    <span>Hurry, limited stock available at Kovilpatti store!</span>
                    <span className="text-amber-300 font-bold">85% Claimed</span>
                  </div>
                  <div className="w-full h-1.5 bg-black/40 rounded-full overflow-hidden">
                    <div className="w-[85%] h-full bg-gradient-to-r from-amber-400 to-rose-500 rounded-full" />
                  </div>
                </div>

                <MagneticButton
                  variant="gold"
                  onClick={() => callToOrder(flashProduct)}
                  className="w-full sm:w-auto px-6 py-2.5 text-xs font-bold mt-2"
                  title="Call mobile number now"
                >
                  <Phone size={14} />
                  <span>Call to Order ({storeSettings.primaryPhone})</span>
                  <ArrowRight size={14} />
                </MagneticButton>
              </div>

            </div>
          </div>

          {/* ================= RIGHT: Interactive Scratch / Surprise Card (5 cols) ================= */}
          <div className="lg:col-span-5 bg-white/10 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-pink-400/30 shadow-2xl flex flex-col items-center text-center justify-between min-h-[320px]">
            <div>
              <div className="inline-flex items-center gap-1.5 text-amber-300 text-xs font-bold mb-2">
                <Gift size={15} />
                <span>MYSTERY FESTIVE REWARD</span>
              </div>
              <h3 className="text-xl font-extrabold text-white mb-2">
                Scratch &amp; Reveal Your Discount
              </h3>
              <p className="text-xs text-pink-200/80 mb-6">
                Tap the magic scratch coupon below to unlock a special promo code valid for phone &amp; in-store orders!
              </p>
            </div>

            {/* Interactive Scratch Area */}
            <div
              onClick={() => {
                setScratched(true);
                playSparkleSound();
              }}
              className="relative w-full max-w-xs h-28 rounded-2xl overflow-hidden border-2 border-dashed border-pink-300/60 flex items-center justify-center cursor-pointer group shadow-lg transition-transform hover:scale-105 active:scale-95"
            >
              {/* Unscratched Cover */}
              {!scratched ? (
                <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-rose-600 to-purple-600 flex flex-col items-center justify-center p-4 text-center">
                  <Sparkles size={24} className="text-yellow-200 mb-1 animate-spin" style={{ animationDuration: "6s" }} />
                  <span className="font-extrabold text-sm tracking-wider uppercase text-white">
                    ✨ Tap Here to Scratch ✨
                  </span>
                  <span className="text-[10px] text-pink-100 mt-0.5">
                    Click to reveal surprise code
                  </span>
                </div>
              ) : (
                /* Revealed Coupon */
                <div className="absolute inset-0 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 text-slate-900 flex flex-col items-center justify-center p-3 animate-in zoom-in duration-300">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-800">
                    🎉 YOU UNLOCKED {activeCoupon.discountPercent}% OFF!
                  </span>
                  <span className="text-xl font-black tracking-wider text-slate-950 my-0.5">
                    {activeCoupon.code}
                  </span>
                  <span className="text-[10px] font-semibold text-slate-700">
                    Quote code when calling or visiting store
                  </span>
                </div>
              )}
            </div>

            <p className="text-[11px] text-pink-300/70 mt-4">
              {scratched
                ? `Quote code ${activeCoupon.code} to get ${activeCoupon.discountPercent}% OFF when calling!`
                : "Mention code when placing order via phone or WhatsApp."}
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
