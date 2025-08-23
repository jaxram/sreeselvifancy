"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react"; // icons

const messages = [
  "🎉 Big Sale! Flat 5% OFF on selected items",
  "🔥 Limited time offer – Hurry up!",
  "🍬 Free chocolates for everyone",
];

export default function Header() {
  const [index, setIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % messages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="fixed top-0 w-full z-50">
      {/* 🔹 Top Banner */}
      <div className="bg-darkblue text-white text-center py-3 border-b-2 border-darkblue">
        <p
          key={index}
          className="animate-fade transition-opacity duration-5000 text-shadow-glowgold text-sm sm:text-base"
        >
          {messages[index]}
        </p>
      </div>

      {/* 🔹 Navbar */}
      <nav className="bg-babypink">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              <div className="relative w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full border-2 border-blue-500 overflow-hidden">
                <Image
                  src="/sfslogo.jpeg"
                  alt="Logo"
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 40px, (max-width: 768px) 56px, 64px"
                />
              </div>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-25">
              <Link href="/" className="hover:text-babypurple transition text-black">
                <b>Home</b>
              </Link>
              <Link href="#about" className="hover:text-babypurple transition text-black">
                <b>About</b>
              </Link>
              <Link href="#services" className="hover:text-babypurple transition text-black">
                <b>Services</b>
              </Link>
              
            </div>

            {/* Mobile Hamburger */}
            <div className="md:hidden text-black">
              <button onClick={() => setIsOpen(!isOpen)}>
                {isOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-babypink px-4 py-3 space-y-2">
            <Link href="/" className="block hover:text-glowgold text-black text-center">
              <b>Home</b>
            </Link>
            <Link href="#about" className="block hover:text-glowgold text-black text-center">
              <b>About</b>
            </Link>
            <Link href="#services" className="block hover:text-glowgold text-black text-center">
              <b>Services</b>
            </Link>
            
          </div>
        )}
      </nav>
    </header>
  );
}
