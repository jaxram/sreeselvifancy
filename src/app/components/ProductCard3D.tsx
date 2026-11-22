"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { Heart, Eye, Star, RotateCw, Check, Phone, MessageCircle } from "lucide-react";
import { Product } from "../data/products";
import { useStore } from "../context/StoreContext";
import MagneticButton from "./MagneticButton";

interface ProductCard3DProps {
  product: Product;
}

export default function ProductCard3D({ product }: ProductCard3DProps) {
  const { wishlist, toggleWishlist, setQuickViewProduct, callToOrder, whatsappOrder } = useStore();
  const cardRef = useRef<HTMLDivElement | null>(null);

  // 3D rotation states
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  const isLiked = wishlist.includes(product.id);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || isFlipped) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotX = -((y - centerY) / centerY) * 12;
    const rotY = ((x - centerX) / centerX) * 12;

    setRotateX(rotX);
    setRotateY(rotY);
    setMousePos({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
    });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  const toggleFlip = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFlipped(!isFlipped);
  };

  const discountPercent = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="perspective-container relative w-full h-[470px] select-none group"
    >
      <div
        className="w-full h-full relative preserve-3d transition-all duration-500 rounded-3xl"
        style={{
          transform: isFlipped
            ? "rotateY(180deg)"
            : `rotateX(${rotateX}deg) rotateY(${rotateY}deg) ${
                isHovered ? "scale3d(1.02, 1.02, 1.02)" : "scale3d(1, 1, 1)"
              }`,
          boxShadow: isHovered
            ? "0 22px 40px -15px rgba(236, 72, 153, 0.35), 0 0 25px rgba(251, 191, 36, 0.2)"
            : "0 10px 25px -10px rgba(0, 0, 0, 0.08)",
        }}
      >
        {/* ================= CARD FRONT ================= */}
        <div
          className={`absolute inset-0 w-full h-full rounded-3xl bg-white/95 backdrop-blur-md border border-pink-200/80 p-4 flex flex-col justify-between overflow-hidden ${
            isFlipped ? "pointer-events-none" : ""
          }`}
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
          }}
        >
          {/* Dynamic Light Sheen overlay moving with cursor */}
          <div
            className="card-sheen"
            style={{
              ["--mouse-x" as string]: `${mousePos.x}%`,
              ["--mouse-y" as string]: `${mousePos.y}%`,
            }}
          />

          {/* Top Badges & Actions */}
          <div className="flex items-center justify-between gap-2 z-20">
            {/* Discount / Category Badge */}
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-gradient-to-r from-pink-600 to-rose-600 text-white shadow-sm shadow-pink-500/30">
                {product.badge || `${discountPercent}% OFF`}
              </span>
              <span className="text-[10px] font-semibold text-pink-700 bg-pink-100/80 px-2 py-0.5 rounded-full border border-pink-200">
                {product.categoryLabel}
              </span>
            </div>

            {/* Quick Actions (Wishlist & Flip Card) */}
            <div className="flex items-center gap-1.5">
              <button
                onClick={(e) => toggleWishlist(product.id, e)}
                aria-label="Save to Wishlist"
                className={`p-2 rounded-full transition-all duration-300 shadow-sm ${
                  isLiked
                    ? "bg-pink-600 text-white shadow-pink-500/40 scale-110"
                    : "bg-white/90 text-gray-600 hover:text-pink-600 hover:bg-pink-50 border border-pink-200"
                }`}
                title="Wishlist"
              >
                <Heart size={16} className={isLiked ? "fill-white" : ""} />
              </button>

              <button
                onClick={toggleFlip}
                aria-label="Flip card for specs"
                className="p-2 rounded-full bg-white/90 text-gray-600 hover:text-purple-600 hover:bg-purple-50 border border-pink-200 transition shadow-sm"
                title="Flip to view details"
              >
                <RotateCw size={15} />
              </button>
            </div>
          </div>

          {/* Product Image with Hover Zoom Transition */}
          <div className="relative w-full h-52 my-1 rounded-2xl overflow-hidden bg-gradient-to-b from-pink-50/70 to-rose-50/40 p-3 flex items-center justify-center group-hover:bg-pink-100/40 transition-colors duration-500">
            {/* Quick View Button on Image hover */}
            <div className="absolute inset-0 bg-pink-900/20 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
              <button
                onClick={() => setQuickViewProduct(product)}
                className="inline-flex items-center gap-1.5 bg-white text-pink-700 px-3.5 py-1.5 rounded-full text-xs font-bold shadow-lg hover:bg-pink-600 hover:text-white transition duration-200 transform scale-90 group-hover:scale-100"
              >
                <Eye size={14} />
                <span>Quick View</span>
              </button>
            </div>

            {/* Main Product Image with Smooth Zoom */}
            <div className="relative w-full h-full transform group-hover:scale-110 group-hover:-translate-y-1 transition-transform duration-500 ease-out">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-contain"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </div>
          </div>

          {/* Product Details with Parallax Depth */}
          <div className="flex flex-col gap-1.5 z-20">
            {/* Rating Stars */}
            <div className="flex items-center gap-1 text-xs">
              <div className="flex items-center text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={13}
                    className={
                      i < Math.floor(product.rating)
                        ? "fill-amber-400 text-amber-400"
                        : "text-gray-300"
                    }
                  />
                ))}
              </div>
              <span className="font-bold text-gray-800 text-[11px] ml-1">
                {product.rating}
              </span>
              <span className="text-gray-400 text-[10px]">
                ({product.reviewsCount})
              </span>
            </div>

            {/* Title */}
            <h3
              onClick={() => setQuickViewProduct(product)}
              className="font-bold text-sm text-gray-900 line-clamp-1 hover:text-pink-600 transition cursor-pointer"
              title={product.name}
            >
              {product.name}
            </h3>

            {/* Price section */}
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-extrabold text-pink-600">
                ₹{product.price}
              </span>
              <span className="text-xs text-gray-400 line-through">
                ₹{product.originalPrice}
              </span>
              <span className="text-[11px] font-bold text-emerald-600">
                Save ₹{product.originalPrice - product.price}
              </span>
            </div>

            {/* Direct Order Actions: Call to Order & WhatsApp */}
            <div className="grid grid-cols-2 gap-2 mt-1">
              <MagneticButton
                variant="primary"
                onClick={() => callToOrder(product)}
                className="py-2.5 text-xs font-bold tracking-wide"
                title="Call mobile number to order"
              >
                <Phone size={14} className="animate-pulse" />
                <span>Call to Order</span>
              </MagneticButton>

              <button
                onClick={() => whatsappOrder(product)}
                className="py-2.5 text-xs font-bold rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-sm flex items-center justify-center gap-1 transition active:scale-95"
                title="Inquire or order on WhatsApp"
              >
                <MessageCircle size={14} />
                <span>WhatsApp</span>
              </button>
            </div>
          </div>
        </div>

        {/* ================= CARD BACK (3D Flip View) ================= */}
        <div
          className={`absolute inset-0 w-full h-full rounded-3xl bg-gradient-to-br from-purple-900 via-pink-900 to-rose-950 text-white p-6 flex flex-col justify-between border border-pink-400/40 shadow-2xl ${
            !isFlipped ? "pointer-events-none" : ""
          }`}
          style={{
            transform: "rotateY(180deg)",
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
          }}
        >
          <div>
            <div className="flex items-center justify-between border-b border-pink-400/30 pb-3 mb-3">
              <span className="text-xs font-bold tracking-wider text-pink-300 uppercase">
                Product Details
              </span>
              <button
                onClick={toggleFlip}
                aria-label="Back to front"
                className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition"
              >
                <RotateCw size={14} />
              </button>
            </div>

            <h4 className="font-bold text-sm text-pink-100 line-clamp-2 mb-2">
              {product.name}
            </h4>

            <p className="text-xs text-pink-200/90 leading-relaxed mb-4 line-clamp-3">
              {product.description}
            </p>

            {/* Features list */}
            <div className="space-y-1.5 text-xs">
              <span className="text-[11px] font-semibold text-amber-300">
                Highlights:
              </span>
              {product.features && product.features.slice(0, 3).map((f, i) => (
                <div key={i} className="flex items-start gap-1.5 text-pink-100 text-[11px]">
                  <Check size={13} className="text-emerald-400 shrink-0 mt-0.5" />
                  <span>{f}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-pink-400/30">
            <MagneticButton
              variant="gold"
              onClick={() => {
                callToOrder(product);
                setIsFlipped(false);
              }}
              className="w-full py-2.5 text-xs font-bold"
            >
              <Phone size={15} />
              <span>Call to Order (₹{product.price})</span>
            </MagneticButton>
          </div>
        </div>
      </div>
    </div>
  );
}
