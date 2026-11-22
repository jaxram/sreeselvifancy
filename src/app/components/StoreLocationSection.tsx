"use client";

import React from "react";
import { MapPin, Phone, Clock, Navigation, MessageCircle, Sparkles } from "lucide-react";

export default function StoreLocationSection() {
  return (
    <section id="contact" className="py-20 relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 bg-pink-100 border border-pink-300 text-pink-700 px-3.5 py-1 rounded-full text-xs font-bold mb-3 shadow-sm">
          <MapPin size={14} className="text-pink-600" />
          <span>VISIT OUR PHYSICAL STORE</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
          Visit Us in Kovilpatti
        </h2>

        <p className="mt-3 text-sm sm:text-base text-gray-600 leading-relaxed">
          Step into our store for a personalized shopping experience, bridal trials,
          and immediate gift packaging.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left: Contact & Details (6 cols) */}
        <div className="lg:col-span-6 bg-white/90 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-pink-200/80 shadow-xl flex flex-col justify-between space-y-6">
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-pink-500 to-rose-600 text-white flex items-center justify-center shrink-0 shadow-md">
                <MapPin size={22} />
              </div>
              <div>
                <h4 className="font-extrabold text-gray-900 text-base">Store Address</h4>
                <p className="text-sm text-gray-700 mt-1 leading-relaxed">
                  <strong>Rammayya Complex</strong>, Krishnan Kovil Street, <br />
                  Kovilpatti, Tamil Nadu – 628501
                </p>
                <span className="text-xs text-pink-600 font-semibold mt-1 inline-block">
                  (Near Krishnan Kovil &amp; Central Market)
                </span>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 text-white flex items-center justify-center shrink-0 shadow-md">
                <Clock size={22} />
              </div>
              <div>
                <h4 className="font-extrabold text-gray-900 text-base">Opening Hours</h4>
                <p className="text-sm text-gray-700 mt-1">
                  Monday – Sunday: <strong className="text-pink-700">9:00 AM – 9:30 PM</strong>
                </p>
                <p className="text-xs text-emerald-600 font-semibold mt-0.5">
                  Open all 7 days for bridal &amp; festive shopping!
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-600 to-blue-600 text-white flex items-center justify-center shrink-0 shadow-md">
                <Phone size={22} />
              </div>
              <div>
                <h4 className="font-extrabold text-gray-900 text-base">Direct Contact &amp; Orders</h4>
                <div className="flex flex-wrap gap-3 mt-1.5 text-sm font-bold text-gray-800">
                  <a
                    href="tel:+919380917376"
                    className="hover:text-pink-600 transition flex items-center gap-1 text-pink-700"
                  >
                    📞 +91 9380917376
                  </a>
                  <a
                    href="tel:+917397581665"
                    className="hover:text-pink-600 transition flex items-center gap-1 text-pink-700"
                  >
                    📞 +91 7397581665
                  </a>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  ✉️ <a href="mailto:sreeselvifancy@gmail.com" className="hover:underline">sreeselvifancy@gmail.com</a>
                </p>
              </div>
            </div>
          </div>

          {/* Quick Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-6 border-t border-pink-100">
            <a
              href="https://wa.me/919380917376?text=Hi%20Sree%20Selvi%20Fancy%20Store!%20I%20am%20visiting%20your%20store%20in%20Kovilpatti."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full"
            >
              <button className="w-full py-3 px-4 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md transition active:scale-95">
                <MessageCircle size={16} />
                <span>Chat on WhatsApp</span>
              </button>
            </a>

            <a
              href="https://maps.google.com/?q=Rammayya+Complex+Krishnan+Kovil+Street+Kovilpatti"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full"
            >
              <button className="w-full py-3 px-4 rounded-full bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-700 hover:to-rose-700 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md transition active:scale-95">
                <Navigation size={16} />
                <span>Get Google Maps Directions</span>
              </button>
            </a>
          </div>
        </div>

        {/* Right: Kovilpatti Interactive Map Card (6 cols) */}
        <div className="lg:col-span-6 bg-gradient-to-br from-pink-100 via-rose-50 to-pink-200 rounded-3xl p-6 sm:p-8 border border-pink-300 shadow-xl flex flex-col justify-between relative overflow-hidden">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-widest text-pink-700">
                Kovilpatti City Center
              </span>
              <span className="flex items-center gap-1 text-[11px] font-bold text-pink-700 bg-white/80 px-2.5 py-1 rounded-full shadow-sm">
                <Sparkles size={12} className="text-amber-500" />
                <span>Central Landmark</span>
              </span>
            </div>

            <h3 className="text-2xl font-extrabold text-gray-900">
              Easy to Reach, Located In The Heart of Town
            </h3>

            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
              Our store is centrally situated in <strong>Krishnan Kovil Street</strong> inside the well-known
              <strong> Rammayya Complex</strong>. Convenient bike &amp; car parking is available right in front of the complex.
            </p>

            {/* Visual Map Representation */}
            <div className="relative w-full h-52 rounded-2xl overflow-hidden border-2 border-white shadow-inner bg-slate-900 flex flex-col items-center justify-center p-4 text-center text-white">
              <div className="absolute inset-0 bg-cover bg-center opacity-40" style={{ backgroundImage: "url('/sfslogo.jpg')" }} />
              
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-pink-600 text-white flex items-center justify-center shadow-lg animate-bounce mb-2">
                  <MapPin size={24} />
                </div>
                <h4 className="font-bold text-sm tracking-wide">
                  Sree Selvi Fancy Store
                </h4>
                <p className="text-xs text-pink-200">
                  Rammayya Complex, Krishnan Kovil St, Kovilpatti
                </p>
                <a
                  href="https://maps.google.com/?q=Rammayya+Complex+Krishnan+Kovil+Street+Kovilpatti"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 text-xs bg-white text-pink-700 font-extrabold px-4 py-1.5 rounded-full shadow-md hover:bg-pink-50 transition"
                >
                  Open in Google Maps →
                </a>
              </div>
            </div>
          </div>

          <div className="pt-4 flex items-center justify-between text-xs text-gray-600">
            <span>✨ Air-conditioned showroom</span>
            <span>💳 UPI / Cash / Cards Accepted</span>
          </div>
        </div>

      </div>
    </section>
  );
}
