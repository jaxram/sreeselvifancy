"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, Heart, Menu, X, ChevronRight, Phone, Shield } from "lucide-react";
import { useStore } from "../context/StoreContext";
import { Product } from "../data/products";
import TopAnnouncementBar from "./TopAnnouncementBar";

export default function Header() {
  const {
    products,
    wishlist,
    setIsWishlistOpen,
    setQuickViewProduct,
    storeSettings,
    callToOrder,
    isAdminLoggedIn,
  } = useStore();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle live search across dynamic products
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }
    const query = searchQuery.toLowerCase();
    const matches = products.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.categoryLabel.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query)
    ).slice(0, 5);
    setSearchResults(matches);
  }, [searchQuery, products]);

  return (
    <header className="sticky top-0 w-full z-40 transition-all duration-300">
      {/* 🔹 Top Sliding Banner with Dynamic Promo */}
      <TopAnnouncementBar />

      {/* 🔹 Glassmorphism Main Navbar */}
      <nav
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? "bg-white/85 backdrop-blur-md shadow-md border-b border-pink-200/60 py-2.5"
            : "bg-white/90 backdrop-blur-sm border-b border-pink-100 py-3.5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            {/* Brand Logo & Name */}
            <Link href="/" className="flex items-center gap-3 group select-none">
              <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full border-2 border-pink-400 p-0.5 shadow-md shadow-pink-300/40 bg-white group-hover:scale-105 transition-transform duration-300 overflow-hidden">
                <Image
                  src="/sfslogo.jpg"
                  alt="Sree Selvi Fancy Store Logo"
                  fill
                  className="object-cover rounded-full"
                  sizes="56px"
                />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-lg sm:text-xl tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-purple-700 to-rose-600">
                    Sree Selvi Fancy
                  </span>
                  <span className="text-xs text-pink-500 animate-pulse">✨</span>
                </div>
                <p className="text-[10px] sm:text-[11px] font-semibold tracking-widest uppercase text-pink-700/80">
                  Where Elegance Meets
                </p>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-7 text-sm font-semibold text-gray-700">
              <Link
                href="/"
                className="hover:text-pink-600 transition relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-pink-600 hover:after:w-full after:transition-all"
              >
                Home
              </Link>
              <Link
                href="#products"
                className="hover:text-pink-600 transition relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-pink-600 hover:after:w-full after:transition-all"
              >
                Collections
              </Link>
              <Link
                href="#offers"
                className="hover:text-pink-600 transition relative py-1 flex items-center gap-1 text-rose-600 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-rose-600 hover:after:w-full after:transition-all"
              >
                <span>Offers</span>
                <span className="text-[10px] bg-rose-100 text-rose-700 px-1.5 py-0.5 rounded-full font-bold animate-pulse">
                  HOT
                </span>
              </Link>
              <Link
                href="#services"
                className="hover:text-pink-600 transition relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-pink-600 hover:after:w-full after:transition-all"
              >
                Services
              </Link>
              <Link
                href="#about"
                className="hover:text-pink-600 transition relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-pink-600 hover:after:w-full after:transition-all"
              >
                About
              </Link>
              <Link
                href="#contact"
                className="hover:text-pink-600 transition relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-pink-600 hover:after:w-full after:transition-all"
              >
                Visit Store
              </Link>
              <Link
                href="/admin"
                className="hover:text-purple-700 text-purple-700 font-bold transition relative py-1 flex items-center gap-1"
              >
                <Shield size={14} />
                <span>Admin</span>
              </Link>
            </div>

            {/* Right Action Icons: Search, Wishlist, Call to Order */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Search Toggle / Input */}
              <div className="relative">
                <button
                  onClick={() => setIsSearchOpen((prev) => !prev)}
                  aria-label="Toggle search"
                  className="p-2 sm:p-2.5 rounded-full text-gray-700 hover:text-pink-600 hover:bg-pink-50 transition border border-transparent hover:border-pink-200"
                >
                  <Search size={20} />
                </button>

                {/* Instant Search Dropdown */}
                {isSearchOpen && (
                  <div className="absolute right-0 top-12 w-80 sm:w-96 bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-pink-200 p-3 z-50 animate-in fade-in zoom-in-95 duration-200">
                    <div className="relative flex items-center">
                      <Search size={18} className="absolute left-3 text-pink-400" />
                      <input
                        type="text"
                        placeholder="Search jewellery, cosmetics, clutches..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        autoFocus
                        className="w-full pl-9 pr-8 py-2 text-sm bg-pink-50/60 rounded-xl border border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-400 text-gray-800"
                      />
                      {searchQuery && (
                        <button
                          onClick={() => setSearchQuery("")}
                          className="absolute right-2.5 text-gray-400 hover:text-gray-600"
                        >
                          <X size={16} />
                        </button>
                      )}
                    </div>

                    {/* Search Results Preview */}
                    {searchResults.length > 0 && (
                      <div className="mt-3 divide-y divide-pink-100 max-h-72 overflow-y-auto">
                        {searchResults.map((product) => (
                          <div
                            key={product.id}
                            onClick={() => {
                              setQuickViewProduct(product);
                              setIsSearchOpen(false);
                              setSearchQuery("");
                            }}
                            className="flex items-center gap-3 p-2 hover:bg-pink-50/70 rounded-xl cursor-pointer transition"
                          >
                            <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-white border border-pink-200 shrink-0">
                              <Image
                                src={product.image}
                                alt={product.name}
                                fill
                                className="object-cover"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-bold text-gray-800 truncate">
                                {product.name}
                              </p>
                              <p className="text-[11px] text-pink-600 font-semibold">
                                ₹{product.price}{" "}
                                <span className="line-through text-gray-400 text-[10px]">
                                  ₹{product.originalPrice}
                                </span>
                              </p>
                            </div>
                            <ChevronRight size={16} className="text-pink-400 shrink-0" />
                          </div>
                        ))}
                      </div>
                    )}

                    {searchQuery && searchResults.length === 0 && (
                      <div className="p-4 text-center text-xs text-gray-500">
                        No fancy products found for &ldquo;{searchQuery}&rdquo;. Try bridal, lipstick, or clutch!
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Wishlist Button */}
              <button
                onClick={() => setIsWishlistOpen(true)}
                aria-label="Wishlist"
                className="relative p-2 sm:p-2.5 rounded-full text-gray-700 hover:text-pink-600 hover:bg-pink-50 transition border border-transparent hover:border-pink-200"
              >
                <Heart size={20} className={wishlist.length > 0 ? "fill-pink-500 text-pink-500" : ""} />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-bounce">
                    {wishlist.length}
                  </span>
                )}
              </button>

              {/* Call to Order Button (Direct Phone Dialing) */}
              <button
                onClick={() => callToOrder()}
                aria-label="Call Store to Order"
                className="relative flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-3 sm:px-4 py-2 rounded-full shadow-md shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:scale-105 active:scale-95 transition-all duration-200 font-bold text-xs"
                title={`Call ${storeSettings.primaryPhone} to place order`}
              >
                <Phone size={16} className="animate-pulse" />
                <span className="hidden sm:inline">Call to Order</span>
              </button>

              {/* Mobile Hamburger Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle mobile menu"
                className="p-2 lg:hidden text-gray-700 hover:text-pink-600 rounded-lg transition"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Slide-down Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white/95 backdrop-blur-md border-t border-pink-200 px-6 py-5 space-y-4 shadow-xl animate-in slide-in-from-top-4 duration-200">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-semibold text-gray-800 hover:text-pink-600 py-1"
            >
              🌸 Home
            </Link>
            <Link
              href="#products"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-semibold text-gray-800 hover:text-pink-600 py-1"
            >
              💎 Collections &amp; Products
            </Link>
            <Link
              href="#offers"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-semibold text-rose-600 hover:text-rose-700 py-1"
            >
              🔥 Special Offers &amp; Coupons
            </Link>
            <Link
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-semibold text-gray-800 hover:text-pink-600 py-1"
            >
              ✨ Store Services
            </Link>
            <Link
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-semibold text-gray-800 hover:text-pink-600 py-1"
            >
              💕 About Sree Selvi Fancy
            </Link>
            <Link
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-semibold text-gray-800 hover:text-pink-600 py-1"
            >
              📍 Visit Store in Kovilpatti
            </Link>
            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-bold text-purple-700 hover:text-purple-800 py-1 border-t border-pink-100 pt-2"
            >
              🛡️ Admin Dashboard {isAdminLoggedIn && "✓"}
            </Link>

            <div className="pt-3 border-t border-pink-100 flex items-center justify-between gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  callToOrder();
                }}
                className="flex-1 text-xs bg-emerald-600 text-white font-bold py-2 rounded-full shadow-sm flex items-center justify-center gap-1.5"
              >
                <Phone size={14} />
                <span>Call Store</span>
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsWishlistOpen(true);
                }}
                className="flex-1 text-xs bg-pink-100 text-pink-700 font-bold py-2 rounded-full border border-pink-300 flex items-center justify-center gap-1.5"
              >
                <Heart size={14} />
                <span>Wishlist ({wishlist.length})</span>
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
