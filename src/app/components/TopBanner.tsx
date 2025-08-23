"use client";

import { useState, useEffect } from "react";

const messages = [
  "🎉 Big Sale! Flat 50% OFF on selected items",
  "🛍️ Free shipping on orders above ₹999",
  "🔥 Limited time offer – Hurry up!",
  "Free sweets for everyone"
];

export default function TopBanner() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % messages.length);
    }, 5000); // change every 3s
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed w-full bg-darkblue text-white  text-center 
    py-3 overflow-hidden  z-[60] border-b-2 border-darkblue" >
      <p
        key={index}
        className="animate-fade transition-opacity duration-5000 text-shadow-glowgold font-small "
      >
        {messages[index]}
      </p>
    </div>
  );
}
