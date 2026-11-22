"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X, Trash2, ShoppingBag, ArrowRight, Gift, Tag } from "lucide-react";
import { useStore } from "../context/StoreContext";
import MagneticButton from "./MagneticButton";

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    cartTotal,
    cartCount,
    clearCart,
  } = useStore();

  const [couponCode, setCouponCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState<number>(0);
  const [couponMsg, setCouponMsg] = useState<string>("");

  if (!isCartOpen) return null;

  const FREE_SHIPPING_THRESHOLD = 999;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - cartTotal);
  const shippingPercent = Math.min(100, Math.round((cartTotal / FREE_SHIPPING_THRESHOLD) * 100));

  const handleApplyCoupon = () => {
    if (couponCode.trim().toUpperCase() === "SELVI15") {
      setAppliedDiscount(0.15);
      setCouponMsg("🎉 15% Festive Discount applied!");
    } else if (couponCode.trim().toUpperCase() === "SPARKLE20") {
      setAppliedDiscount(0.2);
      setCouponMsg("✨ 20% Sparkle VIP Discount applied!");
    } else {
      setAppliedDiscount(0);
      setCouponMsg("Invalid coupon code. Try SELVI15");
    }
  };

  const discountAmount = Math.round(cartTotal * appliedDiscount);
  const finalTotal = cartTotal - discountAmount;

  // Checkout via WhatsApp with full order bill
  const handleWhatsAppCheckout = () => {
    if (cart.length === 0) return;
    const itemsList = cart
      .map(
        (item, i) =>
          `${i + 1}. ${item.name} (${item.selectedColor || "Standard"}) x${item.quantity} = ₹${
            item.price * item.quantity
          }`
      )
      .join("\n");

    const message = encodeURIComponent(
      `*ORDER REQUEST - SREE SELVI FANCY STORE*\n\n` +
        `Hello! I would like to place an order for delivery in Kovilpatti:\n\n` +
        `${itemsList}\n\n` +
        `Subtotal: ₹${cartTotal}\n` +
        (discountAmount > 0 ? `Discount: -₹${discountAmount} (${couponCode.toUpperCase()})\n` : "") +
        `*Total Amount: ₹${finalTotal}*\n\n` +
        `Please confirm delivery address and payment instructions.`
    );

    window.open(`https://wa.me/919380917376?text=${message}`, "_blank");
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={() => setIsCartOpen(false)}
        className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm transition-opacity animate-in fade-in duration-300"
      />

      {/* Slide-out Sheet */}
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white/95 backdrop-blur-xl shadow-2xl border-l border-pink-200 flex flex-col justify-between animate-in slide-in-from-right duration-300">
          
          {/* Header */}
          <div className="p-5 border-b border-pink-100 flex items-center justify-between bg-gradient-to-r from-pink-50 to-rose-50/50">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-pink-600 text-white rounded-xl shadow-sm">
                <ShoppingBag size={18} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-base">Your Shopping Bag</h3>
                <p className="text-xs text-pink-600 font-semibold">{cartCount} items</p>
              </div>
            </div>

            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 text-gray-400 hover:text-gray-700 rounded-full hover:bg-pink-100 transition"
            >
              <X size={20} />
            </button>
          </div>

          {/* Free Shipping Progress bar */}
          <div className="bg-pink-50/80 px-5 py-3 border-b border-pink-100">
            <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
              <span className="flex items-center gap-1.5 text-pink-800">
                <Gift size={14} className="text-pink-600" />
                {remainingForFreeShipping > 0
                  ? `Add ₹${remainingForFreeShipping} more for FREE Gift Box & Delivery! 🎁`
                  : `🎉 You unlocked FREE Gift Box & Delivery in Kovilpatti!`}
              </span>
              <span className="text-pink-600 font-bold">{shippingPercent}%</span>
            </div>
            <div className="w-full h-2 bg-pink-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-pink-500 to-rose-500 rounded-full transition-all duration-300"
                style={{ width: `${shippingPercent}%` }}
              />
            </div>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-5 divide-y divide-pink-100">
            {cart.length > 0 ? (
              cart.map((item) => (
                <div key={`${item.id}-${item.selectedColor}`} className="py-4 flex gap-4 items-center">
                  <div className="relative w-16 h-16 rounded-xl bg-pink-50 border border-pink-200 overflow-hidden shrink-0">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-contain p-1"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold text-gray-900 truncate">
                      {item.name}
                    </h4>
                    {item.selectedColor && (
                      <p className="text-[10px] text-pink-600 font-medium">
                        Variant: {item.selectedColor}
                      </p>
                    )}
                    <p className="text-xs font-extrabold text-pink-600 mt-1">
                      ₹{item.price}{" "}
                      <span className="line-through text-gray-400 text-[10px]">
                        ₹{item.originalPrice}
                      </span>
                    </p>

                    {/* Quantity Selector */}
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex items-center border border-pink-200 rounded-full bg-pink-50/60 p-0.5">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="w-5 h-5 rounded-full bg-white text-gray-700 text-xs font-bold hover:bg-pink-100 flex items-center justify-center"
                        >
                          -
                        </button>
                        <span className="w-6 text-center text-xs font-bold text-gray-800">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-5 h-5 rounded-full bg-white text-gray-700 text-xs font-bold hover:bg-pink-100 flex items-center justify-center"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-400 hover:text-rose-600 p-1 transition"
                        title="Remove"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>

                  <div className="text-right font-extrabold text-xs text-gray-900">
                    ₹{item.price * item.quantity}
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-20">
                <span className="text-5xl mb-3 block">🛍️</span>
                <p className="text-sm font-bold text-gray-800 mb-1">Your cart is empty</p>
                <p className="text-xs text-gray-500 mb-4">
                  Explore our fancy jewellery, cosmetics & clutches to add items!
                </p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="text-xs bg-pink-600 hover:bg-pink-700 text-white font-bold px-4 py-2 rounded-full transition"
                >
                  Start Shopping
                </button>
              </div>
            )}
          </div>

          {/* Footer & Checkout */}
          {cart.length > 0 && (
            <div className="p-5 border-t border-pink-100 bg-pink-50/40 space-y-3">
              {/* Promo Coupon Code */}
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-pink-400" />
                  <input
                    type="text"
                    placeholder="Enter coupon (e.g. SELVI15)"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="w-full pl-8 pr-2 py-1.5 text-xs bg-white border border-pink-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-pink-400 uppercase font-semibold text-gray-800"
                  />
                </div>
                <button
                  onClick={handleApplyCoupon}
                  className="px-3 py-1.5 text-xs font-bold bg-pink-600 hover:bg-pink-700 text-white rounded-xl transition"
                >
                  Apply
                </button>
              </div>
              {couponMsg && (
                <p
                  className={`text-[11px] font-semibold ${
                    appliedDiscount > 0 ? "text-emerald-600" : "text-rose-600"
                  }`}
                >
                  {couponMsg}
                </p>
              )}

              {/* Price Breakdown */}
              <div className="space-y-1 text-xs text-gray-600 pt-2 border-t border-pink-200/60">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-gray-800">₹{cartTotal}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-semibold">
                    <span>Discount</span>
                    <span>-₹{discountAmount}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Local Delivery (Kovilpatti)</span>
                  <span className="font-semibold text-emerald-600">FREE</span>
                </div>
                <div className="flex justify-between text-sm font-extrabold text-gray-900 pt-1 border-t border-pink-200">
                  <span>Total Amount</span>
                  <span className="text-pink-600 text-base">₹{finalTotal}</span>
                </div>
              </div>

              {/* WhatsApp Checkout Button */}
              <MagneticButton
                variant="primary"
                onClick={handleWhatsAppCheckout}
                className="w-full py-3 text-xs font-bold mt-2"
              >
                <span>💬 Order Now via WhatsApp (₹{finalTotal})</span>
                <ArrowRight size={14} />
              </MagneticButton>

              <button
                onClick={clearCart}
                className="w-full text-center text-[11px] text-gray-400 hover:text-gray-600 transition"
              >
                Clear all items
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
