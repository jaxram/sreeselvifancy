"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import {
  Product,
  PRODUCTS_DATA,
  CategoryItem,
  INITIAL_CATEGORIES,
  DiscountCoupon,
  INITIAL_DISCOUNTS,
  StoreSettings,
  INITIAL_SETTINGS,
  PROMO_MESSAGES,
} from "../data/products";

export interface HeartBurst {
  id: string;
  x: number;
  y: number;
}

interface ToastMessage {
  id: string;
  text: string;
  icon?: string;
}

interface StoreContextType {
  // Products Management
  products: Product[];
  addProduct: (product: Omit<Product, "id">) => void;
  updateProduct: (id: string, updated: Partial<Product>) => void;
  deleteProduct: (id: string) => void;

  // Categories Management
  categories: CategoryItem[];
  addCategory: (category: CategoryItem) => void;
  updateCategory: (id: string, updated: Partial<CategoryItem>) => void;
  deleteCategory: (id: string) => void;

  // Discounts Management
  discounts: DiscountCoupon[];
  addDiscount: (discount: Omit<DiscountCoupon, "id">) => void;
  updateDiscount: (id: string, updated: Partial<DiscountCoupon>) => void;
  deleteDiscount: (id: string) => void;

  // Promotional Banners Management
  promoMessages: string[];
  addPromoMessage: (message: string) => void;
  deletePromoMessage: (index: number) => void;
  updatePromoMessages: (messages: string[]) => void;

  // Store Settings
  storeSettings: StoreSettings;
  updateStoreSettings: (settings: Partial<StoreSettings>) => void;

  // Wishlist
  wishlist: string[];
  isWishlistOpen: boolean;
  setIsWishlistOpen: (open: boolean) => void;
  toggleWishlist: (productId: string, event?: React.MouseEvent) => void;
  clearWishlist: () => void;

  // Direct Phone Call & WhatsApp Ordering
  callToOrder: (product?: Product) => void;
  whatsappOrder: (product?: Product, note?: string) => void;
  callToOrderWishlist: () => void;
  whatsappOrderWishlist: () => void;

  // Quick View
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;

  // Admin Authentication
  isAdminLoggedIn: boolean;
  adminLogin: (user: string, pass: string) => boolean;
  adminLogout: () => void;
  changeAdminPassword: (newPass: string) => void;

  // Utilities
  heartBursts: HeartBurst[];
  toasts: ToastMessage[];
  addToast: (text: string, icon?: string) => void;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean | ((prev: boolean) => boolean)) => void;
  playSparkleSound: () => void;
  showIntroLoader: boolean;
  replayIntro: () => void;
  resetToFactoryDefaults: () => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

// Default Admin Credentials
const DEFAULT_ADMIN_USER = "admin";
const DEFAULT_ADMIN_PASS = "selvifancy@admin";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  // State variables
  const [products, setProducts] = useState<Product[]>(PRODUCTS_DATA);
  const [categories, setCategories] = useState<CategoryItem[]>(INITIAL_CATEGORIES);
  const [discounts, setDiscounts] = useState<DiscountCoupon[]>(INITIAL_DISCOUNTS);
  const [promoMessages, setPromoMessages] = useState<string[]>(PROMO_MESSAGES);
  const [storeSettings, setStoreSettings] = useState<StoreSettings>(INITIAL_SETTINGS);

  const [wishlist, setWishlist] = useState<string[]>([]);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [adminPassword, setAdminPassword] = useState(DEFAULT_ADMIN_PASS);

  const [heartBursts, setHeartBursts] = useState<HeartBurst[]>([]);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showIntroLoader, setShowIntroLoader] = useState(true);

  // Load state from localStorage on client mount
  useEffect(() => {
    try {
      const savedProducts = localStorage.getItem("sfs_products");
      if (savedProducts) setProducts(JSON.parse(savedProducts));

      const savedCategories = localStorage.getItem("sfs_categories");
      if (savedCategories) setCategories(JSON.parse(savedCategories));

      const savedDiscounts = localStorage.getItem("sfs_discounts");
      if (savedDiscounts) setDiscounts(JSON.parse(savedDiscounts));

      const savedPromos = localStorage.getItem("sfs_promos");
      if (savedPromos) setPromoMessages(JSON.parse(savedPromos));

      const savedSettings = localStorage.getItem("sfs_settings");
      if (savedSettings) setStoreSettings(JSON.parse(savedSettings));

      const savedWishlist = localStorage.getItem("sfs_wishlist");
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));

      const savedAdminAuth = localStorage.getItem("sfs_admin_auth");
      if (savedAdminAuth === "true") setIsAdminLoggedIn(true);

      const savedAdminPass = localStorage.getItem("sfs_admin_pass");
      if (savedAdminPass) setAdminPassword(savedAdminPass);

      const soundPref = localStorage.getItem("sfs_sound");
      if (soundPref !== null) setSoundEnabled(soundPref === "true");
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, []);

  // Sync state changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem("sfs_products", JSON.stringify(products));
    } catch {}
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem("sfs_categories", JSON.stringify(categories));
    } catch {}
  }, [categories]);

  useEffect(() => {
    try {
      localStorage.setItem("sfs_discounts", JSON.stringify(discounts));
    } catch {}
  }, [discounts]);

  useEffect(() => {
    try {
      localStorage.setItem("sfs_promos", JSON.stringify(promoMessages));
    } catch {}
  }, [promoMessages]);

  useEffect(() => {
    try {
      localStorage.setItem("sfs_settings", JSON.stringify(storeSettings));
    } catch {}
  }, [storeSettings]);

  useEffect(() => {
    try {
      localStorage.setItem("sfs_wishlist", JSON.stringify(wishlist));
    } catch {}
  }, [wishlist]);

  const addToast = (text: string, icon = "✨") => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, text, icon }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  };

  const playSparkleSound = () => {
    if (!soundEnabled || typeof window === "undefined") return;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const notes = [587.33, 739.99, 880, 1174.66];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.05);
        gain.gain.setValueAtTime(0.06, ctx.currentTime + idx * 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.05 + 0.3);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.05);
        osc.stop(ctx.currentTime + idx * 0.05 + 0.35);
      });
    } catch {}
  };

  // Products CRUD
  const addProduct = (newProd: Omit<Product, "id">) => {
    const id = `sfs-${Date.now().toString().slice(-4)}`;
    const product: Product = { ...newProd, id };
    setProducts((prev) => [product, ...prev]);
    addToast(`Product "${product.name.slice(0, 20)}..." created!`, "✨");
  };

  const updateProduct = (id: string, updated: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updated } : p))
    );
    addToast("Product updated successfully", "✅");
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    addToast("Product deleted from store", "🗑️");
  };

  // Categories CRUD
  const addCategory = (cat: CategoryItem) => {
    setCategories((prev) => [...prev, cat]);
    addToast(`Category "${cat.label}" added!`, "🏷️");
  };

  const updateCategory = (id: string, updated: Partial<CategoryItem>) => {
    setCategories((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updated } : c))
    );
    addToast("Category updated", "✅");
  };

  const deleteCategory = (id: string) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
    addToast("Category removed", "🗑️");
  };

  // Discounts CRUD
  const addDiscount = (disc: Omit<DiscountCoupon, "id">) => {
    const id = `disc-${Date.now().toString().slice(-4)}`;
    const newCoupon: DiscountCoupon = { ...disc, id };
    setDiscounts((prev) => [...prev, newCoupon]);
    addToast(`Coupon "${disc.code}" added!`, "🎟️");
  };

  const updateDiscount = (id: string, updated: Partial<DiscountCoupon>) => {
    setDiscounts((prev) =>
      prev.map((d) => (d.id === id ? { ...d, ...updated } : d))
    );
    addToast("Coupon updated", "✅");
  };

  const deleteDiscount = (id: string) => {
    setDiscounts((prev) => prev.filter((d) => d.id !== id));
    addToast("Coupon removed", "🗑️");
  };

  // Promotional Messages CRUD
  const addPromoMessage = (message: string) => {
    setPromoMessages((prev) => [message, ...prev]);
    addToast("Promotional banner added!", "🎀");
  };

  const deletePromoMessage = (index: number) => {
    setPromoMessages((prev) => prev.filter((_, i) => i !== index));
    addToast("Banner removed", "🗑️");
  };

  const updatePromoMessages = (messages: string[]) => {
    setPromoMessages(messages);
    addToast("Banner list updated", "✅");
  };

  // Store Settings
  const updateStoreSettings = (settings: Partial<StoreSettings>) => {
    setStoreSettings((prev) => ({ ...prev, ...settings }));
    addToast("Store settings saved!", "⚙️");
  };

  // Wishlist Actions
  const toggleWishlist = (productId: string, event?: React.MouseEvent) => {
    playSparkleSound();

    if (event && typeof window !== "undefined") {
      const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
      const burstId = Math.random().toString(36).substring(2, 9);
      setHeartBursts((prev) => [
        ...prev,
        { id: burstId, x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 },
      ]);
      setTimeout(() => {
        setHeartBursts((prev) => prev.filter((h) => h.id !== burstId));
      }, 900);
    }

    setWishlist((prev) => {
      const exists = prev.includes(productId);
      const prod = products.find((p) => p.id === productId);
      const name = prod ? prod.name.slice(0, 20) : "Item";
      if (exists) {
        addToast(`Removed "${name}" from Wishlist`, "💔");
        return prev.filter((id) => id !== productId);
      } else {
        addToast(`Saved "${name}" to Wishlist! 💕`, "💖");
        return [...prev, productId];
      }
    });
  };

  const clearWishlist = () => {
    setWishlist([]);
    addToast("Wishlist cleared", "🗑️");
  };

  // Phone Call & WhatsApp Ordering
  const callToOrder = (product?: Product) => {
    const rawNumber = storeSettings.primaryPhone.replace(/[^0-9+]/g, "");
    addToast(
      product
        ? `Calling store for "${product.name.slice(0, 18)}...": ${storeSettings.primaryPhone}`
        : `Calling Sree Selvi Fancy Store: ${storeSettings.primaryPhone}...`,
      "📞"
    );
    window.location.href = `tel:${rawNumber}`;
  };

  const whatsappOrder = (product?: Product, note?: string) => {
    const rawNumber = storeSettings.primaryPhone.replace(/[^0-9]/g, "");
    let text = "";
    if (product) {
      text = encodeURIComponent(
        `*ORDER INQUIRY - SREE SELVI FANCY STORE*\n\n` +
          `Hello! I would like to order / inquire about:\n` +
          `• *Item:* ${product.name}\n` +
          `• *Price:* ₹${product.price} (Original: ₹${product.originalPrice})\n` +
          `• *Category:* ${product.categoryLabel}\n` +
          (note ? `• *Note/Variant:* ${note}\n\n` : `\n`) +
          `Please confirm availability and how I can collect/order this in Kovilpatti.`
      );
    } else {
      text = encodeURIComponent(
        `Hello Sree Selvi Fancy Store! I would like to place an order or inquire about your fancy collections.`
      );
    }
    window.open(`https://wa.me/${rawNumber}?text=${text}`, "_blank");
  };

  const callToOrderWishlist = () => {
    const rawNumber = storeSettings.primaryPhone.replace(/[^0-9+]/g, "");
    addToast(`Calling store to order ${wishlist.length} saved wishlist items...`, "📞");
    window.location.href = `tel:${rawNumber}`;
  };

  const whatsappOrderWishlist = () => {
    const rawNumber = storeSettings.primaryPhone.replace(/[^0-9]/g, "");
    const savedProducts = products.filter((p) => wishlist.includes(p.id));
    if (savedProducts.length === 0) {
      addToast("Your wishlist is empty!", "💕");
      return;
    }

    const itemsSummary = savedProducts
      .map((p, idx) => `${idx + 1}. ${p.name} - ₹${p.price}`)
      .join("\n");
    const total = savedProducts.reduce((acc, p) => acc + p.price, 0);

    const text = encodeURIComponent(
      `*WISHLIST ORDER INQUIRY - SREE SELVI FANCY STORE*\n\n` +
        `Hello! I have saved the following ${savedProducts.length} items to my wishlist and would like to order them:\n\n` +
        `${itemsSummary}\n\n` +
        `*Estimated Total: ₹${total}*\n\n` +
        `Please confirm availability at your Kovilpatti store.`
    );

    window.open(`https://wa.me/${rawNumber}?text=${text}`, "_blank");
  };

  // Admin Authentication
  const adminLogin = (user: string, pass: string): boolean => {
    if (user.trim() === DEFAULT_ADMIN_USER && pass.trim() === adminPassword) {
      setIsAdminLoggedIn(true);
      try {
        localStorage.setItem("sfs_admin_auth", "true");
      } catch {}
      addToast("Welcome back, Store Admin! 👑", "✨");
      return true;
    }
    addToast("Invalid admin username or password", "❌");
    return false;
  };

  const adminLogout = () => {
    setIsAdminLoggedIn(false);
    try {
      localStorage.removeItem("sfs_admin_auth");
    } catch {}
    addToast("Logged out of Admin Dashboard", "🔒");
  };

  const changeAdminPassword = (newPass: string) => {
    setAdminPassword(newPass);
    try {
      localStorage.setItem("sfs_admin_pass", newPass);
    } catch {}
    addToast("Admin password changed successfully!", "🔑");
  };

  const replayIntro = () => {
    setShowIntroLoader(true);
  };

  const resetToFactoryDefaults = () => {
    setProducts(PRODUCTS_DATA);
    setCategories(INITIAL_CATEGORIES);
    setDiscounts(INITIAL_DISCOUNTS);
    setPromoMessages(PROMO_MESSAGES);
    setStoreSettings(INITIAL_SETTINGS);
    setAdminPassword(DEFAULT_ADMIN_PASS);

    try {
      localStorage.removeItem("sfs_products");
      localStorage.removeItem("sfs_categories");
      localStorage.removeItem("sfs_discounts");
      localStorage.removeItem("sfs_promos");
      localStorage.removeItem("sfs_settings");
      localStorage.removeItem("sfs_admin_pass");
    } catch {}

    addToast("Store data reset to factory defaults!", "🔄");
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        categories,
        addCategory,
        updateCategory,
        deleteCategory,
        discounts,
        addDiscount,
        updateDiscount,
        deleteDiscount,
        promoMessages,
        addPromoMessage,
        deletePromoMessage,
        updatePromoMessages,
        storeSettings,
        updateStoreSettings,
        wishlist,
        isWishlistOpen,
        setIsWishlistOpen,
        toggleWishlist,
        clearWishlist,
        callToOrder,
        whatsappOrder,
        callToOrderWishlist,
        whatsappOrderWishlist,
        quickViewProduct,
        setQuickViewProduct,
        isAdminLoggedIn,
        adminLogin,
        adminLogout,
        changeAdminPassword,
        heartBursts,
        toasts,
        addToast,
        soundEnabled,
        setSoundEnabled,
        playSparkleSound,
        showIntroLoader,
        replayIntro,
        resetToFactoryDefaults,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return context;
}
