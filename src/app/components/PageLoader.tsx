"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Sparkles } from "lucide-react";
import { useStore } from "../context/StoreContext";

export default function PageLoader() {
  const { showIntroLoader } = useStore();
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!showIntroLoader) {
      setVisible(false);
      return;
    }

    setVisible(true);
    setFading(false);
    setProgress(0);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setFading(true);
            setTimeout(() => setVisible(false), 600);
          }, 300);
          return 100;
        }
        return prev + 12;
      });
    }, 120);

    return () => clearInterval(interval);
  }, [showIntroLoader]);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-pink-100 via-rose-50 to-pink-200 transition-opacity duration-700 ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Decorative background ambient glows */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-pink-400/25 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-300/25 rounded-full blur-3xl animate-pulse delay-500" />

      {/* Floating sparkles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <span className="absolute top-[20%] left-[25%] text-2xl animate-bounce text-pink-400">🌸</span>
        <span className="absolute top-[35%] right-[22%] text-xl animate-spin text-amber-400" style={{ animationDuration: "8s" }}>✨</span>
        <span className="absolute bottom-[30%] left-[30%] text-2xl animate-pulse text-pink-500">💖</span>
        <span className="absolute bottom-[25%] right-[32%] text-xl animate-bounce text-cyan-400">💎</span>
      </div>

      {/* Center Logo & Brand Container */}
      <div className="relative flex flex-col items-center text-center px-6 z-10 max-w-md">
        {/* Glowing Aura Ring */}
        <div className="relative mb-6">
          <div className="absolute -inset-4 bg-gradient-to-r from-pink-500 via-cyan-400 to-amber-300 rounded-full blur-xl opacity-75 animate-pulse" />
          <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full border-4 border-pink-300 overflow-hidden shadow-2xl bg-white p-1">
            <div className="relative w-full h-full rounded-full overflow-hidden">
              <Image
                src="/sfslogo.jpg"
                alt="Sree Selvi Fancy Store"
                fill
                priority
                className="object-cover scale-105 transform hover:scale-110 transition-transform duration-700"
              />
            </div>
          </div>
          {/* Butterfly wings indicator */}
          <span className="absolute -top-3 -right-3 text-2xl animate-bounce">🦋</span>
          <span className="absolute -bottom-2 -left-3 text-2xl animate-pulse">👑</span>
        </div>

        {/* Brand Title */}
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-purple-700 to-pink-600 mb-1">
          SREE SELVI FANCY STORE
        </h1>

        {/* Tagline */}
        <div className="flex items-center gap-2 text-pink-700 text-sm sm:text-base font-medium tracking-wider mb-8">
          <Sparkles size={16} className="text-amber-500 animate-spin" style={{ animationDuration: "6s" }} />
          <span>WHERE ELEGANCE MEETS</span>
          <Sparkles size={16} className="text-amber-500 animate-spin" style={{ animationDuration: "6s" }} />
        </div>

        {/* Luxury Progress Bar */}
        <div className="w-64 sm:w-80 h-2 bg-pink-200/80 rounded-full overflow-hidden shadow-inner p-0.5 relative mb-4">
          <div
            className="h-full bg-gradient-to-r from-pink-500 via-rose-400 to-cyan-400 rounded-full transition-all duration-200 ease-out relative"
            style={{ width: `${progress}%` }}
          >
            <div className="absolute right-0 top-0 bottom-0 w-2 bg-white blur-[2px] animate-pulse" />
          </div>
        </div>

        {/* Loading text with percentage */}
        <div className="flex justify-between w-64 sm:w-80 text-xs font-semibold text-pink-700">
          <span className="animate-pulse">Curating elegance for you...</span>
          <span>{Math.min(100, progress)}%</span>
        </div>

        {/* Skip button for quick browsing */}
        <button
          onClick={() => {
            setFading(true);
            setTimeout(() => setVisible(false), 500);
          }}
          className="mt-6 text-xs text-pink-600 hover:text-pink-800 underline underline-offset-4 tracking-wide font-medium"
        >
          Skip intro →
        </button>
      </div>
    </div>
  );
}
