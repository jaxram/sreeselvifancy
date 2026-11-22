import HeroSection from "./components/HeroSection";
import PromoMarquee from "./components/PromoMarquee";
import ProductCatalog from "./components/ProductCatalog";
import SpecialOffersSection from "./components/SpecialOffersSection";
import Services from "./components/Services";
import About from "./components/About";
import CustomerReviewsSection from "./components/CustomerReviewsSection";
import StoreLocationSection from "./components/StoreLocationSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      {/* 💗 Hero Section with Animated Pink Gradient & 3D Showcase */}
      <HeroSection />

      {/* 🎀 Continuous Sliding Promotional Banner */}
      <PromoMarquee />

      {/* 💎 3D Rotating Product Catalog & Zoom Transitions */}
      <ProductCatalog />

      {/* 🔥 Flash Deals & Mystery Scratch Coupon */}
      <SpecialOffersSection />

      {/* ✨ Store Special Services */}
      <Services />

      {/* 💕 About Us & Tribute to Ms. Chellammal */}
      <About />

      {/* 🌸 Customer Reviews & Testimonials */}
      <CustomerReviewsSection />

      {/* 📍 Physical Store in Kovilpatti & Directions */}
      <StoreLocationSection />

      {/* 🎀 Elegant Footer */}
      <Footer />
    </>
  );
}
