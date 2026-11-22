"use client";

import React from "react";
import Image from "next/image";
import { useStore } from "../context/StoreContext";

export default function AnimatedFlyAndBursts() {
  const { flyingItems, heartBursts, toasts } = useStore();

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {/* 💖 Floating Add-to-Cart Items */}
      {flyingItems.map((item) => {
        const dx = item.targetX - item.startX;
        const dy = item.targetY - item.startY;

        return (
          <div
            key={item.id}
            className="fixed w-14 h-14 rounded-full overflow-hidden border-2 border-pink-400 bg-white shadow-xl shadow-pink-500/50 flex items-center justify-center pointer-events-none z-50"
            style={{
              left: `${item.startX}px`,
              top: `${item.startY}px`,
              transform: "translate(-50%, -50%)",
              animation: "flyToCart 0.75s cubic-bezier(0.2, 0.8, 0.2, 1) forwards",
              // We pass CSS variables for the destination offset
              ["--target-x" as string]: `${dx}px`,
              ["--target-y" as string]: `${dy}px`,
            }}
          >
            <div className="relative w-full h-full p-1 bg-pink-50">
              <Image
                src={item.image}
                alt="flying product"
                fill
                className="object-contain"
              />
            </div>
            {/* Trailing sparkle */}
            <span className="absolute -top-1 -right-1 text-xs animate-ping">✨</span>
          </div>
        );
      })}

      {/* 💕 Animated Wishlist Heart Bursts */}
      {heartBursts.map((burst) => (
        <div
          key={burst.id}
          className="fixed pointer-events-none z-50"
          style={{
            left: `${burst.x}px`,
            top: `${burst.y}px`,
            transform: "translate(-50%, -50%)",
          }}
        >
          {Array.from({ length: 10 }).map((_, i) => {
            const angle = (i / 10) * Math.PI * 2;
            const distance = 40 + Math.random() * 30;
            const targetX = Math.cos(angle) * distance;
            const targetY = Math.sin(angle) * distance;
            const emoji = i % 2 === 0 ? "💖" : "✨";

            return (
              <span
                key={i}
                className="absolute text-lg select-none"
                style={{
                  transform: "translate(-50%, -50%)",
                  animation: `burstParticle 0.85s ease-out forwards`,
                  ["--bx" as string]: `${targetX}px`,
                  ["--by" as string]: `${targetY}px`,
                }}
              >
                {emoji}
              </span>
            );
          })}
        </div>
      ))}

      {/* 🌸 Interactive Toast Notification Stack */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 pointer-events-none max-w-sm w-full px-4 sm:px-0">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="pointer-events-auto flex items-center gap-3 bg-white/95 backdrop-blur-md border border-pink-300 text-pink-950 px-4 py-3 rounded-2xl shadow-xl shadow-pink-500/20 animate-in slide-in-from-bottom-5 fade-in duration-300 transform transition-all"
          >
            <span className="text-xl p-2 bg-pink-100 rounded-xl border border-pink-200">
              {toast.icon || "✨"}
            </span>
            <div className="flex-1 text-sm font-semibold text-gray-800">
              {toast.text}
            </div>
          </div>
        ))}
      </div>

      <style jsx global>{`
        @keyframes flyToCart {
          0% {
            transform: translate(-50%, -50%) scale(1) rotate(0deg);
            opacity: 1;
          }
          40% {
            transform: translate(
                calc(-50% + (var(--target-x) * 0.4)),
                calc(-50% + (var(--target-y) * 0.2) - 80px)
              )
              scale(1.2) rotate(18deg);
            opacity: 0.95;
          }
          100% {
            transform: translate(
                calc(-50% + var(--target-x)),
                calc(-50% + var(--target-y))
              )
              scale(0.2) rotate(45deg);
            opacity: 0;
          }
        }

        @keyframes burstParticle {
          0% {
            transform: translate(-50%, -50%) scale(0.4);
            opacity: 1;
          }
          70% {
            opacity: 1;
          }
          100% {
            transform: translate(
                calc(-50% + var(--bx)),
                calc(-50% + var(--by))
              )
              scale(1.1);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
