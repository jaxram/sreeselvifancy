"use client";

import React from "react";
import Image from "next/image";
import { X, Heart, Trash2, Phone, MessageCircle } from "lucide-react";
import { useStore } from "../context/StoreContext";
import MagneticButton from "./MagneticButton";

export default function WishlistDrawer() {
  const {
    products,
    wishlist,
    isWishlistOpen,
    setIsWishlistOpen,
    toggleWishlist,
    clearWishlist,
    callToOrder,
    callToOrderWishlist,
    whatsappOrderWishlist,
    setQuickViewProduct,
    storeSettings,
  } = useStore();

  if (!isWishlistOpen) return null;

  const wishlistedProducts = products.filter((p) => wishlist.includes(p.id));
  const wishlistTotal = wishlistedProducts.reduce((sum, p) => sum + p.price, 0);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={() => setIsWishlistOpen(false)}
        className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm transition-opacity animate-in fade-in duration-300"
      />

      {/* Slide-out Sheet */}
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white/95 backdrop-blur-xl shadow-2xl border-l border-pink-200 flex flex-col justify-between animate-in slide-in-from-right duration-300">
          
          {/* Header */}
          <div className="p-5 border-b border-pink-100 flex items-center justify-between bg-gradient-to-r from-pink-50 to-rose-50/50">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-pink-600 text-white rounded-xl shadow-sm">
                <Heart size={18} className="fill-white" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-base">Your Saved Wishlist</h3>
                <p className="text-xs text-pink-600 font-semibold">{wishlistedProducts.length} saved treasures</p>
              </div>
            </div>

            <button
              onClick={() => setIsWishlistOpen(false)}
              className="p-2 text-gray-400 hover:text-gray-700 rounded-full hover:bg-pink-100 transition"
            >
              <X size={20} />
            </button>
          </div>

          {/* List of Wishlisted Products */}
          <div className="flex-1 overflow-y-auto p-5 divide-y divide-pink-100">
            {wishlistedProducts.length > 0 ? (
              wishlistedProducts.map((product) => (
                <div key={product.id} className="py-4 flex gap-4 items-center">
                  <div
                    onClick={() => {
                      setQuickViewProduct(product);
                      setIsWishlistOpen(false);
                    }}
                    className="relative w-16 h-16 rounded-xl bg-pink-50 border border-pink-200 overflow-hidden shrink-0 cursor-pointer"
                  >
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-contain p-1"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h4
                      onClick={() => {
                        setQuickViewProduct(product);
                        setIsWishlistOpen(false);
                      }}
                      className="text-xs font-bold text-gray-900 truncate cursor-pointer hover:text-pink-600 transition"
                    >
                      {product.name}
                    </h4>
                    <p className="text-[10px] text-pink-600 font-medium">
                      {product.categoryLabel}
                    </p>
                    <p className="text-xs font-extrabold text-pink-600 mt-1">
                      ₹{product.price}{" "}
                      <span className="line-through text-gray-400 text-[10px]">
                        ₹{product.originalPrice}
                      </span>
                    </p>

                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => callToOrder(product)}
                        className="text-xs bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-3 py-1 rounded-full transition flex items-center gap-1 shadow-sm"
                        title="Call to order this item"
                      >
                        <Phone size={11} />
                        <span>Call to Order</span>
                      </button>

                      <button
                        onClick={() => toggleWishlist(product.id)}
                        className="text-gray-400 hover:text-rose-600 p-1 transition"
                        title="Remove"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-20">
                <span className="text-5xl mb-3 block">💕</span>
                <p className="text-sm font-bold text-gray-800 mb-1">Your wishlist is empty</p>
                <p className="text-xs text-gray-500 mb-4">
                  Tap the heart icon on any fancy product to save it and call to order!
                </p>
                <button
                  onClick={() => setIsWishlistOpen(false)}
                  className="text-xs bg-pink-600 hover:bg-pink-700 text-white font-bold px-4 py-2 rounded-full transition"
                >
                  Discover Collections
                </button>
              </div>
            )}
          </div>

          {/* Footer with Direct Call Store Actions */}
          {wishlistedProducts.length > 0 && (
            <div className="p-5 border-t border-pink-100 bg-pink-50/50 space-y-3">
              <div className="flex justify-between items-center text-xs text-gray-700 font-semibold">
                <span>Estimated Value:</span>
                <span className="text-base font-extrabold text-pink-600">₹{wishlistTotal}</span>
              </div>

              <div className="grid grid-cols-1 gap-2">
                <MagneticButton
                  variant="primary"
                  onClick={callToOrderWishlist}
                  className="w-full py-3 text-xs font-bold"
                  title="Direct call to store mobile number"
                >
                  <Phone size={15} className="animate-pulse" />
                  <span>Call {storeSettings.primaryPhone} to Order All ({wishlistedProducts.length})</span>
                </MagneticButton>

                <button
                  onClick={whatsappOrderWishlist}
                  className="w-full py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition"
                >
                  <MessageCircle size={15} />
                  <span>Send Wishlist via WhatsApp</span>
                </button>
              </div>

              <button
                onClick={clearWishlist}
                className="w-full text-center text-[11px] text-gray-400 hover:text-gray-600 transition"
              >
                Clear all saved items
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
