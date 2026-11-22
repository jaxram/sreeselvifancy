"use client";

import React, { useRef, useState } from "react";

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  strength?: number; // Distance pull multiplier
  className?: string;
  variant?: "primary" | "secondary" | "outline" | "gold" | "icon";
  glowEffect?: boolean;
}

export default function MagneticButton({
  children,
  strength = 0.28,
  className = "",
  variant = "primary",
  glowEffect = true,
  onClick,
  ...props
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const deltaX = (e.clientX - centerX) * strength;
    const deltaY = (e.clientY - centerY) * strength;

    setPosition({ x: deltaX, y: deltaY });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setPosition({ x: 0, y: 0 });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  // Base styling for variant
  let variantStyles = "";
  switch (variant) {
    case "primary":
      variantStyles =
        "bg-gradient-to-r from-pink-600 via-rose-500 to-pink-600 text-white shadow-lg shadow-pink-500/30 hover:shadow-pink-500/50 hover:brightness-110";
      break;
    case "secondary":
      variantStyles =
        "bg-gradient-to-r from-purple-700 via-indigo-600 to-purple-700 text-white shadow-lg shadow-purple-600/30 hover:shadow-purple-600/50";
      break;
    case "gold":
      variantStyles =
        "bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 text-slate-900 font-bold shadow-lg shadow-amber-400/30 hover:shadow-amber-400/60";
      break;
    case "outline":
      variantStyles =
        "bg-white/80 backdrop-blur-md border-2 border-pink-400 text-pink-700 hover:bg-pink-50 shadow-sm hover:shadow-pink-300/40";
      break;
    case "icon":
      variantStyles =
        "bg-white/90 backdrop-blur-md text-pink-700 border border-pink-200 hover:border-pink-400 shadow-md hover:bg-pink-50";
      break;
  }

  return (
    <button
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
        transition: isHovered
          ? "transform 0.12s cubic-bezier(0.2, 0.8, 0.2, 1)"
          : "transform 0.5s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.3s ease",
      }}
      className={`relative group inline-flex items-center justify-center font-medium overflow-hidden rounded-full active:scale-95 cursor-pointer select-none transition-all duration-300 ${variantStyles} ${
        glowEffect && isHovered ? "ring-2 ring-pink-400/60 ring-offset-2 ring-offset-white" : ""
      } ${className}`}
      {...props}
    >
      {/* Dynamic light gleam across button */}
      <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full duration-1000 ease-in-out transition-transform pointer-events-none" />

      {/* Button Content */}
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </button>
  );
}
