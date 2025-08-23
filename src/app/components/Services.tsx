"use client";
import Image from "next/image";

export default function Services() {
  return (
    <section
      id="services"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
    >
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-darkblue text-center mb-10">
        Our Services
      </h2>

      <div className="flex flex-col md:flex-row items-center justify-center gap-10">
        
        {/* Left Side - Text */}
        <div className="flex-1 text-center md:text-left">
          <p className="text-lg sm:text-xl md:text-2xl text-darkblue font-medium mb-4">
            Coming Soon.....
          </p>
          <p className="text-base sm:text-lg md:text-xl text-black leading-relaxed">
            We’re working hard to bring you exciting new services to make every 
            celebration more special. Stay tuned for updates!
          </p>
        </div>

        {/* Right Side - Image */}
        <div className="flex-1 flex justify-center">
          <div className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80">
            <Image
              src="/comingsoon.png" // place your image in /public
              alt="Coming Soon"
              fill
              className="object-contain rounded-full border-4 border-blue-500"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
