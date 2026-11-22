"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Shield,
  Plus,
  Edit2,
  Trash2,
  Eye,
  X,
  ArrowLeft,
  Sparkles,
  Tag,
  Phone,
  Lock,
  RefreshCw,
  LogOut,
  FolderPlus,
  Percent,
  Sliders,
  AlertTriangle,
} from "lucide-react";
import { useStore } from "../context/StoreContext";
import { Product, DiscountCoupon, CategoryItem } from "../data/products";

const IMAGE_PRESETS = [
  "/sfsimg1.png",
  "/sfsimg2.png",
  "/sfsimg3.png",
  "/sfsimg4.png",
  "/sfsimg5.png",
  "/sfsimg6.png",
  "/sfsimg7.png",
  "/sfsimg8.png",
  "/sfsimg9.png",
  "/sfsimg10.png",
  "/sfsimg11.jpg",
  "/sfsimg12.png",
  "/sfsimg13.png",
  "/sfsimg14.png",
  "/sfsimg15.png",
  "/mkp1.png",
  "/mkp2.png",
  "/sfslogo.jpg",
];

export default function AdminPage() {
  const {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    categories,
    addCategory,
    deleteCategory,
    discounts,
    addDiscount,
    updateDiscount,
    deleteDiscount,
    promoMessages,
    addPromoMessage,
    deletePromoMessage,
    storeSettings,
    updateStoreSettings,
    isAdminLoggedIn,
    adminLogin,
    adminLogout,
    changeAdminPassword,
    resetToFactoryDefaults,
  } = useStore();

  // Login form state
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  // Navigation tab
  const [activeTab, setActiveTab] = useState<"products" | "categories" | "discounts" | "promos" | "settings">("products");

  // Product modal state
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [productForm, setProductForm] = useState<Omit<Product, "id">>({
    name: "",
    category: "jewellery",
    categoryLabel: "Bridal Jewellery",
    price: 999,
    originalPrice: 1499,
    rating: 4.8,
    reviewsCount: 120,
    image: "/sfsimg1.png",
    gallery: ["/sfsimg1.png"],
    description: "",
    badge: "New Arrival",
    inStock: true,
    features: ["100% Premium Quality", "Skin-Safe Material"],
    colorVariants: ["Standard Gold"],
  });

  // Category form state
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [categoryForm, setCategoryForm] = useState<CategoryItem>({
    id: "",
    label: "",
    icon: "Sparkles",
  });

  // Discount form state
  const [isDiscountModalOpen, setIsDiscountModalOpen] = useState(false);
  const [discountForm, setDiscountForm] = useState<Omit<DiscountCoupon, "id">>({
    code: "",
    discountPercent: 15,
    minOrder: 499,
    description: "",
    active: true,
  });

  // Promo form state
  const [newPromoText, setNewPromoText] = useState("");

  // Settings form state
  const [newAdminPass, setNewAdminPass] = useState("");
  const [phoneForm, setPhoneForm] = useState({
    primaryPhone: storeSettings.primaryPhone,
    secondaryPhone: storeSettings.secondaryPhone,
    email: storeSettings.email,
    address: storeSettings.address,
    openingHours: storeSettings.openingHours,
  });

  // Search in products
  const [adminSearch, setAdminSearch] = useState("");
  const [adminCategoryFilter, setAdminCategoryFilter] = useState("all");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const success = adminLogin(username, password);
    if (!success) {
      setLoginError("Invalid credentials. Try admin / selvifancy@admin");
    } else {
      setLoginError("");
    }
  };

  // Open Product Modal (New or Edit)
  const openNewProductModal = () => {
    setEditingProductId(null);
    setProductForm({
      name: "",
      category: categories[1]?.id || "jewellery",
      categoryLabel: categories[1]?.label || "Bridal Jewellery",
      price: 999,
      originalPrice: 1499,
      rating: 4.9,
      reviewsCount: 10,
      image: "/sfsimg1.png",
      gallery: ["/sfsimg1.png"],
      description: "",
      badge: "New Arrival",
      inStock: true,
      features: ["100% Premium Quality", "Anti-allergic", "Handcrafted in Kovilpatti"],
      colorVariants: ["Standard"],
    });
    setIsProductModalOpen(true);
  };

  const openEditProductModal = (p: Product) => {
    setEditingProductId(p.id);
    setProductForm({
      name: p.name,
      category: p.category,
      categoryLabel: p.categoryLabel,
      price: p.price,
      originalPrice: p.originalPrice,
      rating: p.rating,
      reviewsCount: p.reviewsCount,
      image: p.image,
      gallery: p.gallery || [p.image],
      description: p.description,
      badge: p.badge || "",
      inStock: p.inStock,
      features: p.features || [],
      colorVariants: p.colorVariants || [],
    });
    setIsProductModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productForm.name.trim()) return;

    const matchedCat = categories.find((c) => c.id === productForm.category);
    const categoryLabel = matchedCat ? matchedCat.label : productForm.category;

    if (editingProductId) {
      updateProduct(editingProductId, { ...productForm, categoryLabel });
    } else {
      addProduct({ ...productForm, categoryLabel });
    }
    setIsProductModalOpen(false);
  };

  // Filtered products list
  const filteredProducts = products.filter((p) => {
    const matchSearch =
      adminSearch === "" ||
      p.name.toLowerCase().includes(adminSearch.toLowerCase()) ||
      p.description.toLowerCase().includes(adminSearch.toLowerCase());
    const matchCategory =
      adminCategoryFilter === "all" || p.category === adminCategoryFilter;
    return matchSearch && matchCategory;
  });

  // ================= LOGIN SCREEN =================
  if (!isAdminLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-pink-100 via-rose-50 to-pink-200">
        <div className="w-full max-w-md bg-white/95 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-pink-200 text-center">
          
          <div className="relative w-20 h-20 mx-auto rounded-full border-4 border-pink-400 overflow-hidden shadow-lg mb-4 bg-white">
            <Image src="/sfslogo.jpg" alt="Logo" fill className="object-cover" />
          </div>

          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-pink-700 bg-pink-100 px-3 py-1 rounded-full mb-2">
            <Shield size={14} />
            <span>STORE ADMIN PORTAL</span>
          </div>

          <h1 className="text-2xl font-extrabold text-gray-900 mb-1">
            Admin Sign In
          </h1>
          <p className="text-xs text-gray-500 mb-6">
            Enter admin credentials to manage collections, discounts, and store settings.
          </p>

          <form onSubmit={handleLogin} className="space-y-4 text-left">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin"
                className="w-full px-4 py-2.5 text-sm bg-pink-50/50 border border-pink-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-400 text-gray-800"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-4 py-2.5 text-sm bg-pink-50/50 border border-pink-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-400 text-gray-800"
                required
              />
            </div>

            {loginError && (
              <p className="text-xs text-rose-600 font-semibold text-center">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-700 hover:to-rose-700 text-white font-bold rounded-xl text-sm shadow-lg shadow-pink-500/25 transition active:scale-95 flex items-center justify-center gap-2"
            >
              <Lock size={16} />
              <span>Unlock Dashboard</span>
            </button>
          </form>

          {/* Quick Credential Hint Box for Owner */}
          <div className="mt-6 p-4 rounded-2xl bg-pink-50 border border-pink-200/80 text-left text-xs text-pink-900 space-y-1">
            <span className="font-extrabold text-[11px] uppercase tracking-wider text-pink-700 block">
              🔑 Default Admin Credentials:
            </span>
            <p>
              Username: <strong className="text-pink-950 font-mono">admin</strong>
            </p>
            <p>
              Password: <strong className="text-pink-950 font-mono">selvifancy@admin</strong>
            </p>
            <p className="text-[10px] text-pink-600 pt-1">
              (You can change your password anytime inside the Settings tab!)
            </p>
          </div>

          <div className="mt-6">
            <Link
              href="/"
              className="inline-flex items-center gap-1 text-xs text-pink-600 hover:text-pink-800 font-semibold"
            >
              <ArrowLeft size={14} />
              <span>Return to Public Store</span>
            </Link>
          </div>

        </div>
      </div>
    );
  }

  // ================= AUTHENTICATED DASHBOARD =================
  return (
    <div className="min-h-screen bg-pink-50/40 pb-20 pt-4">
      {/* Top Admin Navigation Header */}
      <div className="bg-white border-b border-pink-200 shadow-sm sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            <div className="flex items-center gap-3">
              <Link href="/" className="relative w-10 h-10 rounded-full border border-pink-300 overflow-hidden shrink-0">
                <Image src="/sfslogo.jpg" alt="Logo" fill className="object-cover" />
              </Link>
              <div>
                <h1 className="text-base sm:text-lg font-extrabold text-gray-900 flex items-center gap-2">
                  <span>Sree Selvi Fancy Store Admin</span>
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full border border-emerald-300">
                    Live
                  </span>
                </h1>
                <p className="text-xs text-gray-500 hidden sm:block">
                  Control Collections, Categories, Discounts, &amp; Order Phones
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/"
                className="text-xs font-bold text-pink-600 hover:text-pink-800 bg-pink-50 hover:bg-pink-100 px-3 py-2 rounded-xl transition flex items-center gap-1.5"
              >
                <Eye size={14} />
                <span className="hidden sm:inline">View Public Store</span>
              </Link>

              <button
                onClick={adminLogout}
                className="text-xs font-bold text-gray-700 hover:text-rose-600 bg-gray-100 hover:bg-rose-50 px-3 py-2 rounded-xl transition flex items-center gap-1.5"
                title="Sign out"
              >
                <LogOut size={14} />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            </div>

          </div>
        </div>

        {/* Dashboard Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex gap-2 overflow-x-auto border-t border-pink-100 pt-2 pb-2">
          <button
            onClick={() => setActiveTab("products")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition flex items-center gap-1.5 ${
              activeTab === "products"
                ? "bg-pink-600 text-white shadow-md shadow-pink-500/20"
                : "text-gray-700 hover:bg-pink-50"
            }`}
          >
            <Sparkles size={16} />
            <span>Products &amp; Collections ({products.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("categories")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition flex items-center gap-1.5 ${
              activeTab === "categories"
                ? "bg-pink-600 text-white shadow-md shadow-pink-500/20"
                : "text-gray-700 hover:bg-pink-50"
            }`}
          >
            <FolderPlus size={16} />
            <span>Categories ({categories.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("discounts")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition flex items-center gap-1.5 ${
              activeTab === "discounts"
                ? "bg-pink-600 text-white shadow-md shadow-pink-500/20"
                : "text-gray-700 hover:bg-pink-50"
            }`}
          >
            <Percent size={16} />
            <span>Discounts &amp; Coupons ({discounts.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("promos")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition flex items-center gap-1.5 ${
              activeTab === "promos"
                ? "bg-pink-600 text-white shadow-md shadow-pink-500/20"
                : "text-gray-700 hover:bg-pink-50"
            }`}
          >
            <Tag size={16} />
            <span>Promotional Banners ({promoMessages.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("settings")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition flex items-center gap-1.5 ${
              activeTab === "settings"
                ? "bg-pink-600 text-white shadow-md shadow-pink-500/20"
                : "text-gray-700 hover:bg-pink-50"
            }`}
          >
            <Sliders size={16} />
            <span>Store Contact &amp; Password</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        
        {/* ================= TAB 1: PRODUCTS & COLLECTIONS ================= */}
        {activeTab === "products" && (
          <div className="space-y-6">
            {/* Top Toolbar */}
            <div className="bg-white p-5 rounded-3xl border border-pink-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
                <input
                  type="text"
                  placeholder="Search products by title or description..."
                  value={adminSearch}
                  onChange={(e) => setAdminSearch(e.target.value)}
                  className="px-4 py-2 text-xs sm:text-sm bg-pink-50/60 border border-pink-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-400 w-full sm:w-72"
                />

                <select
                  value={adminCategoryFilter}
                  onChange={(e) => setAdminCategoryFilter(e.target.value)}
                  className="px-3 py-2 text-xs sm:text-sm bg-white border border-pink-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-400 font-semibold cursor-pointer w-full sm:w-auto"
                >
                  <option value="all">All Categories ({products.length})</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>

              <button
                onClick={openNewProductModal}
                className="w-full md:w-auto px-5 py-2.5 bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-700 hover:to-rose-700 text-white text-xs sm:text-sm font-bold rounded-xl shadow-md shadow-pink-500/25 transition flex items-center justify-center gap-2"
              >
                <Plus size={16} />
                <span>Add New Fancy Item</span>
              </button>
            </div>

            {/* Products Table */}
            <div className="bg-white rounded-3xl border border-pink-200 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-pink-50/70 text-pink-900 border-b border-pink-100 uppercase tracking-wider text-[11px] font-extrabold">
                    <tr>
                      <th className="p-4">Item</th>
                      <th className="p-4">Category</th>
                      <th className="p-4">Price / MRP</th>
                      <th className="p-4">Stock Status</th>
                      <th className="p-4">Rating</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-pink-100">
                    {filteredProducts.map((p) => (
                      <tr key={p.id} className="hover:bg-pink-50/40 transition">
                        <td className="p-4 flex items-center gap-3 min-w-[240px]">
                          <div className="relative w-12 h-12 rounded-xl bg-pink-50 border border-pink-200 overflow-hidden shrink-0">
                            <Image src={p.image} alt={p.name} fill className="object-contain p-1" />
                          </div>
                          <div>
                            <span className="font-bold text-gray-900 block truncate max-w-xs">
                              {p.name}
                            </span>
                            <span className="text-[10px] text-pink-600 font-semibold">
                              Badge: {p.badge || "Standard"}
                            </span>
                          </div>
                        </td>

                        <td className="p-4">
                          <span className="bg-pink-100 text-pink-700 px-2.5 py-1 rounded-full font-bold text-[10px]">
                            {p.categoryLabel}
                          </span>
                        </td>

                        <td className="p-4">
                          <span className="font-extrabold text-gray-900 text-sm">₹{p.price}</span>
                          <span className="text-gray-400 line-through ml-1.5">₹{p.originalPrice}</span>
                        </td>

                        <td className="p-4">
                          {p.inStock ? (
                            <span className="text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full font-bold text-[10px]">
                              In Stock
                            </span>
                          ) : (
                            <span className="text-rose-700 bg-rose-100 px-2 py-0.5 rounded-full font-bold text-[10px]">
                              Sold Out
                            </span>
                          )}
                        </td>

                        <td className="p-4 font-semibold text-gray-700">
                          ★ {p.rating} ({p.reviewsCount})
                        </td>

                        <td className="p-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => openEditProductModal(p)}
                              className="p-1.5 text-gray-600 hover:text-pink-600 hover:bg-pink-50 rounded-lg transition"
                              title="Edit"
                            >
                              <Edit2 size={15} />
                            </button>
                            <button
                              onClick={() => {
                                if (confirm(`Delete product "${p.name}"?`)) {
                                  deleteProduct(p.id);
                                }
                              }}
                              className="p-1.5 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
                              title="Delete"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {filteredProducts.length === 0 && (
                <div className="p-8 text-center text-xs text-gray-500">
                  No products matched your search or category filter.
                </div>
              )}
            </div>
          </div>
        )}

        {/* ================= TAB 2: CATEGORIES ================= */}
        {activeTab === "categories" && (
          <div className="space-y-6">
            <div className="bg-white p-5 rounded-3xl border border-pink-200 shadow-sm flex items-center justify-between">
              <div>
                <h3 className="font-bold text-gray-900 text-base">Store Product Categories</h3>
                <p className="text-xs text-gray-500">
                  Categories dynamically update the filter pills on the home page and in the product editor.
                </p>
              </div>

              <button
                onClick={() => setIsCategoryModalOpen(true)}
                className="px-4 py-2 bg-pink-600 hover:bg-pink-700 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 transition"
              >
                <Plus size={14} />
                <span>Add Category</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {categories.map((cat) => {
                const count = products.filter((p) => p.category === cat.id).length;
                return (
                  <div
                    key={cat.id}
                    className="bg-white p-5 rounded-2xl border border-pink-200 shadow-sm flex items-center justify-between"
                  >
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm">{cat.label}</h4>
                      <p className="text-[11px] text-gray-500">
                        Slug ID: <code className="text-pink-600 font-mono">{cat.id}</code>
                      </p>
                      <span className="text-[10px] font-bold text-pink-700 bg-pink-50 px-2 py-0.5 rounded-full mt-1 inline-block">
                        {count} items listed
                      </span>
                    </div>

                    {cat.id !== "all" && (
                      <button
                        onClick={() => {
                          if (confirm(`Delete category "${cat.label}"?`)) {
                            deleteCategory(cat.id);
                          }
                        }}
                        className="p-2 text-gray-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition"
                        title="Delete Category"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ================= TAB 3: DISCOUNTS & COUPONS ================= */}
        {activeTab === "discounts" && (
          <div className="space-y-6">
            <div className="bg-white p-5 rounded-3xl border border-pink-200 shadow-sm flex items-center justify-between">
              <div>
                <h3 className="font-bold text-gray-900 text-base">Discount Coupons &amp; Offers</h3>
                <p className="text-xs text-gray-500">
                  Manage promo codes users scratch or quote when calling the mobile number.
                </p>
              </div>

              <button
                onClick={() => setIsDiscountModalOpen(true)}
                className="px-4 py-2 bg-pink-600 hover:bg-pink-700 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 transition"
              >
                <Plus size={14} />
                <span>Create Coupon</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {discounts.map((disc) => (
                <div
                  key={disc.id}
                  className={`bg-white rounded-3xl p-6 border shadow-sm relative overflow-hidden flex flex-col justify-between ${
                    disc.active ? "border-pink-300" : "border-gray-200 opacity-60"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xl font-black text-pink-600 tracking-wider">
                        {disc.code}
                      </span>
                      <button
                        onClick={() => updateDiscount(disc.id, { active: !disc.active })}
                        className={`text-[10px] font-bold px-2.5 py-1 rounded-full transition ${
                          disc.active
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-gray-200 text-gray-600"
                        }`}
                      >
                        {disc.active ? "Active" : "Disabled"}
                      </button>
                    </div>

                    <div className="text-2xl font-black text-gray-900 mb-1">
                      {disc.discountPercent}% OFF
                    </div>

                    <p className="text-xs text-gray-600 mb-3">{disc.description}</p>
                    <p className="text-[11px] text-gray-500">
                      Min Order Value: <strong>₹{disc.minOrder}</strong>
                    </p>
                  </div>

                  <div className="pt-4 border-t border-pink-100 mt-4 flex items-center justify-between text-xs">
                    <span className="text-gray-400">Coupon ID: {disc.id}</span>
                    <button
                      onClick={() => {
                        if (confirm(`Delete coupon "${disc.code}"?`)) {
                          deleteDiscount(disc.id);
                        }
                      }}
                      className="text-gray-400 hover:text-rose-600 p-1"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= TAB 4: PROMOTIONAL BANNERS ================= */}
        {activeTab === "promos" && (
          <div className="space-y-6">
            <div className="bg-white p-5 rounded-3xl border border-pink-200 shadow-sm">
              <h3 className="font-bold text-gray-900 text-base mb-1">
                Sliding Ticker Announcements
              </h3>
              <p className="text-xs text-gray-500 mb-4">
                These messages slide across the top announcement ribbon of the entire website.
              </p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newPromoText.trim()) return;
                  addPromoMessage(newPromoText.trim());
                  setNewPromoText("");
                }}
                className="flex gap-2"
              >
                <input
                  type="text"
                  placeholder="e.g. 🌸 Special Temple Jewellery Exhibition this weekend in Kovilpatti!"
                  value={newPromoText}
                  onChange={(e) => setNewPromoText(e.target.value)}
                  className="flex-1 px-4 py-2.5 text-xs sm:text-sm bg-pink-50/50 border border-pink-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-400 text-gray-800"
                  required
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-pink-600 hover:bg-pink-700 text-white font-bold rounded-xl text-xs sm:text-sm transition flex items-center gap-1.5"
                >
                  <Plus size={16} />
                  <span>Add Banner</span>
                </button>
              </form>
            </div>

            <div className="bg-white rounded-3xl border border-pink-200 shadow-sm divide-y divide-pink-100 p-2">
              {promoMessages.map((msg, idx) => (
                <div key={idx} className="p-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="text-pink-600 font-extrabold text-xs">#{idx + 1}</span>
                    <span className="text-xs sm:text-sm text-gray-800 font-medium">{msg}</span>
                  </div>

                  <button
                    onClick={() => {
                      if (confirm(`Remove banner message?`)) {
                        deletePromoMessage(idx);
                      }
                    }}
                    className="p-1.5 text-gray-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition"
                    title="Delete message"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= TAB 5: STORE CONTACT & SETTINGS ================= */}
        {activeTab === "settings" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Phone & Ordering Credentials */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-pink-200 shadow-sm space-y-5">
              <div>
                <h3 className="font-extrabold text-base text-gray-900 flex items-center gap-2">
                  <Phone size={18} className="text-emerald-600" />
                  <span>Order Call Phone Numbers</span>
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  When users click &ldquo;Call to Order&rdquo; on any product or wishlist, it dials this primary mobile number.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                    Primary Mobile Phone (Orders &amp; WhatsApp)
                  </label>
                  <input
                    type="text"
                    value={phoneForm.primaryPhone}
                    onChange={(e) =>
                      setPhoneForm((p) => ({ ...p, primaryPhone: e.target.value }))
                    }
                    className="w-full px-4 py-2 text-sm bg-pink-50/50 border border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                    Secondary Contact Phone
                  </label>
                  <input
                    type="text"
                    value={phoneForm.secondaryPhone}
                    onChange={(e) =>
                      setPhoneForm((p) => ({ ...p, secondaryPhone: e.target.value }))
                    }
                    className="w-full px-4 py-2 text-sm bg-pink-50/50 border border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                    Store Physical Address (Kovilpatti)
                  </label>
                  <input
                    type="text"
                    value={phoneForm.address}
                    onChange={(e) =>
                      setPhoneForm((p) => ({ ...p, address: e.target.value }))
                    }
                    className="w-full px-4 py-2 text-sm bg-pink-50/50 border border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                    Store Opening Hours
                  </label>
                  <input
                    type="text"
                    value={phoneForm.openingHours}
                    onChange={(e) =>
                      setPhoneForm((p) => ({ ...p, openingHours: e.target.value }))
                    }
                    className="w-full px-4 py-2 text-sm bg-pink-50/50 border border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-400"
                  />
                </div>

                <button
                  onClick={() => updateStoreSettings(phoneForm)}
                  className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs sm:text-sm shadow-md transition"
                >
                  Save Store Contact Settings
                </button>
              </div>
            </div>

            {/* Admin Password & Reset Data */}
            <div className="space-y-6">
              {/* Change Admin Password */}
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-pink-200 shadow-sm space-y-4">
                <h3 className="font-extrabold text-base text-gray-900 flex items-center gap-2">
                  <Lock size={18} className="text-purple-600" />
                  <span>Update Admin Password</span>
                </h3>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                    New Admin Password
                  </label>
                  <input
                    type="password"
                    placeholder="Enter new password..."
                    value={newAdminPass}
                    onChange={(e) => setNewAdminPass(e.target.value)}
                    className="w-full px-4 py-2 text-sm bg-pink-50/50 border border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-400"
                  />
                </div>

                <button
                  onClick={() => {
                    if (newAdminPass.length < 4) {
                      alert("Password must be at least 4 characters.");
                      return;
                    }
                    changeAdminPassword(newAdminPass);
                    setNewAdminPass("");
                  }}
                  className="px-5 py-2.5 bg-purple-700 hover:bg-purple-800 text-white font-bold rounded-xl text-xs sm:text-sm transition"
                >
                  Update Admin Password
                </button>
              </div>

              {/* Reset to Factory Defaults */}
              <div className="bg-rose-50/70 p-6 sm:p-8 rounded-3xl border border-rose-200 space-y-3">
                <h3 className="font-extrabold text-base text-rose-900 flex items-center gap-2">
                  <AlertTriangle size={18} className="text-rose-600" />
                  <span>Factory Reset Data</span>
                </h3>

                <p className="text-xs text-rose-800 leading-relaxed">
                  Reset all products, categories, coupons, and phone numbers back to initial defaults.
                </p>

                <button
                  onClick={() => {
                    if (confirm("Are you sure you want to reset all store data to factory defaults?")) {
                      resetToFactoryDefaults();
                    }
                  }}
                  className="px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 transition"
                >
                  <RefreshCw size={14} />
                  <span>Reset All Data to Defaults</span>
                </button>
              </div>
            </div>

          </div>
        )}

      </div>

      {/* ================= MODAL: ADD / EDIT PRODUCT ================= */}
      {isProductModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-2xl w-full border border-pink-200 shadow-2xl my-8 max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-center justify-between border-b border-pink-100 pb-4 mb-6">
              <h3 className="text-lg font-extrabold text-gray-900">
                {editingProductId ? "Edit Product Details" : "Add New Fancy Product"}
              </h3>
              <button
                onClick={() => setIsProductModalOpen(false)}
                className="p-2 text-gray-400 hover:text-gray-700 rounded-full"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4 text-xs sm:text-sm">
              <div>
                <label className="block font-bold text-gray-700 mb-1">Product Title</label>
                <input
                  type="text"
                  value={productForm.name}
                  onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                  placeholder="e.g. Royal Antique Bridal Gold Necklace"
                  className="w-full px-4 py-2 border border-pink-200 rounded-xl"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">Category</label>
                  <select
                    value={productForm.category}
                    onChange={(e) => {
                      const selCat = categories.find((c) => c.id === e.target.value);
                      setProductForm({
                        ...productForm,
                        category: e.target.value,
                        categoryLabel: selCat ? selCat.label : e.target.value,
                      });
                    }}
                    className="w-full px-4 py-2 border border-pink-200 rounded-xl bg-white font-semibold"
                  >
                    {categories
                      .filter((c) => c.id !== "all")
                      .map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.label}
                        </option>
                      ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">Badge Tag</label>
                  <input
                    type="text"
                    value={productForm.badge || ""}
                    onChange={(e) => setProductForm({ ...productForm, badge: e.target.value })}
                    placeholder="Bestseller / Hot / New / 20% OFF"
                    className="w-full px-4 py-2 border border-pink-200 rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">Selling Price (₹)</label>
                  <input
                    type="number"
                    value={productForm.price}
                    onChange={(e) =>
                      setProductForm({ ...productForm, price: Number(e.target.value) })
                    }
                    className="w-full px-4 py-2 border border-pink-200 rounded-xl font-bold text-pink-600"
                    required
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">Original MRP Price (₹)</label>
                  <input
                    type="number"
                    value={productForm.originalPrice}
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        originalPrice: Number(e.target.value),
                      })
                    }
                    className="w-full px-4 py-2 border border-pink-200 rounded-xl text-gray-500"
                    required
                  />
                </div>
              </div>

              {/* Image Selection */}
              <div>
                <label className="block font-bold text-gray-700 mb-1">
                  Product Image (Preset or Path)
                </label>
                <input
                  type="text"
                  value={productForm.image}
                  onChange={(e) =>
                    setProductForm({
                      ...productForm,
                      image: e.target.value,
                      gallery: [e.target.value],
                    })
                  }
                  className="w-full px-4 py-2 border border-pink-200 rounded-xl font-mono text-xs mb-2"
                />

                <span className="text-[11px] text-gray-500 block mb-1">
                  Or pick from high-res store assets:
                </span>
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {IMAGE_PRESETS.map((img) => (
                    <button
                      type="button"
                      key={img}
                      onClick={() =>
                        setProductForm({
                          ...productForm,
                          image: img,
                          gallery: [img],
                        })
                      }
                      className={`relative w-12 h-12 rounded-lg border-2 shrink-0 overflow-hidden bg-pink-50 ${
                        productForm.image === img
                          ? "border-pink-600 scale-105 shadow-md"
                          : "border-gray-200"
                      }`}
                    >
                      <Image src={img} alt="preset" fill className="object-contain p-0.5" />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">Description</label>
                <textarea
                  rows={3}
                  value={productForm.description}
                  onChange={(e) =>
                    setProductForm({ ...productForm, description: e.target.value })
                  }
                  placeholder="Detailed description of materials, occasion, craftsmanship..."
                  className="w-full px-4 py-2 border border-pink-200 rounded-xl"
                  required
                />
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="inStockCheck"
                  checked={productForm.inStock}
                  onChange={(e) =>
                    setProductForm({ ...productForm, inStock: e.target.checked })
                  }
                  className="w-4 h-4 text-pink-600 rounded"
                />
                <label htmlFor="inStockCheck" className="font-bold text-gray-700">
                  Item is currently in stock at Kovilpatti store
                </label>
              </div>

              <div className="pt-4 border-t border-pink-100 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsProductModalOpen(false)}
                  className="px-5 py-2.5 border border-gray-300 rounded-xl text-gray-700 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-pink-600 hover:bg-pink-700 text-white font-bold rounded-xl shadow-md"
                >
                  Save Product
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

      {/* ================= MODAL: ADD CATEGORY ================= */}
      {isCategoryModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full border border-pink-200 shadow-2xl">
            <h3 className="text-base font-extrabold text-gray-900 mb-4">
              Add New Product Category
            </h3>

            <div className="space-y-4 text-xs sm:text-sm">
              <div>
                <label className="block font-bold text-gray-700 mb-1">
                  Category Identifier (slug, lowercase)
                </label>
                <input
                  type="text"
                  placeholder="e.g. anklets"
                  value={categoryForm.id}
                  onChange={(e) =>
                    setCategoryForm({
                      ...categoryForm,
                      id: e.target.value.toLowerCase().replace(/\s+/g, "-"),
                    })
                  }
                  className="w-full px-4 py-2 border border-pink-200 rounded-xl"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">
                  Category Display Title
                </label>
                <input
                  type="text"
                  placeholder="e.g. Silver Anklets &amp; Toe Rings"
                  value={categoryForm.label}
                  onChange={(e) =>
                    setCategoryForm({ ...categoryForm, label: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-pink-200 rounded-xl"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  onClick={() => setIsCategoryModalOpen(false)}
                  className="px-4 py-2 border rounded-xl font-bold"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    if (!categoryForm.id || !categoryForm.label) return;
                    addCategory(categoryForm);
                    setCategoryForm({ id: "", label: "", icon: "Sparkles" });
                    setIsCategoryModalOpen(false);
                  }}
                  className="px-5 py-2 bg-pink-600 hover:bg-pink-700 text-white font-bold rounded-xl"
                >
                  Add Category
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= MODAL: ADD DISCOUNT COUPON ================= */}
      {isDiscountModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full border border-pink-200 shadow-2xl">
            <h3 className="text-base font-extrabold text-gray-900 mb-4">
              Create New Discount Offer
            </h3>

            <div className="space-y-4 text-xs sm:text-sm">
              <div>
                <label className="block font-bold text-gray-700 mb-1">Coupon Code</label>
                <input
                  type="text"
                  placeholder="e.g. DIWALI25"
                  value={discountForm.code}
                  onChange={(e) =>
                    setDiscountForm({
                      ...discountForm,
                      code: e.target.value.toUpperCase().replace(/\s+/g, ""),
                    })
                  }
                  className="w-full px-4 py-2 border border-pink-200 rounded-xl font-black uppercase text-pink-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">Discount %</label>
                  <input
                    type="number"
                    value={discountForm.discountPercent}
                    onChange={(e) =>
                      setDiscountForm({
                        ...discountForm,
                        discountPercent: Number(e.target.value),
                      })
                    }
                    className="w-full px-4 py-2 border border-pink-200 rounded-xl font-bold"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">Min Order (₹)</label>
                  <input
                    type="number"
                    value={discountForm.minOrder}
                    onChange={(e) =>
                      setDiscountForm({
                        ...discountForm,
                        minOrder: Number(e.target.value),
                      })
                    }
                    className="w-full px-4 py-2 border border-pink-200 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">Description</label>
                <input
                  type="text"
                  placeholder="e.g. Special Festival discount on bridal sets"
                  value={discountForm.description}
                  onChange={(e) =>
                    setDiscountForm({ ...discountForm, description: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-pink-200 rounded-xl"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  onClick={() => setIsDiscountModalOpen(false)}
                  className="px-4 py-2 border rounded-xl font-bold"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    if (!discountForm.code) return;
                    addDiscount(discountForm);
                    setDiscountForm({
                      code: "",
                      discountPercent: 15,
                      minOrder: 499,
                      description: "",
                      active: true,
                    });
                    setIsDiscountModalOpen(false);
                  }}
                  className="px-5 py-2 bg-pink-600 hover:bg-pink-700 text-white font-bold rounded-xl"
                >
                  Save Coupon
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
