"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const images = [
  "/sfsimg1.png",
  "/sfsimg2.png",
  "/sfsimg3.png",
  "/sfsimg4.png",
  "/sfsimg5.png",
  "/mkp1.png",
  "/mkp2.png",
  "/sfsimg6.png", 
  "/sfsimg7.png",
  "/sfsimg8.png",
  "/sfsimg9.png",
  "/sfsimg10.png",
  "/sfsimg11.jpg",
  "/sfsimg12.png",
  "/sfsimg13.png",
  "/sfsimg14.png",
  "/sfsimg15.png"
  // add as many as you want
];

export default function MainBanner() {
  const [index, setIndex] = useState(0);

  // auto-change image every 5s
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);
const texts = [
    "Welcome to Sree Selvi Fancy Store",
    "Discover Beautiful Fancy Collections",
    "Shop the Latest Trends Here",
  ];

  const typingSpeed = 100;   // ms per character while typing
  const deletingSpeed = 50;  // ms per character while deleting
  const pauseAtEnd = 1500;   // pause when a phrase finishes

  const [textIndex, setTextIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const full = texts[textIndex];

    // Finished typing: pause, then start deleting
    if (!isDeleting && displayed === full) {
      const t = setTimeout(() => setIsDeleting(true), pauseAtEnd);
      return () => clearTimeout(t);
    }

    // Finished deleting: move to next phrase and start typing
    if (isDeleting && displayed === "") {
      setIsDeleting(false);
      setTextIndex((i) => (i + 1) % texts.length);
      return; // wait for next effect to schedule typing
    }

    // Compute next frame
    const next = isDeleting
      ? full.slice(0, Math.max(0, displayed.length - 1))
      : full.slice(0, displayed.length + 1);

    const delay = isDeleting ? deletingSpeed : typingSpeed;
    const t = setTimeout(() => setDisplayed(next), delay);

    return () => clearTimeout(t);
  }, [displayed, isDeleting, textIndex, texts]);

  

  return (
    <section className="w-full bg-babypink text-darkpurple pt-60 md:pt-40 pb-12">
         
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 items-center gap-10 px-6">
        
        {/* === Left: Text === */}
        <div className="space-y-6 text-center md:text-left">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-darkblue leading-tight">
             {displayed}
             <span className="inline-block w-[1ch] animate-blink">|</span>
          </h1>

          <p className="text-base sm:text-lg text-darkblue max-w-md mx-auto md:mx-0">
            Discover trendy fancy items, bold accessories, and exclusive deals.
            Shop now and shine with confidence.
          </p>

          <div className="flex flex-col sm:flex-row items-center md:items-start justify-center md:justify-start gap-4">
            <button className="bg-darkblue hover:bg-pink-600 text-babypink px-6 py-3 rounded-lg font-semibold transition w-full sm:w-auto">
              Exciting offers building in progress....
            </button>
            {/* <button className="border border-darkblue text-darkblue px-6 py-3 rounded-lg font-semibold hover:bg-hotpink hover:text-white transition w-full sm:w-auto">
              Learn more
            </button> */}
          </div>
        </div>

        {/* === Right: Image Slideshow === */}
        <div className="flex justify-center md:justify-end">
          <div className="relative w-full max-w-lg aspect-square rounded-2xl overflow-hidden">
            {images.map((src, i) => (
              <Image
                key={i}
                src={src}
                alt={`Image_ ${i}`}
                fill
                className={`absolute inset-0 object-cover rounded-2xl transition-opacity duration-1000 ease-in-out ${
                  i === index ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
