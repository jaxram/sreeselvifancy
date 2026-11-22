"use client";

import React, { useState, useMemo } from "react";
import { Sparkles, ArrowUpDown, Search } from "lucide-react";
import { useStore } from "../context/StoreContext";
import ProductCard3D from "./ProductCard3D";

export default function ProductCatalog() {
  const { products, categories } = useStore();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchFilter, setSearchFilter] = useState("");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc" | "rating">("featured");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchCategory =
        selectedCategory === "all" || product.category === selectedCategory;
      const matchSearch =
        searchFilter === "" ||
        product.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
        product.categoryLabel.toLowerCase().includes(searchFilter.toLowerCase()) ||
        product.description.toLowerCase().includes(searchFilter.toLowerCase());

      return matchCategory && matchSearch;
    }).sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0; // featured default
    });
  }, [products, selectedCategory, searchFilter, sortBy]);

  return (
    <section id="products" className="py-20 relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 bg-pink-100 border border-pink-300 text-pink-700 px-3.5 py-1 rounded-full text-xs font-bold mb-3 shadow-sm">
          <Sparkles size={14} className="text-amber-500 animate-spin" style={{ animationDuration: "6s" }} />
          <span>HANDPICKED ELEGANCE</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
          Trending Fancy Collections
        </h2>

        <p className="mt-3 text-sm sm:text-base text-gray-600 leading-relaxed">
          Explore our exclusive catalog of royal jewellery, waterproof makeup, evening clutches,
          and hair embellishments. Call direct or WhatsApp to place an order!
        </p>
      </div>

      {/* Filter & Sort Controls */}
      <div className="space-y-6 mb-10">
        {/* Dynamic Category Pills Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none justify-start sm:justify-center">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            const count =
              cat.id === "all"
                ? products.length
                : products.filter((p) => p.category === cat.id).length;

            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 flex items-center gap-1.5 shadow-sm ${
                  isActive
                    ? "bg-gradient-to-r from-pink-600 to-rose-600 text-white shadow-pink-500/30 scale-105"
                    : "bg-white/90 text-gray-700 hover:text-pink-600 hover:bg-pink-50 border border-pink-200"
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    isActive ? "bg-white/20 text-white" : "bg-pink-100 text-pink-700"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search bar & Sort dropdown */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white/80 backdrop-blur-md p-3.5 rounded-2xl border border-pink-200/80 shadow-sm">
          {/* Quick inline search input */}
          <div className="relative w-full sm:w-80">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-pink-400" />
            <input
              type="text"
              placeholder="Filter items in this view..."
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm bg-pink-50/70 border border-pink-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-400 text-gray-800"
            />
          </div>

          {/* Sort selector & Count */}
          <div className="flex items-center justify-between w-full sm:w-auto gap-4">
            <span className="text-xs text-gray-500 font-medium">
              Showing <b className="text-pink-600">{filteredProducts.length}</b> products
            </span>

            <div className="flex items-center gap-2">
              <ArrowUpDown size={15} className="text-gray-500" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as "featured" | "price-asc" | "price-desc" | "rating")}
                className="text-xs bg-white border border-pink-200 rounded-xl px-3 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-pink-400 font-semibold cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Grid of 3D Rotating Product Cards */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
          {filteredProducts.map((product) => (
            <ProductCard3D key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white/60 backdrop-blur-md rounded-3xl border border-pink-200 p-8 max-w-md mx-auto">
          <span className="text-4xl mb-3 block">🛍️</span>
          <h3 className="text-lg font-bold text-gray-800 mb-1">No products found</h3>
          <p className="text-xs text-gray-500 mb-4">
            Try clearing your search query or selecting another category.
          </p>
          <button
            onClick={() => {
              setSelectedCategory("all");
              setSearchFilter("");
            }}
            className="text-xs bg-pink-600 hover:bg-pink-700 text-white font-bold px-4 py-2 rounded-full transition"
          >
            Reset Filters
          </button>
        </div>
      )}
    </section>
  );
}
