"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Product, PRODUCTS_DATA } from "../data/products";

export interface CartItem extends Product {
  quantity: number;
  selectedColor?: string;
}

export interface FlyingItem {
  id: string;
  startX: number;
  startY: number;
  targetX: number;
  targetY: number;
  image: string;
}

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
  cart: CartItem[];
  wishlist: string[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isWishlistOpen: boolean;
  setIsWishlistOpen: (open: boolean) => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;
  addToCart: (product: Product, event?: React.MouseEvent, selectedColor?: string) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, delta: number) => void;
  toggleWishlist: (productId: string, event?: React.MouseEvent) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
  flyingItems: FlyingItem[];
  heartBursts: HeartBurst[];
  toasts: ToastMessage[];
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean | ((prev: boolean) => boolean)) => void;
  playSparkleSound: () => void;
  playAddSound: () => void;
  showIntroLoader: boolean;
  replayIntro: () => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [flyingItems, setFlyingItems] = useState<FlyingItem[]>([]);
  const [heartBursts, setHeartBursts] = useState<HeartBurst[]>([]);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showIntroLoader, setShowIntroLoader] = useState(true);

  // Load persisted state from localStorage on client mount
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("sfs_cart");
      if (savedCart) setCart(JSON.parse(savedCart));

      const savedWishlist = localStorage.getItem("sfs_wishlist");
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));

      const soundPref = localStorage.getItem("sfs_sound");
      if (soundPref !== null) setSoundEnabled(soundPref === "true");
    } catch {
      // Ignore storage errors in private browsing
    }
  }, []);

  // Save cart changes
  useEffect(() => {
    try {
      localStorage.setItem("sfs_cart", JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  // Save wishlist changes
  useEffect(() => {
    try {
      localStorage.setItem("sfs_wishlist", JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist]);

  // Save sound preference
  useEffect(() => {
    try {
      localStorage.setItem("sfs_sound", String(soundEnabled));
    } catch {
      // ignore
    }
  }, [soundEnabled]);

  const addToast = (text: string, icon = "✨") => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, text, icon }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  };

  // Synthesized web audio sounds - luxurious and zero external files needed!
  const playSparkleSound = () => {
    if (!soundEnabled || typeof window === "undefined") return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const notes = [587.33, 739.99, 880, 1174.66]; // D5, F#5, A5, D6 high bell chime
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
    } catch {
      // AudioContext might be blocked before first user gesture
    }
  };

  const playAddSound = () => {
    if (!soundEnabled || typeof window === "undefined") return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.18);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.28);
    } catch {
      // AudioContext blocked
    }
  };

  const addToCart = (product: Product, event?: React.MouseEvent, selectedColor?: string) => {
    playAddSound();

    // Trigger flying add-to-cart effect
    if (event && typeof window !== "undefined") {
      const buttonRect = (event.currentTarget as HTMLElement).getBoundingClientRect();
      const cartIcon = document.getElementById("header-cart-btn");
      const targetRect = cartIcon
        ? cartIcon.getBoundingClientRect()
        : { left: window.innerWidth - 60, top: 20, width: 40, height: 40 };

      const flyingId = Math.random().toString(36).substring(2, 9);
      const newFlying: FlyingItem = {
        id: flyingId,
        startX: buttonRect.left + buttonRect.width / 2,
        startY: buttonRect.top + buttonRect.height / 2,
        targetX: targetRect.left + targetRect.width / 2,
        targetY: targetRect.top + targetRect.height / 2,
        image: product.image,
      };

      setFlyingItems((prev) => [...prev, newFlying]);

      setTimeout(() => {
        setFlyingItems((prev) => prev.filter((item) => item.id !== flyingId));
        // Pulse cart icon on arrival
        const cartEl = document.getElementById("header-cart-btn");
        if (cartEl) {
          cartEl.classList.add("scale-125", "rotate-12", "text-pink-500");
          setTimeout(() => {
            cartEl.classList.remove("scale-125", "rotate-12", "text-pink-500");
          }, 350);
        }
      }, 750);
    }

    setCart((prevCart) => {
      const existing = prevCart.find(
        (item) => item.id === product.id && item.selectedColor === selectedColor
      );
      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id && item.selectedColor === selectedColor
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prevCart,
        {
          ...product,
          quantity: 1,
          selectedColor: selectedColor || (product.colorVariants ? product.colorVariants[0] : undefined),
        },
      ];
    });

    addToast(`Added "${product.name.slice(0, 24)}..." to Cart! 🛍️`, "💖");
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
    addToast("Item removed from cart", "🗑️");
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const clearCart = () => {
    setCart([]);
  };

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
      const prod = PRODUCTS_DATA.find((p) => p.id === productId);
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

  const cartTotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const replayIntro = () => {
    setShowIntroLoader(true);
  };

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        isCartOpen,
        setIsCartOpen,
        isWishlistOpen,
        setIsWishlistOpen,
        quickViewProduct,
        setQuickViewProduct,
        addToCart,
        removeFromCart,
        updateQuantity,
        toggleWishlist,
        clearCart,
        cartTotal,
        cartCount,
        flyingItems,
        heartBursts,
        toasts,
        soundEnabled,
        setSoundEnabled,
        playSparkleSound,
        playAddSound,
        showIntroLoader,
        replayIntro,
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
