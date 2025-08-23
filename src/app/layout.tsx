import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../app/globals.css";
import Header from "./components/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SelviFancyStore-Kovilpatti",
  description: "Web application for selvi fancy store kvp",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      
      <body
        // className={`${geistSans.variable} ${geistMono.variable} antialiased` }
        className="bg-[#f7d7e7]"
      >
        
        {/* <TopBanner/>   
        <Navbar /> */}
        <Header/>
        {children}
        
      </body>
    </html>
  );
}
