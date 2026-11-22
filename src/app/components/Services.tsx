"use client";

import React from "react";
import { Crown, Sparkles, Gift, Flower2, Truck, Users, ArrowUpRight, MessageCircle } from "lucide-react";

const SERVICES_LIST = [
  {
    icon: Crown,
    title: "Bridal Jewellery Styling & Sets",
    desc: "Complete bridal chokers, harams, maang tikkas, and bangles matched to your wedding saree or lehenga.",
    badge: "Most Popular",
    color: "from-pink-500 to-rose-600",
  },
  {
    icon: Sparkles,
    title: "Bridal Makeover & Vanity Combos",
    desc: "Waterproof HD makeup sets, 16-hr lipsticks, eye shadow palettes, and curated kits for brides and bridesmaids.",
    badge: "Glamour",
    color: "from-purple-500 to-indigo-600",
  },
  {
    icon: Gift,
    title: "Customized Gift Hampers & Packaging",
    desc: "Artisanal gift wrapping with satin ribbons, personalized greetings, and keepsake boxes for birthdays & anniversaries.",
    badge: "Bespoke",
    color: "from-rose-500 to-pink-600",
  },
  {
    icon: Flower2,
    title: "Traditional Hair & Temple Ornaments",
    desc: "Exquisite bridal jada, pearl pins, floral hair gajra, and traditional Kovilpatti festival jewellery.",
    badge: "Heritage",
    color: "from-amber-500 to-orange-600",
  },
  {
    icon: Users,
    title: "Bulk Return Gifts for Weddings",
    desc: "Wholesale packages of designer potli bags, bangles, kumkum boxes, and fancy keepsakes for your guests.",
    badge: "Event Special",
    color: "from-emerald-500 to-teal-600",
  },
  {
    icon: Truck,
    title: "Fast Local Delivery in Kovilpatti",
    desc: "Same-day doorstep delivery within Kovilpatti and safe courier shipping to all nearby towns in Tamil Nadu.",
    badge: "Fast & Safe",
    color: "from-cyan-500 to-blue-600",
  },
];

export default function Services() {
  const handleInquiry = (serviceName: string) => {
    const text = encodeURIComponent(
      `Hello Sree Selvi Fancy Store! I would like to inquire about your service: "${serviceName}". Please share details and pricing.`
    );
    window.open(`https://wa.me/919380917376?text=${text}`, "_blank");
  };

  return (
    <section id="services" className="py-20 relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 bg-pink-100 border border-pink-300 text-pink-700 px-3.5 py-1 rounded-full text-xs font-bold mb-3 shadow-sm">
          <Sparkles size={14} className="text-amber-500 animate-spin" style={{ animationDuration: "6s" }} />
          <span>CELEBRATING YOUR SPECIAL MOMENTS</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
          Our Special Store Services
        </h2>

        <p className="mt-3 text-sm sm:text-base text-gray-600 leading-relaxed">
          From full bridal trousseau matchmaking to customized celebration hampers and wedding return gifts,
          we make every special moment in your life unforgettable.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SERVICES_LIST.map((srv, idx) => {
          const Icon = srv.icon;
          return (
            <div
              key={idx}
              className="group relative bg-white/90 backdrop-blur-md rounded-3xl p-6 sm:p-7 border border-pink-200/80 shadow-md hover:shadow-xl hover:shadow-pink-500/20 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
            >
              <div>
                {/* Top Badge & Icon */}
                <div className="flex items-center justify-between mb-5">
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${srv.color} text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon size={26} />
                  </div>

                  <span className="text-[11px] font-extrabold text-pink-700 bg-pink-100/80 px-2.5 py-1 rounded-full border border-pink-200">
                    {srv.badge}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-gray-900 group-hover:text-pink-600 transition mb-2">
                  {srv.title}
                </h3>

                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {srv.desc}
                </p>
              </div>

              {/* Inquiry Action */}
              <div className="pt-5 mt-4 border-t border-pink-100 flex items-center justify-between">
                <button
                  onClick={() => handleInquiry(srv.title)}
                  className="text-xs font-bold text-pink-600 hover:text-pink-800 transition flex items-center gap-1.5"
                >
                  <MessageCircle size={14} className="text-emerald-500" />
                  <span>WhatsApp Inquiry</span>
                </button>

                <div className="w-8 h-8 rounded-full bg-pink-50 group-hover:bg-pink-600 group-hover:text-white text-pink-600 flex items-center justify-center transition-all duration-300 shadow-sm">
                  <ArrowUpRight size={16} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Special Banner at bottom of Services */}
      <div className="mt-14 bg-gradient-to-r from-pink-600 via-rose-500 to-purple-600 rounded-3xl p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <span className="text-xs font-bold tracking-wider uppercase text-pink-200">
            Planning a Wedding or Function in Kovilpatti?
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold">
            Get Custom Bridal Packages with Special Discounts
          </h3>
          <p className="text-xs sm:text-sm text-pink-100 max-w-xl">
            Visit our store at Rammayya Complex or connect with our styling consultant on WhatsApp
            to view exclusive collections not listed online.
          </p>
        </div>

        <button
          onClick={() => {
            const text = encodeURIComponent(
              "Hi Sree Selvi Fancy Store! I would like to book a bridal consultation or bulk event gifts inquiry."
            );
            window.open(`https://wa.me/919380917376?text=${text}`, "_blank");
          }}
          className="shrink-0 bg-white text-pink-700 hover:bg-pink-50 font-bold px-6 py-3 rounded-full text-xs sm:text-sm shadow-md transition active:scale-95"
        >
          Book Consultation on WhatsApp
        </button>
      </div>
    </section>
  );
}
