"use client";

import React, { useState, useEffect } from "react";
import { MessageCircle, ArrowUp } from "lucide-react";

export default function FloatingActionWidgets() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      setShowScrollTop(currentScroll > 350);

      if (totalScroll > 0) {
        setScrollProgress(Math.round((currentScroll / totalScroll) * 100));
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <aside aria-label="Quick Actions" className="fixed bottom-6 left-6 z-40 flex flex-col gap-3">
      {/* WhatsApp Chat Floating Pill */}
      <a
        href="https://wa.me/919380917376?text=Hi%20Sree%20Selvi%20Fancy%20Store!%20I%20have%20an%20inquiry%20about%20your%20fancy%20collections."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="group relative flex items-center bg-emerald-500 hover:bg-emerald-600 text-white p-3.5 rounded-full shadow-xl shadow-emerald-500/30 transition-all duration-300 hover:scale-110 active:scale-95"
      >
        <MessageCircle size={24} />
        {/* Pulsing beacon */}
        <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-400" />
        </span>

        {/* Hover label */}
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs group-hover:ml-2 font-bold text-xs transition-all duration-300 ease-in-out">
          WhatsApp Us
        </span>
      </a>

      {/* Scroll to Top with Circular Progress */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="relative w-12 h-12 rounded-full bg-white/95 backdrop-blur-md text-pink-700 shadow-xl shadow-pink-500/20 border border-pink-200 flex items-center justify-center hover:bg-pink-50 hover:scale-110 active:scale-95 transition-all duration-300"
        >
          {/* Circular SVG progress */}
          <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none" viewBox="0 0 36 36">
            <path
              className="text-pink-100"
              strokeWidth="3"
              stroke="currentColor"
              fill="none"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
            <path
              className="text-pink-600 transition-all duration-150"
              strokeDasharray={`${scrollProgress}, 100`}
              strokeWidth="3"
              strokeLinecap="round"
              stroke="currentColor"
              fill="none"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
          </svg>
          <ArrowUp size={18} />
        </button>
      )}
    </aside>
  );
}
