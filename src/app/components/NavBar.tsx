"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react"; // hamburger icons
import TopBanner from "./TopBanner";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const messages = [
    "🎉 Big Sale! Flat 50% OFF on selected items",
    "🛍️ Free shipping on orders above ₹999",
    "🔥 Limited time offer – Hurry up!",
    "Free sweets for everyone"
  ];

    const [index, setIndex] = useState(0);
  
    useEffect(() => {
      const timer = setInterval(() => {
        setIndex((prev) => (prev + 1) % messages.length);
      }, 5000); // change every 3s
      return () => clearInterval(timer);
    }, []);

  return (
    <>
    
     <div className="fixed w-full bg-darkblue text-white  text-center 
    py-3 overflow-hidden   border-b-2 border-darkblue" >
      <p
        key={index}
        className="animate-fade transition-opacity duration-5000 text-shadow-glowgold font-small "
      >
        {messages[index]}
      </p>
    </div>
    <nav className="bg-babypink  fixed  w-full z-50 ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
  <div className="relative w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full  overflow-hidden">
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
          <div className="hidden md:flex space-x-15 px-15">
            <Link href="/" className="hover:text-darkblue transition text-black"><b>Home</b></Link>
            <Link href="/about" className="hover:text-darkblue transition text-black"><b>About</b></Link>
            <Link href="/services" className="hover:text-darkblue transition text-black"><b>Services</b></Link>
            <Link href="/contact" className="hover:text-darkblue transition text-black"><b>Contact</b></Link>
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
          <Link href="/" className="block hover:text-darkblue text-black">Home</Link>
          <Link href="#about" className="block hover:text-darkblue text-black">About</Link>
          <Link href="#services" className="block hover:text-darkblue text-black">Services</Link>
          
        </div>
      )}
    </nav>
     
    
    </>
   
  );
}
