"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-babypink text-black">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 text-center md:text-left">
        
        {/* Brand Info */}
        <div>
          <h2 className="text-xl font-bold text-darkblue">Sree Selvi Fancy</h2>
          <p className="mt-2 text-sm">
            <b>Your one-stop store for fancy items, bold accessories, 
                <br/>and elegant collections.</b>
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-darkblue">Quick Links</h3>
          <ul className="mt-2 space-y-1">
            <li><Link href="/" className="hover:text-babypurple transition">Home</Link></li>
            <li><Link href="#about" className="hover:text-babypurple transition">About</Link></li>
            <li><Link href="#services" className="hover:text-babypurple transition">Services</Link></li>
            
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold text-darkblue">Contact Us</h3>
          <ul className="mt-2 space-y-1 text-sm">
            <b><li>📍 Rammayya Complex,Krishnan Kovil street,<br></br>
            Kovilpatti, Tamil Nadu</li></b>
            <b><li>📞 +91 9380917376</li></b>
            <b><li>📞 +91 7397581665</li></b>
            <b><li>✉️ sreeselvifancy@gmail.com</li></b>
          </ul>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="bg-darkblue text-white text-center py-3 text-sm border-t border-[#ff69b4]">
        © 2025 sreeselvifancykvp. All rights reserved.
      </div>
    </footer>
  );
}
