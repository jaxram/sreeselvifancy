"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X, Star, Heart, ShoppingBag, Check, RotateCcw } from "lucide-react";
import { useStore } from "../context/StoreContext";
import MagneticButton from "./MagneticButton";

export default function QuickViewModal() {
  const {
    quickViewProduct,
    setQuickViewProduct,
    wishlist,
    toggleWishlist,
    addToCart,
  } = useStore();

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState<string>("");
  const [quantity, setQuantity] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomCoords, setZoomCoords] = useState({ x: 50, y: 50 });
  const [is360Mode, setIs360Mode] = useState(false);
  const [spinDeg, setSpinDeg] = useState(0);

  if (!quickViewProduct) return null;

  const isLiked = wishlist.includes(quickViewProduct.id);
  const activeImage =
    quickViewProduct.gallery && quickViewProduct.gallery[activeImageIdx]
      ? quickViewProduct.gallery[activeImageIdx]
      : quickViewProduct.image;

  const handleMouseMoveZoom = (e: React.MouseEvent<HTMLDivElement>) => {
    if (is360Mode) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomCoords({ x, y });
  };

  const handleWhatsAppOrder = () => {
    const text = encodeURIComponent(
      `Hello Sree Selvi Fancy Store! I would like to order: \n- Product: ${quickViewProduct.name}\n- Price: ₹${quickViewProduct.price}\n- Qty: ${quantity}\n${
        selectedVariant ? `- Variant: ${selectedVariant}\n` : ""
      }Please confirm availability and delivery in Kovilpatti.`
    );
    window.open(`https://wa.me/919380917376?text=${text}`, "_blank");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        onClick={() => setQuickViewProduct(null)}
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity animate-in fade-in duration-300"
      />

      {/* Modal Dialog Card */}
      <div className="relative w-full max-w-4xl bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-pink-200 overflow-hidden z-10 animate-in zoom-in-95 fade-in duration-300 my-auto">
        {/* Close Button */}
        <button
          onClick={() => setQuickViewProduct(null)}
          aria-label="Close modal"
          className="absolute top-4 right-4 z-20 p-2 text-gray-500 hover:text-pink-600 hover:bg-pink-50 rounded-full transition"
        >
          <X size={20} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 sm:p-8 max-h-[85vh] overflow-y-auto">
          {/* ================= LEFT: Image Gallery & Zoom ================= */}
          <div className="flex flex-col gap-4">
            {/* Main Image Stage */}
            <div
              onMouseMove={handleMouseMoveZoom}
              onMouseEnter={() => !is360Mode && setIsZoomed(true)}
              onMouseLeave={() => setIsZoomed(false)}
              className="relative w-full aspect-square rounded-2xl overflow-hidden bg-gradient-to-b from-pink-50 to-rose-50/50 border border-pink-100 flex items-center justify-center cursor-crosshair"
            >
              <div
                className="relative w-full h-full transition-transform duration-200 flex items-center justify-center p-4"
                style={
                  is360Mode
                    ? { transform: `rotateY(${spinDeg}deg)` }
                    : isZoomed
                    ? {
                        transformOrigin: `${zoomCoords.x}% ${zoomCoords.y}%`,
                        transform: "scale(2.2)",
                      }
                    : { transform: "scale(1)" }
                }
              >
                <Image
                  src={activeImage}
                  alt={quickViewProduct.name}
                  fill
                  className="object-contain"
                  sizes="400px"
                />
              </div>

              {/* 360 Spin Preview Button */}
              <button
                onClick={() => {
                  setIs360Mode(!is360Mode);
                  if (!is360Mode) setSpinDeg((prev) => prev + 360);
                }}
                className={`absolute bottom-3 left-3 text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-md transition ${
                  is360Mode
                    ? "bg-purple-600 text-white"
                    : "bg-white/90 text-gray-700 hover:bg-pink-50"
                }`}
              >
                <RotateCcw size={13} className={is360Mode ? "animate-spin" : ""} />
                <span>{is360Mode ? "Spinning 360°" : "360° View"}</span>
              </button>

              {/* Hover Zoom hint */}
              {!is360Mode && (
                <span className="absolute top-3 left-3 bg-white/80 backdrop-blur-sm text-[10px] font-bold text-pink-700 px-2 py-0.5 rounded-md border border-pink-200 pointer-events-none">
                  🔍 Hover to Zoom
                </span>
              )}
            </div>

            {/* Gallery Thumbnails */}
            {quickViewProduct.gallery && quickViewProduct.gallery.length > 1 && (
              <div className="flex gap-2.5 overflow-x-auto pb-1">
                {quickViewProduct.gallery.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setActiveImageIdx(idx);
                      setIs360Mode(false);
                    }}
                    className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 transition-all p-1 bg-white ${
                      activeImageIdx === idx
                        ? "border-pink-600 shadow-md scale-105"
                        : "border-pink-100 opacity-70 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`Thumbnail ${idx + 1}`}
                      fill
                      className="object-contain"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ================= RIGHT: Product Information ================= */}
          <div className="flex flex-col justify-between space-y-5">
            <div>
              {/* Category & Badge */}
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-pink-600 bg-pink-100 px-2.5 py-0.5 rounded-full">
                  {quickViewProduct.categoryLabel}
                </span>
                {quickViewProduct.badge && (
                  <span className="text-xs font-bold text-white bg-gradient-to-r from-pink-600 to-rose-600 px-2.5 py-0.5 rounded-full">
                    {quickViewProduct.badge}
                  </span>
                )}
              </div>

              {/* Title */}
              <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 leading-snug">
                {quickViewProduct.name}
              </h2>

              {/* Rating & Reviews */}
              <div className="flex items-center gap-2 mt-2">
                <div className="flex items-center text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className={
                        i < Math.floor(quickViewProduct.rating)
                          ? "fill-amber-400 text-amber-400"
                          : "text-gray-300"
                      }
                    />
                  ))}
                </div>
                <span className="text-xs font-bold text-gray-800">
                  {quickViewProduct.rating}
                </span>
                <span className="text-xs text-gray-500">
                  ({quickViewProduct.reviewsCount} verified reviews)
                </span>
              </div>

              {/* Pricing */}
              <div className="flex items-baseline gap-3 my-4">
                <span className="text-3xl font-extrabold text-pink-600">
                  ₹{quickViewProduct.price}
                </span>
                <span className="text-base text-gray-400 line-through">
                  ₹{quickViewProduct.originalPrice}
                </span>
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                  Save ₹{quickViewProduct.originalPrice - quickViewProduct.price} (
                  {Math.round(
                    ((quickViewProduct.originalPrice - quickViewProduct.price) /
                      quickViewProduct.originalPrice) *
                      100
                  )}
                  % OFF)
                </span>
              </div>

              {/* Description */}
              <p className="text-sm text-gray-600 leading-relaxed mb-4">
                {quickViewProduct.description}
              </p>

              {/* Color / Variant Selector */}
              {quickViewProduct.colorVariants && (
                <div className="mb-4">
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                    Available Styles / Colors:
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {quickViewProduct.colorVariants.map((variant) => (
                      <button
                        key={variant}
                        onClick={() => setSelectedVariant(variant)}
                        className={`text-xs px-3.5 py-1.5 rounded-full font-semibold border transition ${
                          selectedVariant === variant ||
                          (!selectedVariant &&
                            variant === quickViewProduct.colorVariants?.[0])
                            ? "border-pink-600 bg-pink-50 text-pink-700 shadow-sm"
                            : "border-gray-200 text-gray-600 hover:border-pink-300"
                        }`}
                      >
                        {variant}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Features List */}
              <div className="space-y-1.5 mb-6">
                {quickViewProduct.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-gray-700">
                    <Check size={14} className="text-emerald-500 shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quantity & Actions */}
            <div className="space-y-3 pt-4 border-t border-pink-100">
              <div className="flex items-center gap-4">
                {/* Quantity adjuster */}
                <div className="flex items-center border border-pink-200 rounded-full bg-pink-50/60 p-1">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-7 h-7 rounded-full bg-white text-gray-700 font-bold hover:bg-pink-100 flex items-center justify-center transition"
                  >
                    -
                  </button>
                  <span className="w-8 text-center text-xs font-bold text-gray-800">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="w-7 h-7 rounded-full bg-white text-gray-700 font-bold hover:bg-pink-100 flex items-center justify-center transition"
                  >
                    +
                  </button>
                </div>

                {/* Wishlist toggle */}
                <button
                  onClick={(e) => toggleWishlist(quickViewProduct.id, e)}
                  className={`p-2.5 rounded-full border transition ${
                    isLiked
                      ? "bg-pink-600 text-white border-pink-600"
                      : "border-pink-200 text-gray-600 hover:text-pink-600 hover:bg-pink-50"
                  }`}
                  title="Save to Wishlist"
                >
                  <Heart size={18} className={isLiked ? "fill-white" : ""} />
                </button>
              </div>

              {/* Add to Cart & WhatsApp Order Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <MagneticButton
                  variant="primary"
                  onClick={(e) => {
                    for (let i = 0; i < quantity; i++) {
                      addToCart(quickViewProduct, e, selectedVariant);
                    }
                  }}
                  className="w-full py-3 text-xs font-bold"
                >
                  <ShoppingBag size={16} />
                  <span>Add to Cart</span>
                </MagneticButton>

                <button
                  onClick={handleWhatsAppOrder}
                  className="w-full py-3 text-xs font-bold rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-md shadow-emerald-500/20 transition flex items-center justify-center gap-2 active:scale-95"
                >
                  <span>💬 Order on WhatsApp</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
