import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "./context/StoreContext";
import Header from "./components/Header";
import PageLoader from "./components/PageLoader";
import SparkleBackground from "./components/SparkleBackground";
import AnimatedFlyAndBursts from "./components/AnimatedFlyAndBursts";
import CartDrawer from "./components/CartDrawer";
import WishlistDrawer from "./components/WishlistDrawer";
import QuickViewModal from "./components/QuickViewModal";
import FloatingActionWidgets from "./components/FloatingActionWidgets";

export const metadata: Metadata = {
  title: "Sree Selvi Fancy Store Kovilpatti | Where Elegance Meets",
  description:
    "Explore luxury bridal jewellery sets, waterproof cosmetics, designer clutches, hair accessories & celebration gift hampers at Sree Selvi Fancy Store Kovilpatti.",
  keywords: [
    "Sree Selvi Fancy Store",
    "Fancy Store Kovilpatti",
    "Bridal Jewellery Kovilpatti",
    "Cosmetics Shop Kovilpatti",
    "Tamil Nadu Fancy Store",
    "Accessories",
    "Gift Hampers",
  ],
  icons: {
    icon: "/sfslogo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#fff4f9] text-gray-900 relative selection:bg-pink-500 selection:text-white">
        <StoreProvider>
          {/* Elegant Page Loading Intro Animation */}
          <PageLoader />

          {/* Interactive Sparkle and Glowing Particles Canvas */}
          <SparkleBackground />

          {/* Floating Flying Add-to-Cart Items & Heart Bursts */}
          <AnimatedFlyAndBursts />

          {/* Sticky Header with Sliding Announcement Bar */}
          <Header />

          {/* Main App Content */}
          <main className="relative z-20 min-h-screen">
            {children}
          </main>

          {/* Interactive Drawers & Modals */}
          <CartDrawer />
          <WishlistDrawer />
          <QuickViewModal />
          <FloatingActionWidgets />
        </StoreProvider>
      </body>
    </html>
  );
}
