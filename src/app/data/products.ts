export interface Product {
  id: string;
  name: string;
  category: string;
  categoryLabel: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviewsCount: number;
  image: string;
  gallery: string[];
  description: string;
  badge?: string;
  badgeColor?: string;
  inStock: boolean;
  features: string[];
  colorVariants?: string[];
}

export interface DiscountCoupon {
  id: string;
  code: string;
  discountPercent: number;
  minOrder: number;
  description: string;
  active: boolean;
}

export interface CategoryItem {
  id: string;
  label: string;
  icon: string;
}

export interface StoreSettings {
  primaryPhone: string;
  secondaryPhone: string;
  email: string;
  address: string;
  openingHours: string;
}

export const INITIAL_DISCOUNTS: DiscountCoupon[] = [
  {
    id: "disc-1",
    code: "SELVI15",
    discountPercent: 15,
    minOrder: 999,
    description: "Flat 15% OFF on Bridal Jewellery & Cosmetics",
    active: true,
  },
  {
    id: "disc-2",
    code: "SPARKLE20",
    discountPercent: 20,
    minOrder: 1499,
    description: "20% VIP Festive Offer on Orders Above ₹1,499",
    active: true,
  },
  {
    id: "disc-3",
    code: "FANCY10",
    discountPercent: 10,
    minOrder: 499,
    description: "Instant 10% Welcome Discount",
    active: true,
  },
];

export const INITIAL_SETTINGS: StoreSettings = {
  primaryPhone: "+91 9380917376",
  secondaryPhone: "+91 7397581665",
  email: "sreeselvifancy@gmail.com",
  address: "Rammayya Complex, Krishnan Kovil Street, Kovilpatti, Tamil Nadu – 628501",
  openingHours: "Monday – Sunday: 9:00 AM – 9:30 PM",
};

export const INITIAL_CATEGORIES: CategoryItem[] = [
  { id: "all", label: "All Collections", icon: "Sparkles" },
  { id: "jewellery", label: "Bridal Jewellery", icon: "Crown" },
  { id: "cosmetics", label: "Cosmetics & Makeup", icon: "Sparkle" },
  { id: "handbags", label: "Bags & Clutches", icon: "ShoppingBag" },
  { id: "accessories", label: "Hair & Pins", icon: "Flower2" },
  { id: "perfumes", label: "Fragrances", icon: "Heart" },
  { id: "gifts", label: "Gifts & Hampers", icon: "Gift" },
];

export const PRODUCTS_DATA: Product[] = [
  {
    id: "sfs-01",
    name: "Royal Heritage Kundan Bridal Choker & Earring Set",
    category: "jewellery",
    categoryLabel: "Bridal Jewellery",
    price: 1899,
    originalPrice: 2899,
    rating: 4.9,
    reviewsCount: 148,
    image: "/sfsimg1.png",
    gallery: ["/sfsimg1.png", "/sfsimg6.png", "/sfsimg9.png"],
    description: "Intricately hand-crafted royal Kundan choker embellished with semi-precious pearls and glowing emerald beads. Designed specifically for weddings, receptions, and festive celebrations.",
    badge: "Bestseller",
    badgeColor: "bg-pink-600",
    inStock: true,
    features: ["100% Anti-allergic alloy", "Adjustable dori thread", "Matching chandelier jhumkas included", "Velvet display keepsake box"],
    colorVariants: ["Royal Gold", "Rose Gold", "Antique Silver"]
  },
  {
    id: "sfs-02",
    name: "Velvet Matte Luxe Lipstick & Lip Gloss Trio",
    category: "cosmetics",
    categoryLabel: "Cosmetics & Makeup",
    price: 499,
    originalPrice: 799,
    rating: 4.8,
    reviewsCount: 215,
    image: "/mkp1.png",
    gallery: ["/mkp1.png", "/mkp2.png", "/sfsimg10.png"],
    description: "Ultra-hydrating 16-hour long-stay velvet matte lipstick set infused with Vitamin E, jojoba oil, and rosehip extract. Smudge-proof and water-resistant for all-day glamour.",
    badge: "Hot Deal",
    badgeColor: "bg-rose-500",
    inStock: true,
    features: ["16-hour waterproof wear", "Enriched with Vitamin E & Jojoba", "Zero transfer formula", "Cruelty-free & dermatologist tested"],
    colorVariants: ["Ruby Queen", "Berry Bliss", "Nude Elegance"]
  },
  {
    id: "sfs-03",
    name: "Golden Butterfly Shimmer Bridal Evening Clutch",
    category: "handbags",
    categoryLabel: "Handbags & Clutches",
    price: 999,
    originalPrice: 1599,
    rating: 4.9,
    reviewsCount: 92,
    image: "/sfsimg3.png",
    gallery: ["/sfsimg3.png", "/sfsimg5.png"],
    description: "Dazzling handcrafted crystal butterfly clutch with detachable gold chain. Features a satin-lined interior spacious enough for smartphones, makeup touch-ups, and essentials.",
    badge: "Trending",
    badgeColor: "bg-purple-600",
    inStock: true,
    features: ["Detachable 48-inch gold snake chain", "Sparkling rhinestone clasp", "Reinforced metal frame", "Velvet scratch-safe lining"],
    colorVariants: ["Shimmer Pink", "Champagne Gold", "Silver Sparkle"]
  },
  {
    id: "sfs-04",
    name: "Pearl Blossom Bridal Hair Gajra & Tiara Pins",
    category: "accessories",
    categoryLabel: "Hair Accessories",
    price: 349,
    originalPrice: 599,
    rating: 4.7,
    reviewsCount: 84,
    image: "/sfsimg4.png",
    gallery: ["/sfsimg4.png", "/sfsimg2.png", "/sfsimg15.png"],
    description: "Delicate freshwater-look pearls and crystal florets woven on pliable golden wire. Perfect for traditional South Indian bridal braids, messy buns, and festive hairstyles.",
    badge: "Popular",
    badgeColor: "bg-cyan-600",
    inStock: true,
    features: ["Flexible styling wire", "Comfortable all-day hold", "Sparkling zirconia accents", "Set of 6 matching decorative pins"],
    colorVariants: ["Pearl White", "Rose Quartz Pink", "Golden Sunshine"]
  },
  {
    id: "sfs-05",
    name: "Arabian Midnight Rose & Amber Eau De Parfum (100ml)",
    category: "perfumes",
    categoryLabel: "Fragrances",
    price: 799,
    originalPrice: 1299,
    rating: 4.9,
    reviewsCount: 167,
    image: "/sfsimg7.png",
    gallery: ["/sfsimg7.png", "/mkp1.png"],
    description: "An intoxicating blend of damask rose petals, warm saffron, sweet vanilla orchid, and golden amber. Delivers an unforgettable royal trail that lasts from morning till dusk.",
    badge: "Exclusive",
    badgeColor: "bg-amber-600",
    inStock: true,
    features: ["Long-lasting 24-hr projection", "Non-staining alcohol-free blend", "Luxury heavy glass flacon", "Top notes: Bulgarian Rose & Pink Pepper"],
    colorVariants: ["Royal Oud Rose", "Velvet Jasmine", "Sparkling Blossom"]
  },
  {
    id: "sfs-06",
    name: "HD Glow Master Eyeshadow & Highlighter Palette",
    category: "cosmetics",
    categoryLabel: "Cosmetics & Makeup",
    price: 649,
    originalPrice: 1099,
    rating: 4.8,
    reviewsCount: 130,
    image: "/mkp2.png",
    gallery: ["/mkp2.png", "/mkp1.png"],
    description: "18 intensely pigmented eyeshadow shades featuring buttery mattes, molten metallics, and pressed glitters. Complete with dual-ended vegan blending brushes.",
    badge: "Top Rated",
    badgeColor: "bg-pink-500",
    inStock: true,
    features: ["18 ultra-pigmented shades", "Zero fallout & easy blending", "Built-in vanity mirror", "Includes 2 dual-ended soft brushes"],
    colorVariants: ["Sunset Romance", "Bridal Glitz"]
  },
  {
    id: "sfs-07",
    name: "Traditional Matte Gold Temple Bangle Collection (Set of 4)",
    category: "jewellery",
    categoryLabel: "Bridal Jewellery",
    price: 899,
    originalPrice: 1399,
    rating: 4.9,
    reviewsCount: 112,
    image: "/sfsimg9.png",
    gallery: ["/sfsimg9.png", "/sfsimg1.png", "/sfsimg12.png"],
    description: "Exquisite South Indian temple design bangles featuring goddess Lakshmi motifs and ruby-green micro stones. Premium micro gold plating that retains sparkle for years.",
    badge: "Festive Hit",
    badgeColor: "bg-red-600",
    inStock: true,
    features: ["Premium 1-gram micro gold polish", "Skin-safe brass alloy", "Screw closure for easy wearing", "Available sizes: 2.4, 2.6, 2.8"],
    colorVariants: ["Ruby Emerald Gold", "Pure Temple Gold"]
  },
  {
    id: "sfs-08",
    name: "Imperial Crystal Princess Crown & Bridal Tiara",
    category: "accessories",
    categoryLabel: "Hair Accessories",
    price: 599,
    originalPrice: 999,
    rating: 4.9,
    reviewsCount: 76,
    image: "/sfsimg15.png",
    gallery: ["/sfsimg15.png", "/sfsimg4.png"],
    description: "Command the room on your special day with this majestic crystal crown. Hand-set cubic zirconia crystals catch every ray of light with unmatched brilliance.",
    badge: "Royalty",
    badgeColor: "bg-purple-700",
    inStock: true,
    features: ["Faceted high-clarity crystals", "Comb clips on ends for secure fit", "Ergonomic lightweight frame", "Gift box with velvet pillow"],
    colorVariants: ["Silver Diamond", "Imperial Rose Gold"]
  },
  {
    id: "sfs-09",
    name: "Luxury Silk Embroidered Bridal Potli Pouch",
    category: "handbags",
    categoryLabel: "Handbags & Clutches",
    price: 499,
    originalPrice: 799,
    rating: 4.7,
    reviewsCount: 64,
    image: "/sfsimg5.png",
    gallery: ["/sfsimg5.png", "/sfsimg3.png"],
    description: "Rich raw silk pouch adorned with zardozi floral embroidery, beaded latkans, and pearl handle strings. The ultimate accompaniment to sarees, lehengas, and anarkalis.",
    badge: "Handcrafted",
    badgeColor: "bg-emerald-600",
    inStock: true,
    features: ["Authentic zardozi threadwork", "Heavy beaded drawstring latkans", "Spacious round bottom", "Durable reinforced inner lining"],
    colorVariants: ["Rani Pink", "Emerald Green", "Royal Crimson"]
  },
  {
    id: "sfs-10",
    name: "Kundan Peacock Chandbali Earrings with Pearl Drops",
    category: "jewellery",
    categoryLabel: "Bridal Jewellery",
    price: 449,
    originalPrice: 699,
    rating: 4.8,
    reviewsCount: 153,
    image: "/sfsimg6.png",
    gallery: ["/sfsimg6.png", "/sfsimg1.png"],
    description: "Statement peacock chandbali earrings with delicate meenakari enamel work on the reverse and cascading clusters of seed pearls. Lightweight despite dramatic look.",
    badge: "Trending",
    badgeColor: "bg-pink-600",
    inStock: true,
    features: ["Lightweight hollow casting", "Hand-painted meenakari detailing", "Push back with comfort plastic washer", "Nickel and lead-free"],
    colorVariants: ["Pink & Green", "Mint & Peach", "Royal Blue"]
  },
  {
    id: "sfs-11",
    name: "Deluxe Celebration Gift Hamper with Soft Teddy & Treats",
    category: "gifts",
    categoryLabel: "Gifts & Keepsakes",
    price: 749,
    originalPrice: 1199,
    rating: 4.9,
    reviewsCount: 89,
    image: "/sfsimg8.png",
    gallery: ["/sfsimg8.png", "/sfsimg14.png"],
    description: "Thoughtfully assembled celebration hamper packed in a keepsake ribbon box. Includes an adorable plush teddy bear, imported chocolates, scented candle, and custom greeting card.",
    badge: "Special Gift",
    badgeColor: "bg-violet-600",
    inStock: true,
    features: ["Premium magnetic gift box", "Customizable message greeting card", "Plush non-allergenic teddy bear", "Fragrant rose petal potpourri"],
    colorVariants: ["Pastel Pink & Cream", "Lilac Dream"]
  },
  {
    id: "sfs-12",
    name: "Pastel Butterfly Hair Claws & Mulberry Silk Scrunchie Set",
    category: "accessories",
    categoryLabel: "Hair Accessories",
    price: 299,
    originalPrice: 499,
    rating: 4.8,
    reviewsCount: 198,
    image: "/sfsimg2.png",
    gallery: ["/sfsimg2.png", "/sfsimg4.png"],
    description: "Set of 4 matte pastel butterfly hair claws and 2 pure mulberry silk scrunchies that prevent hair breakage and creasing while looking impeccably chic.",
    badge: "Must Have",
    badgeColor: "bg-sky-500",
    inStock: true,
    features: ["Strong non-slip spring claw", "100% genuine Mulberry silk", "Zero hair snagging or pulling", "Trendy Korean pastel colorways"],
    colorVariants: ["Pastel Blossom Set", "Neutral Earthy Set"]
  }
];

export const PROMO_MESSAGES = [
  "🎉 FESTIVE SALE: Flat 15% OFF with code SELVI15 on Orders Above ₹999!",
  "✨ FREE Luxury Gift Packaging on Every Kovilpatti Store Visit!",
  "📞 Call to Order: +91 9380917376 or +91 7397581665 for Immediate Assistance!",
  "👑 New Bridal Jewellery & Waterproof Cosmetics Collection Just Landed!",
  "🌸 Where Elegance Meets Quality – Sree Selvi Fancy Store Kovilpatti"
];
