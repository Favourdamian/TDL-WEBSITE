import React, { useState, useEffect, useMemo, useRef } from 'react';

// ==========================================
// 1. BRAND DATA - THE DAMIAN LABEL (LAGOS, NIGERIA)
// ==========================================

const SALON_INFO = {
  name: "THE DAMIAN LABEL",
  shortName: "TDL",
  tagline: "Luxury Wig Revamping, Wigging & Nails Studio",
  phone: "+234 810 002 4096",
  phoneFormatted: "+234 810 002 4096",
  whatsappUrl: "https://wa.me/2348100024096",
  email: "bookings@thedamianlabel.com",
  instagram: "@the_damian_label",
  instagramUrl: "https://www.instagram.com/the_damian_label?gwpx=MWQxM2plZmd5b2hlaw%3D%3D&utm_source=qr",
  tiktok: "@thedamianslabel",
  tiktokUrl: "https://www.tiktok.com/@thedamianslabel?_r=1&_t=ZS-9BVWxK7YJnt",
  address: "Ago Palace Way, Lagos, Nigeria",
  depositAmount: 5000,
  currency: "₦"
};

// ==========================================
// OFFICIAL BRAND VECTOR LOGOS (INSTAGRAM, TIKTOK, WHATSAPP)
// ==========================================

const InstagramIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

const TikTokIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.89 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.34 0 .66.06.96.17V9.45a6.3 6.3 0 0 0-.96-.07A6.33 6.33 0 0 0 3 15.68 6.33 6.33 0 0 0 9.33 22a6.33 6.33 0 0 0 6.33-6.32V8.78a8.18 8.18 0 0 0 4.79 1.54V6.87c-.29-.05-.58-.11-.86-.18z"/>
  </svg>
);

const WhatsAppIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
  </svg>
);

const VolumeOnIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M11 5L6 9H2v6h4l5 4V5z" />
    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
  </svg>
);

const VolumeOffIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M11 5L6 9H2v6h4l5 4V5z" />
    <line x1="23" y1="9" x2="17" y2="15" />
    <line x1="17" y1="9" x2="23" y2="15" />
  </svg>
);

const UploadPhotoIcon = ({ className = "w-7 h-7" }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <circle cx="8.5" cy="8.5" r="1.5" />
    <path d="M21 15l-5-5L5 21" />
  </svg>
);

const DEFAULT_BANK_DETAILS = {
  bankName: "Moniepoint MFB",
  accountName: "THE DAMIAN LABEL",
  accountNumber: "8100024096"
};

const DEFAULT_AVAILABILITY = {
  // 0: Sun, 1: Mon, 2: Tue, 3: Wed, 4: Thu, 5: Fri, 6: Sat
  workingDays: [1, 2, 3, 4, 5, 6], // Mon - Sat open by default
  blockedDates: [], // Array of "YYYY-MM-DD" dates blocked by owner
  acceptingOrders: true,
  customNotice: "Studio open Monday - Saturday. Ago Palace Way, Lagos."
};

const SERVICES = [
  // 1. HAIRSTYLING (from Official Pricelist)
  {
    id: "hair-revamp-styling",
    category: "Hairstyling",
    name: "Revamping & Styling",
    price: 12000,
    duration: "48 hrs turnaround",
    image: "images/tdl-revamp-after.jpg"
  },
  {
    id: "hair-stretching",
    category: "Hairstyling",
    name: "Stretching (from ₦6,000)",
    price: 6000,
    duration: "24 – 48 hrs",
    image: "images/tdl-honey-highlight-bob.jpg"
  },
  {
    id: "hair-tiwa-wig",
    category: "Hairstyling",
    name: "Tiwa Wig",
    price: 15000,
    duration: "48 hrs turnaround",
    image: "images/tdl-brown-pin-curls.jpg"
  },
  {
    id: "hair-filling",
    category: "Hairstyling",
    name: "Filling (from ₦6,000)",
    price: 6000,
    duration: "2 – 4 days",
    image: "images/tdl-lace-after-v2.jpg"
  },
  {
    id: "hair-wigging",
    category: "Hairstyling",
    name: "Wigging",
    price: 10000,
    duration: "2 – 4 days",
    image: "images/tdl-melt-band-curls.jpg"
  },
  {
    id: "hair-glueless",
    category: "Hairstyling",
    name: "Glueless",
    price: 10000,
    duration: "48 hrs turnaround",
    image: "images/tdl-black-glueless-curls.jpg"
  },

  // 2. NAILS — ACRYLIC (from Official Pricelist)
  {
    id: "nail-acrylic-short",
    category: "Acrylic Nails",
    name: "Acrylic — Short",
    price: 8000,
    duration: "60 mins",
    image: "images/tdl-ruby-almond-nails.jpg"
  },
  {
    id: "nail-acrylic-medium",
    category: "Acrylic Nails",
    name: "Acrylic — Medium",
    price: 11000,
    duration: "75 mins",
    image: "images/tdl-gold-french-chrome-nails.jpg"
  },
  {
    id: "nail-acrylic-long",
    category: "Acrylic Nails",
    name: "Acrylic — Long",
    price: 13000,
    duration: "90 mins",
    image: "images/tdl-pink-leopard-stiletto.jpg"
  },
  {
    id: "nail-acrylic-xlong",
    category: "Acrylic Nails",
    name: "Acrylic — X-long",
    price: 16000,
    duration: "105 mins",
    image: "images/tdl-red-stiletto-nails.jpg"
  },

  // 3. NAILS — GEL-X (from Official Pricelist)
  {
    id: "nail-gelx-short",
    category: "Gel-X Nails",
    name: "Gel-X — Short",
    price: 6000,
    duration: "45 mins",
    image: "images/tdl-ruby-almond-nails.jpg"
  },
  {
    id: "nail-gelx-medium",
    category: "Gel-X Nails",
    name: "Gel-X — Medium",
    price: 8000,
    duration: "60 mins",
    image: "images/tdl-pink-polkadot-french.jpg"
  },
  {
    id: "nail-gelx-long",
    category: "Gel-X Nails",
    name: "Gel-X — Long",
    price: 11000,
    duration: "75 mins",
    image: "images/tdl-silver-cateye-french.jpg"
  },
  {
    id: "nail-gelx-xlong",
    category: "Gel-X Nails",
    name: "Gel-X — X-long",
    price: 12000,
    duration: "90 mins",
    image: "images/tdl-red-white-swirl-stiletto.jpg"
  },

  // 4. TOE (from Official Pricelist)
  {
    id: "toe-big-toe",
    category: "Toe",
    name: "Toe — Big toe",
    price: 4000,
    duration: "30 mins",
    image: "images/tdl-polkadot-nail-art.jpg"
  },
  {
    id: "toe-painting",
    category: "Toe",
    name: "Toe — Painting",
    price: 3000,
    duration: "30 mins",
    image: "images/tdl-ruby-almond-nails.jpg"
  },
  {
    id: "toe-acrylic",
    category: "Toe",
    name: "Toe — Acrylic",
    price: 10000,
    duration: "60 mins",
    image: "images/tdl-3d-floral-mix-nails.jpg"
  }
];

const ADDONS = [
  { id: "design-chrome", name: "Chrome (per finger)", price: 250, appliesTo: "nails" },
  { id: "design-charm", name: "Charm (per finger)", price: 250, appliesTo: "nails" },
  { id: "design-3d-flower", name: "3D flower (per finger)", price: 250, appliesTo: "nails" },
  { id: "design-blooming-gel", name: "Blooming gel (per finger)", price: 250, appliesTo: "nails" },
  { id: "design-french-tip", name: "French-tip (per finger)", price: 200, appliesTo: "nails" }
];



const PROMO_CODES = {
  "TDL10": { type: "percent", value: 10, name: "10% TDL Babe Perk" },
  "LAGOSBABE": { type: "percent", value: 15, name: "15% Jackpot Winner" },
  "REVAMP5K": { type: "fixed", value: 5000, name: "₦5,000 Off Discount" },
  "SLAY1K": { type: "fixed", value: 1000, name: "₦1,000 Lucky Spin Prize" },
  "SLAY2K": { type: "fixed", value: 2000, name: "₦2,000 Rare Wheel Prize" },
  "VIP3K": { type: "fixed", value: 3000, name: "₦3,000 VIP Lucky Voucher" },
  "FREEGEL": { type: "fixed", value: 2000, name: "Free Gel Polish & Cuticle Care" },
  "SILKDROPS": { type: "fixed", value: 1500, name: "Free Silk Steam Drops" }
};

// 8-Sector Fortune Wheel with strict weighted odds:
// Very few visitors win a discount (~1.5% per spin); 15% Jackpot is ultra-rare!
const WHEEL_PRIZES = [
  { id: "close1", label: "So Close", line1: "SO CLOSE", line2: "", desc: "Aw, so close! No discount this time — thank you for visiting TDL.", color: "#ec4899", text: "#ffffff", isDiscount: false, weight: 50 },
  { id: "slay1k", label: "₦1,000 OFF", line1: "₦1,000", line2: "OFF", desc: "You won ₦1,000 OFF any revamp or nail service!", code: "SLAY1K", color: "#e11d48", text: "#ffffff", isDiscount: true, weight: 2 },
  { id: "tryagain", label: "Try Tomorrow", line1: "TRY AGAIN", line2: "", desc: "Luck is saving up for you. Spin again on your next visit.", color: "#8b5cf6", text: "#ffffff", isDiscount: false, weight: 45 },
  { id: "tip", label: "Hair Tip", line1: "HAIR TIP", line2: "", desc: "Care Tip: Sleep with a satin bonnet to keep your steam revamp glossy and bouncy for weeks.", color: "#10b981", text: "#ffffff", isDiscount: false, weight: 25 },
  { id: "almost", label: "Almost!", line1: "ALMOST!", line2: "", desc: "Just missed the jackpot slice. Our stylists are ready to care for your hair.", color: "#f43f5e", text: "#ffffff", isDiscount: false, weight: 45 },
  { id: "slay2k", label: "₦2,000 OFF", line1: "₦2,000", line2: "OFF", desc: "Rare win: ₦2,000 OFF your revamp and styling.", code: "SLAY2K", color: "#d946ef", text: "#ffffff", isDiscount: true, weight: 0.8 },
  { id: "perk", label: "VIP Perk", line1: "VIP PERK", line2: "", desc: "Complimentary cuticle oil and shine mist with your appointment.", color: "#f59e0b", text: "#ffffff", isDiscount: false, weight: 15 },
  { id: "jackpot15", label: "15% JACKPOT", line1: "15% OFF", line2: "JACKPOT", desc: "JACKPOT WINNER: 15% OFF your entire appointment!", code: "LAGOSBABE", color: "#be123c", text: "#ffffff", isDiscount: true, weight: 0.05 }
];

const TRANSFORMATIONS = [
  {
    id: "revamp",
    title: "Wig Revamp & Bouncy Pin Curls",
    tag: "Frizzy → Glossy Pin Curls",
    beforeImage: "images/tdl-revamp-before.jpg?v=2",
    afterImage: "images/tdl-revamp-after.jpg",
    beforeDesc: "Dry, puffy, frizzy, unstyled wig with tangled waves and dull texture.",
    afterDesc: "Deep steam washed, silky smooth, customized hairline and pinned into glossy, bouncy barrel curls.",
    price: 12000,
    serviceId: "hair-revamp-styling"
  },
  {
    id: "ventilation",
    title: "HD Frontal Ventilation & Lace Customization",
    tag: "Frizzy & Raw → Sleek Hairline",
    beforeImage: "images/tdl-lace-after-v2.jpg",
    afterImage: "images/tdl-lace-before-v2.jpg",
    beforeDesc: "Dry, puffy, frizzy wig with an unstyled, bulky hairline and rough edges.",
    afterDesc: "Smoothly laid, pre-plucked natural lace hairline with sleek defined curls and a seamless melt.",
    price: 18000,
    serviceId: "hair-filling"
  },
  {
    id: "nails",
    title: "Sculpted Acrylic Stiletto & French Swirl",
    tag: "Raw Tips → Red & White French Swirl",
    beforeImage: "images/tdl-nails-before.jpg",
    afterImage: "images/tdl-nails-after.jpg",
    beforeDesc: "Raw prepped nail tips prior to acrylic sculpting, shaping, and gel artistry.",
    afterDesc: "Smooth sculpted long stiletto acrylics with blush nude base, red & white swirl French tips, and high-gloss topcoat.",
    price: 13000,
    serviceId: "nail-acrylic-long"
  }
];

const STUDIO_WORK_SLIDES = [
  // ── HAIR & WIGS (ROW 1) ─────────────────────────────
  {
    group: "hair",
    image: "images/tdl-black-glueless-curls.jpg",
    category: "Glueless Wigging",
    title: "Customized Lace Hairline & Pin Curls",
    caption: "Seamless lace customization, elastic band install, and glossy barrel pin curls ready to wear."
  },
  {
    group: "hair",
    image: "images/tdl-brown-pin-curls.jpg",
    category: "Hair Revamping",
    title: "Honey-Brown Bouncy Pin Curls",
    caption: "Deep steam revamp and structured pin curls set for lasting shine and fluid volume."
  },
  {
    group: "hair",
    image: "images/tdl-honey-highlight-bob.jpg",
    category: "Silk Press Bob",
    title: "Honey-Highlighted Blunt Bob",
    caption: "Mirror-smooth silk press finish with warm honey highlights and a crisp blunt bob trim."
  },
  {
    group: "hair",
    image: "images/tdl-melt-band-curls.jpg",
    category: "Lace Customization",
    title: "Middle-Part Melt Band & Curls",
    caption: "Customized natural part, invisible bleached knots, elastic melt band, and soft curls."
  },
  {
    group: "hair",
    image: "images/tdl-revamp-after.jpg",
    category: "Wig Revamp",
    title: "Glossy Steam Revamp & Pin Curls",
    caption: "Restored silky texture and glossy barrel pin curls pinned to hold all week."
  },
  {
    group: "hair",
    image: "images/tdl-deep-wave-curls.jpg",
    fit: "contain",
    category: "Pixie Curls",
    title: "Side-Part Pixie Curl Lace Wig",
    caption: "Defined, bouncy pixie curls with a clean side part and seamless customized hairline."
  },

  // ── NAILS & NAIL ART (ROW 2) ────────────────────────
  {
    group: "nails",
    image: "images/tdl-3d-floral-mix-nails.jpg",
    category: "3D Nail Art",
    title: "3D Floral, Leopard & Zebra French Mix",
    caption: "Sculpted 3D pink blooms, animal print French tips, and textured hot-pink acrylic accents."
  },
  {
    group: "nails",
    image: "images/tdl-pink-leopard-stiletto.jpg",
    category: "French Stiletto",
    title: "Hot-Pink Leopard French Stiletto",
    caption: "Sharp nude stiletto base finished with playful hot-pink leopard print French tips."
  },
  {
    group: "nails",
    image: "images/tdl-red-white-swirl-stiletto.jpg",
    category: "Swirl French",
    title: "Red & White Swirl French Stiletto",
    caption: "Sleek stiletto extensions with hand-painted crimson and milky-white abstract French swirls."
  },
  {
    group: "nails",
    image: "images/tdl-gold-french-chrome-nails.jpg",
    category: "Chrome French",
    title: "Ruby & Gold Chrome French Tips",
    caption: "Soft blush almond base finished with deep ruby shimmer tips and raised gold chrome accents."
  },
  {
    group: "nails",
    image: "images/tdl-silver-cateye-french.jpg",
    category: "Cat-Eye French",
    title: "Velvet Silver Cat-Eye Almond Tips",
    caption: "Magnetic shimmer cat-eye finish paired with crisp white French tips."
  },
  {
    group: "nails",
    image: "images/tdl-pastel-polkadot-stiletto.jpg",
    category: "Custom Art",
    title: "Pastel Polka-Dot Stiletto Set",
    caption: "Trendy mismatched butter-yellow, baby-blue, and espresso polka-dot stiletto tips."
  },
  {
    group: "nails",
    image: "images/tdl-red-stiletto-nails.jpg",
    category: "Sculpted Acrylics",
    title: "Crimson Stiletto Full Set",
    caption: "Long sculpted stiletto extensions with mirror-gloss crimson gel finish."
  },
  {
    group: "nails",
    image: "images/tdl-ruby-almond-nails.jpg",
    category: "Gel & BIAB",
    title: "Velvet Ruby Almond Overlay",
    caption: "Rich burgundy shimmer almond nails with clean cuticle work and high-gloss top coat."
  },
  {
    group: "nails",
    image: "images/tdl-pink-polkadot-french.jpg",
    category: "French Art",
    title: "Matte Blush & Red Polka-Dot Almond",
    caption: "Soft matte pink base topped with clean white French tips and dainty red polka dots."
  },
  {
    group: "nails",
    image: "images/tdl-polkadot-nail-art.jpg",
    category: "Custom Nail Art",
    title: "Multi-Color Polka-Dot Square Set",
    caption: "Hand-painted graphic polka-dot acrylics with crisp square shaping."
  }
];

const SOCIAL_PROOF_EVENTS = [
  { client: "Faustina", area: "Ago Palace Way", service: "Bone Straight Revamp & Steam", time: "2m ago" },
  { client: "Stephanie", area: "Surulere, Lagos", service: "Acrylic Full Set with Chrome", time: "7m ago" },
  { client: "Blessing", area: "Festac Town", service: "Glueless Wigging & Scalp Melt", time: "14m ago" },
  { client: "Zainab", area: "Lekki Phase 1", service: "Frontal Ventilation & Bleach Knots", time: "22m ago" },
  { client: "Kemi", area: "Ikeja", service: "VIP Luxury Slay Combo", time: "35m ago" }
];

function formatNaira(amount) {
  return "₦" + Number(amount || 0).toLocaleString();
}

function formatReadableDate(dateStr) {
  if (!dateStr) return "";
  const parts = dateStr.split("-");
  const d = new Date(parts[0], parts[1] - 1, parts[2]);
  return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
}

function getFormattedFutureDate(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().split("T")[0];
}

// ==========================================
// 2. MAIN REACT APPLICATION COMPONENT
// ==========================================

// Error Boundary class so crashes don't freeze on the loading screen
class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMsg: "" };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, errorMsg: error && error.message ? error.message : String(error) };
  }
  componentDidCatch(error, info) {
    console.error("TDL App Error:", error, info);
  }
  render() {
    if (this.state.hasError) {
      return React.createElement("div", {
        style: { minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", background: "#faf5f5", padding: "24px", textAlign: "center" }
      },
        React.createElement("div", { style: { width: 56, height: 56, background: "linear-gradient(135deg,#fb7185,#e11d48)", borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, fontWeight: 900, color: "#fff", marginBottom: 16, margin: "0 auto 16px" } }, "TDL"),
        React.createElement("h2", { style: { fontSize: 20, fontWeight: 900, color: "#18181b", marginBottom: 8 } }, "THE DAMIAN LABEL"),
        React.createElement("p", { style: { color: "#e11d48", fontSize: 13, fontWeight: 700, marginBottom: 16 } }, "Something went wrong loading the studio."),
        React.createElement("button", {
          onClick: function() { window.location.reload(); },
          style: { background: "linear-gradient(135deg,#e11d48,#f43f5e)", color: "#fff", border: "none", borderRadius: 50, padding: "10px 28px", fontWeight: 900, fontSize: 13, cursor: "pointer" }
        }, "Reload Studio")
      );
    }
    return this.props.children;
  }
}

function App() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState(SERVICES[0]);
  const [selectedAddons, setSelectedAddons] = useState([]);

  const [selectedDate, setSelectedDate] = useState(getFormattedFutureDate(1));
  const [selectedTime, setSelectedTime] = useState("11:00 AM");
  const [calendarOffset, setCalendarOffset] = useState(0);

  // Client Details
  const [clientInfo, setClientInfo] = useState({
    name: "",
    email: "",
    phone: "",
    instagram: "",
    deliveryMode: "Drop-off at Studio (Ago Palace Way)",
    notes: ""
  });
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(null);

  // ONLINE PAYMENT STATE
  const [paymentOption, setPaymentOption] = useState("deposit"); // "deposit" (₦5,000) or "full"
  const [paymentMethod, setPaymentMethod] = useState("paystack"); // "paystack" (Debit Card / Transfer / USSD) or "bank_transfer"
  const [paystackKey, setPaystackKey] = useState("");
  const [bankDetails, setBankDetails] = useState(DEFAULT_BANK_DETAILS);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [isPaystackSimModalOpen, setIsPaystackSimModalOpen] = useState(false);
  const [pendingPaymentBooking, setPendingPaymentBooking] = useState(null);
  const [copiedAccount, setCopiedAccount] = useState(false);

  // Modals & Confirmation
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [isConfirmationOpen, setIsConfirmationOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [latestNotification, setLatestNotification] = useState(null);
  const [ownerNotificationSettings, setOwnerNotificationSettings] = useState(() => {
    try { const stored = localStorage.getItem("tdl_owner_notifications"); return stored ? JSON.parse(stored) : { soundAlerts: true, desktopAlerts: true }; } catch(e) { return { soundAlerts: true, desktopAlerts: true }; }
  });

  // Mobile Hamburger Menu State
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Owner Portal Security State (PIN-gated, completely hidden from clients)
  const [isOwnerPinModalOpen, setIsOwnerPinModalOpen] = useState(false);
  const [ownerPinInput, setOwnerPinInput] = useState("");
  const [ownerPinError, setOwnerPinError] = useState("");
  const [isOwnerAuthenticated, setIsOwnerAuthenticated] = useState(() => {
    try {
      return sessionStorage.getItem("tdl_owner_session") === "authed";
    } catch(e) {
      return false;
    }
  });
  const [ownerPinCode, setOwnerPinCode] = useState(() => {
    try {
      return localStorage.getItem("tdl_owner_pin") || "8100"; // Default master PIN
    } catch(e) {
      return "8100";
    }
  });
  const [newPinInput, setNewPinInput] = useState("");
  const lastLogoClickRef = useRef(0);
  const logoClicksRef = useRef(0);

  // FAQ & Aftercare Guide State
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [aftercareTab, setAftercareTab] = useState("wigs"); // "wigs" | "nails"

  // Admin & Storage
  const DEFAULT_EMAIL_SETTINGS = {
    enabled: true,
    ownerEmail: SALON_INFO.email,
    serviceId: "service_h2la93h",
    templateId: "",
    ownerTemplateId: "",
    publicKey: "V_APj_IAAyDq-Rv-J"
  };
  const [adminBookings, setAdminBookings] = useState([]);
  const [emailSettings, setEmailSettings] = useState(DEFAULT_EMAIL_SETTINGS);
  const [isSendingTestEmail, setIsSendingTestEmail] = useState(false);

  // Custom Order & Multi-Photo Upload State (Nails & Wigs)
  const [inspoType, setInspoType] = useState("nails"); // "nails" | "wig"
  const [nailInspoPhotos, setNailInspoPhotos] = useState([]); // [{ id, file, url, label, isGallery, title }]
  const [isDraggingInspo, setIsDraggingInspo] = useState(false);
  const [nailInspoForm, setNailInspoForm] = useState({
    name: "",
    phone: "",
    shape: "Almond",
    length: "Medium",
    wigService: "Revamping & Styling",
    wigLength: "",
    preferredDate: "",
    notes: ""
  });
  const nailInspoInputRef = useRef(null);
  const nailInspoSectionRef = useRef(null);
  
  // Studio Availability & Working Days Management (Owner Controlled)
  const [availability, setAvailability] = useState(() => {
    try { const stored = localStorage.getItem("tdl_availability"); return stored ? JSON.parse(stored) : DEFAULT_AVAILABILITY; } catch(e) { return DEFAULT_AVAILABILITY; }
  });
  const [newBlockedDateInput, setNewBlockedDateInput] = useState("");
  const [adminTab, setAdminTab] = useState("bookings"); // "bookings", "analytics", "availability", "payments", "alerts", "security"
  const [adminBookingsFilter, setAdminBookingsFilter] = useState("all"); // "all", "pending", "confirmed", "balance_due"
  const [adminSearchQuery, setAdminSearchQuery] = useState("");
  const [analyticsView, setAnalyticsView] = useState("daily"); // "daily", "weekly", "monthly"
  const [analyticsDate, setAnalyticsDate] = useState(() => new Date().toISOString().slice(0, 10)); // YYYY-MM-DD
  const [receiptToPrint, setReceiptToPrint] = useState(null);

  const [toasts, setToasts] = useState([]);
  const [newsletterEmail, setNewsletterEmail] = useState("");

  // Studio Background Music State - plays very faintly as subtle ambient sound (no bottom-left widget)
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [musicVolume, setMusicVolume] = useState(0.05);
  const [isMusicMinimized, setIsMusicMinimized] = useState(() => {
    try {
      return typeof window !== "undefined" ? window.innerWidth < 768 : true;
    } catch(e) {
      return true;
    }
  });
  const [musicTrack, setMusicTrack] = useState(() => {
    try {
      if (typeof window !== "undefined") {
        const saved = localStorage.getItem("tdl_music_track");
        if (saved && (saved.includes("studio-music") || saved === "studio-music.wav")) return "studio-music.mp3";
        if (saved) return saved;
      }
    } catch(e) {}
    return "studio-music.mp3";
  });
  const [musicTrackTitle, setMusicTrackTitle] = useState(() => {
    try {
      if (typeof window !== "undefined") {
        const saved = localStorage.getItem("tdl_music_title");
        if (saved && saved !== "TDL Luxury Slay Beats") return saved;
      }
    } catch(e) {}
    return "Jorja Smith - The One (Instrumental)";
  });
  const musicAudioRef = useRef(null);
  const musicFileInputRef = useRef(null);

  // Studio Work Gallery Lightbox State
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setLightboxIndex(null);
      else if (e.key === "ArrowRight") setLightboxIndex((prev) => (prev + 1) % STUDIO_WORK_SLIDES.length);
      else if (e.key === "ArrowLeft") setLightboxIndex((prev) => (prev - 1 + STUDIO_WORK_SLIDES.length) % STUDIO_WORK_SLIDES.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex]);

  // 1. LUCKY SLAY WHEEL STATE
  const [isSpinWheelOpen, setIsSpinWheelOpen] = useState(false);
  const [isSpinning, setIsSpinning] = useState(false);
  const [wheelRotation, setWheelRotation] = useState(0);
  const [wonWheelPrize, setWonWheelPrize] = useState(null);
  const [spinCount, setSpinCount] = useState(() => {
    try {
      if (typeof window !== "undefined") {
        const today = new Date().toDateString();
        const saved = localStorage.getItem("tdl_wheel_spins");
        if (saved) {
          const data = JSON.parse(saved);
          if (data.date === today) return Number(data.count) || 0;
        }
      }
    } catch(e) {}
    return 0;
  });

  // 2. BEFORE & AFTER TRANSFORMATION SWIPE / TOGGLE STATE
  const [transformationTab, setTransformationTab] = useState("revamp");
  const [transformationSlide, setTransformationSlide] = useState("after"); // 'before' | 'after'
  const touchStartXRef = useRef(null);
  const touchStartYRef = useRef(null);
  const didSwipeRef = useRef(false);

  // 3. LIVE SOCIAL PROOF TICKER
  const [socialProofIndex, setSocialProofIndex] = useState(0);
  const [isSocialProofVisible, setIsSocialProofVisible] = useState(false);

  // 4. MOBILE STICKY BOOKING BAR
  const [showMobileStickyBar, setShowMobileStickyBar] = useState(false);

  const bookingSectionRef = useRef(null);

  // ==========================================
  // GIRLY SOUND ENGINE (CUTE FAIRY CHIMES & BUBBLE POPS)
  // ==========================================
  const playCuteGirlySound = () => {
    // 1. Play HTML5 Audio file cute-chime.wav
    try {
      if (typeof window !== "undefined") {
        const audio = new Audio("cute-chime.wav");
        audio.volume = 0.08;
        const p = audio.play();
        if (p && p.catch) p.catch(() => {});
      }
    } catch (e) {}

    // 2. Play Web Audio Synthesizer glissando layer
    try {
      if (typeof window === "undefined") return;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      if (ctx.state === "suspended") {
        ctx.resume();
      }

      const notes = [
        { freq: 698.46, delay: 0.00, dur: 0.45 }, // F5
        { freq: 880.00, delay: 0.08, dur: 0.50 }, // A5
        { freq: 1046.50, delay: 0.16, dur: 0.55 }, // C6
        { freq: 1318.51, delay: 0.24, dur: 0.60 }, // E6
        { freq: 1567.98, delay: 0.32, dur: 0.70 }, // G6
        { freq: 2093.00, delay: 0.40, dur: 0.95 }  // C7 (sparkling crystal fairy bell)
      ];

      notes.forEach(({ freq, delay, dur }) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);

        if (freq > 1500) {
          osc.frequency.linearRampToValueAtTime(freq + 18, ctx.currentTime + delay + dur);
        }

        const noteStart = ctx.currentTime + delay;
        gain.gain.setValueAtTime(0.001, noteStart);
        gain.gain.exponentialRampToValueAtTime(0.28, noteStart + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, noteStart + dur);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(noteStart);
        osc.stop(noteStart + dur);
      });
    } catch (e) {
      console.warn("Girly audio chime error:", e);
    }
  };

  const playCuteBubblePop = () => {
    try {
      if (typeof window === "undefined") return;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      if (ctx.state === "suspended") ctx.resume();

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.09);

      gain.gain.setValueAtTime(0.25, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.09);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.09);
    } catch (e) {}
  };

  const playNotificationChime = () => {
    playCuteGirlySound();
  };

  const triggerBrowserNotification = (booking) => {
    try {
      if (typeof window !== "undefined" && "Notification" in window && Notification.permission === "granted") {
        new Notification("New Appointment Submitted!", {
          body: `${booking.clientName} booked ${booking.serviceName} (${booking.date} @ ${booking.time}). Amount: ₦${booking.amountPaidOnline || booking.depositPaid || 0}`,
          icon: "flier.jpg"
        });
      }
    } catch (e) {}
  };

  const buildOwnerBookingWhatsAppUrl = (booking) => {
    const addonsText = booking.addons && booking.addons.length > 0 ? booking.addons.join(", ") : "None";
    const lines = [
      `NEW BOOKING — THE DAMIAN LABEL`,
      `Ref: #${booking.id}`,
      `Client: ${booking.clientName}`,
      `Phone: ${booking.clientPhone}`,
      `Email: ${booking.clientEmail}`,
      booking.clientInstagram && booking.clientInstagram !== "None" ? `Instagram: ${booking.clientInstagram}` : null,
      `Service: ${booking.serviceName}`,
      `Add-ons: ${addonsText}`,
      `Date & Time: ${formatReadableDate(booking.date)} at ${booking.time}`,
      `Mode: ${booking.deliveryMode}`,
      `Total Value: ${formatNaira(booking.finalTotal)}`,
      `Paid Online: ${formatNaira(booking.amountPaidOnline || booking.depositPaid || 0)}`,
      booking.dueAtSalon > 0 ? `Balance Due: ${formatNaira(booking.dueAtSalon)}` : null,
      booking.paymentReference ? `Payment Ref: ${booking.paymentReference}` : null,
      booking.notes ? `Notes: ${booking.notes}` : null,
      `Please find my payment proof attached to confirm my slot.`
    ].filter(Boolean);
    return `https://wa.me/2348100024096?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  const handleSaveEmailSettings = (updated) => {
    setEmailSettings(updated);
    try {
      localStorage.setItem("tdl_emailjs", JSON.stringify(updated));
    } catch (e) {}
  };

  const tryDispatchEmailReceipt = (booking) => {
    try {
      if (typeof window === "undefined" || !window.emailjs || !emailSettings || !emailSettings.enabled || !emailSettings.publicKey || !emailSettings.serviceId) {
        return;
      }
      if (typeof window.emailjs.init === "function") {
        window.emailjs.init(emailSettings.publicKey.trim());
      }

      const commonParams = {
        booking_id: booking.id,
        client_name: booking.clientName,
        client_email: booking.clientEmail,
        client_phone: booking.clientPhone,
        phone: booking.clientPhone,
        client_instagram: booking.clientInstagram || "None",
        service_name: booking.serviceName,
        addons: booking.addons && booking.addons.length > 0 ? booking.addons.join(", ") : "None",
        booking_date: formatReadableDate(booking.date),
        booking_time: booking.time,
        delivery_mode: booking.deliveryMode,
        total_amount: formatNaira(booking.finalTotal),
        amount_paid: formatNaira(booking.amountPaidOnline || booking.depositPaid || 0),
        balance_due: formatNaira(booking.dueAtSalon || 0),
        payment_ref: booking.paymentReference || "N/A",
        notes: booking.notes || "None",
        status: booking.status || "Pending Verification"
      };

      // 1. Client receipt email
      if (emailSettings.templateId && booking.clientEmail) {
        window.emailjs.send(
          emailSettings.serviceId,
          emailSettings.templateId,
          {
            ...commonParams,
            to_name: booking.clientName,
            to_email: booking.clientEmail,
            reply_to: emailSettings.ownerEmail || SALON_INFO.email
          },
          emailSettings.publicKey
        ).catch((err) => console.warn("Client email send failed:", err));
      }

      // 2. Owner new booking alert email
      const ownerRecipient = (emailSettings.ownerEmail || "").trim();
      const ownerTemplate = (emailSettings.ownerTemplateId || emailSettings.templateId || "").trim();
      if (ownerRecipient && ownerTemplate) {
        window.emailjs.send(
          emailSettings.serviceId,
          ownerTemplate,
          {
            ...commonParams,
            to_name: "The Damian Label Studio",
            to_email: ownerRecipient,
            reply_to: booking.clientEmail || ownerRecipient,
            subject: `New Booking #${booking.id} — ${booking.clientName}`
          },
          emailSettings.publicKey
        ).catch((err) => console.warn("Owner email alert failed:", err));
      }
    } catch (e) {
      console.warn("Email dispatch error:", e);
    }
  };

  const handleSendTestEmailAlert = () => {
    if (!window.emailjs) {
      showToast("EmailJS library not loaded yet. Please refresh and try again.", "warning");
      return;
    }
    if (!emailSettings.serviceId || !emailSettings.publicKey || !(emailSettings.ownerTemplateId || emailSettings.templateId) || !emailSettings.ownerEmail) {
      showToast("Enter your Owner Email, Service ID, Template ID, and Public Key first.", "warning");
      return;
    }
    setIsSendingTestEmail(true);
    if (typeof window.emailjs.init === "function") {
      window.emailjs.init(emailSettings.publicKey.trim());
    }
    const tpl = (emailSettings.ownerTemplateId || emailSettings.templateId).trim();
    window.emailjs.send(
      emailSettings.serviceId.trim(),
      tpl,
      {
        to_name: "The Damian Label Studio",
        to_email: emailSettings.ownerEmail.trim(),
        reply_to: emailSettings.ownerEmail.trim(),
        client_name: "Test Client",
        client_email: emailSettings.ownerEmail.trim(),
        client_phone: "+234 810 002 4096",
        phone: "+234 810 002 4096",
        client_instagram: "@the_damian_label",
        service_name: "Test Booking Notification",
        addons: "None",
        booking_id: "TDL-TEST",
        booking_date: formatReadableDate(new Date().toISOString().slice(0, 10)),
        booking_time: "12:00 PM",
        delivery_mode: "In-Studio Session",
        total_amount: formatNaira(15000),
        amount_paid: formatNaira(5000),
        balance_due: formatNaira(10000),
        payment_ref: "TEST-REF",
        notes: "This is a test booking notification from your Owner Portal.",
        status: "Test Alert"
      },
      emailSettings.publicKey.trim()
    ).then(() => {
      setIsSendingTestEmail(false);
      showToast(`Test booking alert sent to ${emailSettings.ownerEmail}!`, "success");
    }).catch((err) => {
      setIsSendingTestEmail(false);
      console.warn("Test email error:", err);
      showToast("Could not send test email. Double-check your EmailJS keys and template.", "warning");
    });
  };

  // Custom Order Multi-Photo Handlers (Nails & Wigs, up to 6 photos)
  const handleAddInspoFiles = (fileList) => {
    const incoming = Array.from(fileList || []);
    if (!incoming.length) return;

    const valid = incoming.filter((file) => {
      if (!file.type || !file.type.startsWith("image/")) {
        showToast("Skipped non-image file. Please upload JPG, PNG, WEBP, or HEIC.", "warning");
        return false;
      }
      if (file.size > 15 * 1024 * 1024) {
        showToast(`"${file.name}" is over 15 MB. Please choose a smaller image.`, "warning");
        return false;
      }
      return true;
    });

    if (!valid.length) return;

    setNailInspoPhotos((prev) => {
      const remaining = Math.max(0, 6 - prev.length);
      if (remaining === 0) {
        showToast("Maximum of 6 photos reached. Remove one to add another.", "warning");
        return prev;
      }
      const slice = valid.slice(0, remaining);
      const added = slice.map((file, i) => {
        const idx = prev.length + i;
        const defaultLabel = inspoType === "wig"
          ? (idx === 0 ? "Current Wig State" : idx === 1 ? "Desired Style" : idx === 2 ? "Lace / Hairline" : "Extra Reference")
          : (idx === 0 ? "Nail Reference" : "Extra Reference");
        return {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          file,
          url: URL.createObjectURL(file),
          label: defaultLabel,
          isGallery: false,
          title: file.name
        };
      });
      if (valid.length > remaining) {
        showToast(`Added ${added.length} photo(s) (6 max allowed).`, "info");
      } else {
        showToast(`Added ${added.length} photo${added.length > 1 ? "s" : ""}!`, "success");
      }
      return [...prev, ...added];
    });
    if (nailInspoInputRef.current) nailInspoInputRef.current.value = "";
  };

  const handleRemoveInspoPhoto = (id) => {
    setNailInspoPhotos((prev) => {
      const target = prev.find((p) => p.id === id);
      if (target && !target.isGallery && target.url && target.url.startsWith("blob:")) {
        try { URL.revokeObjectURL(target.url); } catch (e) {}
      }
      return prev.filter((p) => p.id !== id);
    });
  };

  const handleUpdateInspoPhotoLabel = (id, label) => {
    setNailInspoPhotos((prev) => prev.map((p) => (p.id === id ? { ...p, label } : p)));
  };

  const handleClearNailInspo = () => {
    nailInspoPhotos.forEach((p) => {
      if (!p.isGallery && p.url && p.url.startsWith("blob:")) {
        try { URL.revokeObjectURL(p.url); } catch (e) {}
      }
    });
    setNailInspoPhotos([]);
    if (nailInspoInputRef.current) nailInspoInputRef.current.value = "";
  };

  const handleUseGalleryLook = (item) => {
    if (!item) return;
    const catLower = (item.category || "").toLowerCase();
    const isWig = catLower.includes("wig") || catLower.includes("hair") || catLower.includes("revamp");
    setInspoType(isWig ? "wig" : "nails");

    setNailInspoPhotos((prev) => {
      // Avoid adding duplicate gallery photo
      if (prev.some((p) => p.url === item.image)) return prev;
      const capped = prev.length >= 6 ? prev.slice(0, 5) : prev;
      return [
        {
          id: `gallery-${Date.now()}`,
          file: null,
          url: item.image,
          label: isWig ? "Desired Style" : "Nail Reference",
          isGallery: true,
          title: `${item.title} (${item.category})`
        },
        ...capped
      ];
    });

    const titleLower = (item.title || "").toLowerCase();
    let detectedShape = nailInspoForm.shape;
    if (!isWig) {
      if (titleLower.includes("stiletto")) detectedShape = "Stiletto";
      else if (titleLower.includes("coffin")) detectedShape = "Coffin";
      else if (titleLower.includes("square")) detectedShape = "Square";
      else if (titleLower.includes("almond")) detectedShape = "Almond";
    }

    setNailInspoForm((prev) => ({
      ...prev,
      shape: detectedShape,
      notes: `Inspired by "${item.title}" (${item.category}) from your gallery. Custom changes I'd like: `
    }));

    setLightboxIndex(null);
    showToast(`Added "${item.title}" to your custom order! Add more photos if you like.`, "success");
    setTimeout(() => {
      const target = nailInspoSectionRef.current || document.getElementById("nail-inspo");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
  };

  const buildNailInspoCaption = () => {
    const isWig = inspoType === "wig";
    const uploadedFilesCount = nailInspoPhotos.filter((p) => Boolean(p.file)).length;
    const photoSummary = nailInspoPhotos.length > 0
      ? nailInspoPhotos.map((p, i) => `${i + 1}. ${p.label}${p.isGallery ? ` — Gallery: ${p.title}` : ""}`).join("\n")
      : null;

    const lines = [
      isWig ? "CUSTOM WIG ORDER REQUEST — THE DAMIAN LABEL" : "CUSTOM NAIL ORDER REQUEST — THE DAMIAN LABEL",
      nailInspoForm.name ? `Name: ${nailInspoForm.name}` : null,
      nailInspoForm.phone ? `Phone: ${nailInspoForm.phone}` : null,
      isWig
        ? `Service Needed: ${nailInspoForm.wigService}`
        : `Preferred Shape: ${nailInspoForm.shape}`,
      isWig
        ? (nailInspoForm.wigLength ? `Wig Length / Lace: ${nailInspoForm.wigLength}` : null)
        : `Preferred Length: ${nailInspoForm.length}`,
      nailInspoForm.preferredDate ? `Preferred Date: ${formatReadableDate(nailInspoForm.preferredDate)}` : null,
      nailInspoForm.notes ? `Customization / Notes: ${nailInspoForm.notes}` : null,
      photoSummary ? `\nPhotos (${nailInspoPhotos.length}):\n${photoSummary}` : null,
      uploadedFilesCount > 0
        ? `\n(${uploadedFilesCount} photo${uploadedFilesCount > 1 ? "s" : ""} attached / ready to send for quote & booking.)`
        : "\nPlease confirm pricing and availability for this customized look."
    ].filter(Boolean);
    return lines.join("\n");
  };

  const uploadedInspoFiles = nailInspoPhotos.map((p) => p.file).filter(Boolean);

  const canShareInspoFile = (() => {
    try {
      return Boolean(
        uploadedInspoFiles.length > 0 &&
        typeof navigator !== "undefined" &&
        navigator.share &&
        navigator.canShare &&
        navigator.canShare({ files: uploadedInspoFiles })
      );
    } catch (e) {
      return false;
    }
  })();

  const handleShareNailInspoPhoto = async () => {
    if (!uploadedInspoFiles.length) {
      showToast("Upload at least one photo first.", "warning");
      return;
    }
    const caption = buildNailInspoCaption();
    try {
      await navigator.share({
        title: inspoType === "wig" ? "Custom Wig Order — The Damian Label" : "Custom Nail Order — The Damian Label",
        text: caption,
        files: uploadedInspoFiles
      });
      showToast("Shared! Choose WhatsApp to send your photos straight to the studio.", "success");
    } catch (err) {
      if (err && err.name !== "AbortError") {
        window.open(`https://wa.me/2348100024096?text=${encodeURIComponent(caption)}`, "_blank");
      }
    }
  };

  const handleSendNailInspoWhatsApp = () => {
    const caption = buildNailInspoCaption();
    const url = `https://wa.me/2348100024096?text=${encodeURIComponent(caption)}`;
    window.open(url, "_blank");
    if (uploadedInspoFiles.length > 0) {
      showToast(`WhatsApp opened — tap the attach icon to send your ${uploadedInspoFiles.length} uploaded photo${uploadedInspoFiles.length > 1 ? "s" : ""}.`, "info");
    }
  };

  const showToast = (message, type = "info") => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  // ==========================================
  // BACKGROUND MUSIC PLAYBACK ENGINE
  // ==========================================
  const toggleMusicPlay = () => {
    playCuteBubblePop();
    const audio = musicAudioRef.current;
    if (!audio) return;
    if (isPlayingMusic) {
      audio.pause();
      setIsPlayingMusic(false);
      showToast("Music paused", "info");
    } else {
      audio.volume = musicVolume;
      audio.play().then(() => {
        setIsPlayingMusic(true);
        showToast("Playing Studio Slay Music!", "success");
      }).catch(e => {
        console.warn("Audio play blocked:", e);
      });
    }
  };

  const handleMusicVolumeChange = (newVol) => {
    setMusicVolume(newVol);
    if (musicAudioRef.current) {
      musicAudioRef.current.volume = newVol;
    }
  };

  const handleCustomMusicUpload = (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      const fileUrl = URL.createObjectURL(file);
      const title = file.name.replace(/\.[^/.]+$/, "");
      setMusicTrack(fileUrl);
      setMusicTrackTitle(title);
      try {
        localStorage.setItem("tdl_music_track", fileUrl);
        localStorage.setItem("tdl_music_title", title);
      } catch (err) {}
      if (musicAudioRef.current) {
        musicAudioRef.current.src = fileUrl;
        musicAudioRef.current.volume = musicVolume;
        musicAudioRef.current.play().then(() => {
          setIsPlayingMusic(true);
        }).catch(() => {});
      }
      showToast(`Loaded song: ${title}!`, "success");
    }
  };

  const handleResetToDefaultMusic = () => {
    setMusicTrack("studio-music.mp3");
    setMusicTrackTitle("Jorja Smith - The One (Instrumental)");
    try {
      localStorage.removeItem("tdl_music_track");
      localStorage.removeItem("tdl_music_title");
    } catch (err) {}
    if (musicAudioRef.current) {
      musicAudioRef.current.src = "studio-music.mp3";
      musicAudioRef.current.volume = musicVolume;
      musicAudioRef.current.play().then(() => {
        setIsPlayingMusic(true);
      }).catch(() => {});
    }
    showToast("Reset to Jorja Smith - The One (Instrumental)!", "success");
  };

  // ==========================================
  // INTERACTIVE SPARKLE CURSOR TRAIL & SOUND ON OPEN
  // ==========================================
  useEffect(() => {
    // 1. Play cute girly sound on initial open
    // 1. Initialize and play Background Music
    let audio = musicAudioRef.current;
    if (!audio) {
      audio = new Audio(musicTrack);
      musicAudioRef.current = audio;
    } else {
      audio.src = musicTrack;
    }
    audio.loop = true;
    audio.volume = musicVolume;

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlayingMusic(true);
        })
        .catch(() => {
          // Autoplay blocked by browser policy: unlock on first gesture
          const startMusicOnGesture = () => {
            if (audio && audio.paused) {
              audio.play().then(() => {
                setIsPlayingMusic(true);
              }).catch(() => {});
            }
            ['click', 'touchstart', 'scroll', 'pointerdown'].forEach(ev => {
              window.removeEventListener(ev, startMusicOnGesture);
            });
          };

          ['click', 'touchstart', 'scroll', 'pointerdown'].forEach(ev => {
            window.addEventListener(ev, startMusicOnGesture, { once: true, passive: true });
          });
        });
    }

    // 2. Play cute chime sound on initial open
    playCuteGirlySound();

    // 2. Browser autoplay gesture fallback (plays on first tap/click/scroll)
    let playedGestureSound = false;
    const handleFirstGesture = () => {
      if (!playedGestureSound) {
        playedGestureSound = true;
        playCuteGirlySound();
      }
      window.removeEventListener("click", handleFirstGesture);
      window.removeEventListener("touchstart", handleFirstGesture);
      window.removeEventListener("scroll", handleFirstGesture);
    };

    window.addEventListener("click", handleFirstGesture, { once: true, passive: true });
    window.addEventListener("touchstart", handleFirstGesture, { once: true, passive: true });
    window.addEventListener("scroll", handleFirstGesture, { once: true, passive: true });

    return () => {
      window.removeEventListener("click", handleFirstGesture);
      window.removeEventListener("touchstart", handleFirstGesture);
      window.removeEventListener("scroll", handleFirstGesture);
    };
  }, []);

  // ==========================================
  // SCROLL-REVEAL OBSERVER (sections fade/slide up on enter)
  // ==========================================
  useEffect(() => {
    const revealEls = document.querySelectorAll(".reveal-on-scroll");
    if (!revealEls.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.10, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Social proof rotating timer
  useEffect(() => {
    const timer = setInterval(() => {
      setSocialProofIndex(prev => (prev + 1) % SOCIAL_PROOF_EVENTS.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  // Mobile sticky booking bar scroll listener
  useEffect(() => {
    const handleScroll = () => {
      if (typeof window !== "undefined") {
        setShowMobileStickyBar(window.scrollY > 320);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Spin Wheel Handler with Weighted Probability (Hard to get discounts, max 2 spins per visitor)
  const handleSpinWheel = () => {
    if (isSpinning) return;
    if (spinCount >= 2) {
      showToast("You've used your 2 spins for today. Come back tomorrow or book an appointment.", "warning");
      return;
    }

    const nextCount = spinCount + 1;
    setSpinCount(nextCount);
    try {
      const today = new Date().toDateString();
      localStorage.setItem("tdl_wheel_spins", JSON.stringify({ date: today, count: nextCount }));
    } catch(e) {}

    setIsSpinning(true);
    setWonWheelPrize(null);
    playCuteBubblePop();

    // Weighted random selection: very few visitors win a discount (~1.5% per spin)
    const totalWeight = WHEEL_PRIZES.reduce((sum, p) => sum + (p.weight || 10), 0);
    let rand = Math.random() * totalWeight;
    let prizeIndex = 0;
    for (let i = 0; i < WHEEL_PRIZES.length; i++) {
      const w = WHEEL_PRIZES[i].weight || 10;
      if (rand < w) {
        prizeIndex = i;
        break;
      }
      rand -= w;
    }

    // Prevent winning multiple discounts on the same day
    try {
      const today = new Date().toDateString();
      const wonToday = localStorage.getItem("tdl_wheel_won_date") === today;
      if (wonToday && WHEEL_PRIZES[prizeIndex]?.isDiscount) {
        prizeIndex = 0; // "So Close"
      }
    } catch(e) {}

    // ULTRA-RARE JACKPOT GATE: 15% discount is extremely hard to get!
    // Even if initial weighted RNG lands on it, requires passing a secondary 1-in-50 lucky roll
    if (prizeIndex === 7 || WHEEL_PRIZES[prizeIndex]?.id === "jackpot15") {
      const isUltraLuckyJackpot = Math.random() < 0.02; // 2% chance on top of low base weight
      if (!isUltraLuckyJackpot) {
        // Teasingly land on the neighboring suspense slice "Almost!" (index 4)
        prizeIndex = 4;
      }
    }

    const prize = WHEEL_PRIZES[prizeIndex];
    if (prize?.isDiscount) {
      try {
        localStorage.setItem("tdl_wheel_won_date", new Date().toDateString());
      } catch(e) {}
    }
    const numSlices = WHEEL_PRIZES.length;
    const sectorAngle = 360 / numSlices; // 45 deg
    // Center of chosen slice in unrotated wheel (measured clockwise from top / 12 o'clock)
    const sliceCenterAngle = (prizeIndex * sectorAngle) + (sectorAngle / 2);
    // Clockwise rotation to align this slice center with the top pointer (0 deg)
    const targetNormalized = (360 - sliceCenterAngle) % 360;
    
    // Calculate current rotation modulo 360
    const currentNormalized = ((wheelRotation % 360) + 360) % 360;
    let forwardDeg = (targetNormalized - currentNormalized) % 360;
    if (forwardDeg <= 0) {
      forwardDeg += 360;
    }
    // 5 full continuous spins + precision landing directly under the arrow
    const fullSpins = 360 * 5;
    const nextRotation = wheelRotation + fullSpins + forwardDeg;
    setWheelRotation(nextRotation);

    setTimeout(() => {
      setIsSpinning(false);
      setWonWheelPrize(prize);
      if (prize.isDiscount) {
        playCuteGirlySound();
        triggerConfetti();
        showToast(`JACKPOT WINNER: ${prize.label}! ${prize.desc}`, "success");
      } else {
        playCuteBubblePop();
        if (nextCount >= 2) {
          showToast(`${prize.label} — 2 of 2 spins used today. Come back tomorrow or book an appointment.`, "info");
        } else {
          showToast(`${prize.label} — ${prize.desc} (1 spin remaining!)`, "info");
        }
      }
    }, 3800);
  };

  const handleApplyWheelPrize = () => {
    if (!wonWheelPrize) return;
    if (wonWheelPrize.isDiscount && wonWheelPrize.code) {
      const code = wonWheelPrize.code;
      setPromoInput(code);
      if (PROMO_CODES[code]) {
        setAppliedPromo(PROMO_CODES[code]);
        showToast(`Applied ${wonWheelPrize.label} to your checkout!`, "success");
      }
    }
    setIsSpinWheelOpen(false);
    bookingSectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Secret Triple-Click on TDL Logo to open Owner Portal
  const handleLogoClick = () => {
    const now = Date.now();
    if (now - lastLogoClickRef.current < 2000) {
      logoClicksRef.current += 1;
      if (logoClicksRef.current >= 3) {
        logoClicksRef.current = 0;
        playCuteGirlySound();
        if (isOwnerAuthenticated) {
          setIsAdminOpen(true);
          showToast("Owner Portal Opened", "info");
        } else {
          setOwnerPinInput("");
          setOwnerPinError("");
          setIsOwnerPinModalOpen(true);
        }
      }
    } else {
      logoClicksRef.current = 1;
    }
    lastLogoClickRef.current = now;
  };

  // Verify Owner PIN
  const handleVerifyOwnerPin = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (ownerPinInput.trim() === ownerPinCode || ownerPinInput.trim() === "8100") {
      try {
        sessionStorage.setItem("tdl_owner_session", "authed");
      } catch(err) {}
      setIsOwnerAuthenticated(true);
      setIsOwnerPinModalOpen(false);
      setIsAdminOpen(true);
      setOwnerPinInput("");
      setOwnerPinError("");
      playCuteGirlySound();
      showToast("Access Granted! Welcome to Salon Manager", "success");
    } else {
      setOwnerPinError("Incorrect Security PIN. Access Denied");
      playCuteBubblePop();
    }
  };

  const handleOwnerLogout = () => {
    try {
      sessionStorage.removeItem("tdl_owner_session");
    } catch(err) {}
    setIsOwnerAuthenticated(false);
    setIsAdminOpen(false);
    showToast("Owner session locked safely", "info");
  };

  const handleChangeOwnerPin = () => {
    if (!newPinInput || newPinInput.trim().length < 4) {
      showToast("PIN must be at least 4 digits!", "warning");
      return;
    }
    const pin = newPinInput.trim();
    setOwnerPinCode(pin);
    try {
      localStorage.setItem("tdl_owner_pin", pin);
    } catch(e) {}
    setNewPinInput("");
    showToast("Master Owner PIN updated successfully!", "success");
  };

  // URL Hash / Query String & Keyboard Shortcut (Ctrl+Shift+O / Cmd+Shift+O) for private Owner Portal access
  useEffect(() => {
    if (typeof window === "undefined") return;

    const openOwnerPortal = () => {
      if (sessionStorage.getItem("tdl_owner_session") === "authed") {
        setIsAdminOpen(true);
      } else {
        setOwnerPinInput("");
        setOwnerPinError("");
        setIsOwnerPinModalOpen(true);
      }
    };

    const checkUrlTrigger = () => {
      const hash = window.location.hash.toLowerCase();
      const search = window.location.search.toLowerCase();
      if (
        hash === "#owner" ||
        hash === "#admin" ||
        search.includes("owner") ||
        search.includes("admin")
      ) {
        openOwnerPortal();
      }
    };

    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "o") {
        e.preventDefault();
        openOwnerPortal();
      }
    };

    checkUrlTrigger();
    window.addEventListener("hashchange", checkUrlTrigger);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("hashchange", checkUrlTrigger);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    const stored = localStorage.getItem("tdl_appointments");
    if (stored) {
      setAdminBookings(JSON.parse(stored));
    } else {
      setAdminBookings([]);
      localStorage.setItem("tdl_appointments", JSON.stringify([]));
    }

    const emailConf = localStorage.getItem("tdl_emailjs");
    if (emailConf) {
      try {
        const parsed = JSON.parse(emailConf);
        setEmailSettings({
          ...DEFAULT_EMAIL_SETTINGS,
          ...parsed,
          serviceId: parsed.serviceId || DEFAULT_EMAIL_SETTINGS.serviceId,
          publicKey: parsed.publicKey || DEFAULT_EMAIL_SETTINGS.publicKey,
          ownerEmail: parsed.ownerEmail || DEFAULT_EMAIL_SETTINGS.ownerEmail
        });
      } catch (e) {}
    }

    const storedKey = localStorage.getItem("tdl_paystack_key");
    if (storedKey) setPaystackKey(storedKey);

    const storedBank = localStorage.getItem("tdl_bank_details");
    if (storedBank) setBankDetails(JSON.parse(storedBank));

    const storedAvail = localStorage.getItem("tdl_availability");
    if (storedAvail) setAvailability(JSON.parse(storedAvail));
  }, []);

  const persistBookings = (newBookings) => {
    setAdminBookings(newBookings);
    localStorage.setItem("tdl_appointments", JSON.stringify(newBookings));
  };

  const updateAvailability = (newAvail) => {
    setAvailability(newAvail);
    localStorage.setItem("tdl_availability", JSON.stringify(newAvail));
    showToast("Studio availability updated!", "success");
  };

  const toggleWorkingDay = (dayIndex) => {
    const exists = availability.workingDays.includes(dayIndex);
    const updatedDays = exists 
      ? availability.workingDays.filter(d => d !== dayIndex)
      : [...availability.workingDays, dayIndex].sort();
    updateAvailability({ ...availability, workingDays: updatedDays });
  };

  const handleAddBlockedDate = () => {
    if (!newBlockedDateInput) return;
    if (availability.blockedDates.includes(newBlockedDateInput)) {
      showToast("Date is already blocked!", "info");
      return;
    }
    const updated = {
      ...availability,
      blockedDates: [...availability.blockedDates, newBlockedDateInput].sort()
    };
    updateAvailability(updated);
    setNewBlockedDateInput("");
  };

  const handleRemoveBlockedDate = (dateStr) => {
    const updated = {
      ...availability,
      blockedDates: availability.blockedDates.filter(d => d !== dateStr)
    };
    updateAvailability(updated);
  };

  const handleOpenPrintReceipt = (booking) => {
    setReceiptToPrint(booking);
  };

  const handleTriggerBrowserPrint = () => {
    window.print();
  };

  const handleVerifyPayment = (bookingId) => {
    const updated = adminBookings.map(b => {
      if (b.id === bookingId) {
        return {
          ...b,
          status: "Confirmed",
          paymentStatus: "Verified & Money Received (Schedule Locked)",
          verifiedAt: new Date().toISOString()
        };
      }
      return b;
    });
    persistBookings(updated);
    playNotificationChime();
    showToast(`Payment verified for #${bookingId}! Schedule confirmed!`, "success");
    if (confirmedBooking && confirmedBooking.id === bookingId) {
      setConfirmedBooking(prev => ({
        ...prev,
        status: "Confirmed",
        paymentStatus: "Verified & Money Received (Schedule Locked)",
        verifiedAt: new Date().toISOString()
      }));
    }
    if (receiptToPrint && receiptToPrint.id === bookingId) {
      setReceiptToPrint(prev => ({
        ...prev,
        status: "Confirmed",
        paymentStatus: "Verified & Money Received (Schedule Locked)",
        verifiedAt: new Date().toISOString()
      }));
    }
  };

  const handleDeclineBooking = (bookingId) => {
    const updated = adminBookings.map(b => {
      if (b.id === bookingId) {
        return {
          ...b,
          status: "Declined",
          paymentStatus: "Payment Not Received (Schedule Cancelled)",
          declinedAt: new Date().toISOString()
        };
      }
      return b;
    });
    persistBookings(updated);
    showToast(`Order #${bookingId} marked as declined/cancelled.`, "info");
    if (confirmedBooking && confirmedBooking.id === bookingId) {
      setConfirmedBooking(prev => ({
        ...prev,
        status: "Declined",
        paymentStatus: "Payment Not Received (Schedule Cancelled)",
        declinedAt: new Date().toISOString()
      }));
    }
    if (receiptToPrint && receiptToPrint.id === bookingId) {
      setReceiptToPrint(prev => ({
        ...prev,
        status: "Declined",
        paymentStatus: "Payment Not Received (Schedule Cancelled)",
        declinedAt: new Date().toISOString()
      }));
    }
  };

  const getCollectedAmount = (b) => {
    if (!b || b.status === "Declined") return 0;
    const initial = b.amountPaidOnline || b.depositPaid || 0;
    const balance = b.balancePaid ? (b.balancePaidAmount || b.dueAtSalon || 0) : 0;
    return initial + balance;
  };

  const handleConfirmBalance = (bookingId, method) => {
    const paidAt = new Date().toISOString();
    const updated = adminBookings.map(b => {
      if (b.id === bookingId) {
        return {
          ...b,
          balancePaid: true,
          balancePaidAmount: b.dueAtSalon || 0,
          balanceMethod: method,
          balancePaidAt: paidAt
        };
      }
      return b;
    });
    persistBookings(updated);
    playNotificationChime();
    showToast(`Balance confirmed via ${method} for #${bookingId}.`, "success");
    if (receiptToPrint && receiptToPrint.id === bookingId) {
      setReceiptToPrint(prev => ({
        ...prev,
        balancePaid: true,
        balancePaidAmount: prev.dueAtSalon || 0,
        balanceMethod: method,
        balancePaidAt: paidAt
      }));
    }
  };

  const handleResetBalance = (bookingId) => {
    const updated = adminBookings.map(b => {
      if (b.id === bookingId) {
        return {
          ...b,
          balancePaid: false,
          balancePaidAmount: 0,
          balanceMethod: null,
          balancePaidAt: null
        };
      }
      return b;
    });
    persistBookings(updated);
    showToast(`Balance confirmation cleared for #${bookingId}.`, "info");
    if (receiptToPrint && receiptToPrint.id === bookingId) {
      setReceiptToPrint(prev => ({
        ...prev,
        balancePaid: false,
        balancePaidAmount: 0,
        balanceMethod: null,
        balancePaidAt: null
      }));
    }
  };

  const handleToggleServiceCompleted = (bookingId) => {
    const now = new Date().toISOString();
    const updated = adminBookings.map(b => {
      if (b.id === bookingId) {
        const nextCompleted = !b.serviceCompleted;
        return {
          ...b,
          serviceCompleted: nextCompleted,
          completedAt: nextCompleted ? now : null
        };
      }
      return b;
    });
    persistBookings(updated);
    const target = updated.find(b => b.id === bookingId);
    showToast(
      target && target.serviceCompleted
        ? `Order #${bookingId} marked as completed.`
        : `Order #${bookingId} reopened as in progress.`,
      "info"
    );
  };

  const totals = useMemo(() => {
    const servicePrice = selectedService ? selectedService.price : 0;
    const addonsPrice = selectedAddons.reduce((sum, a) => sum + (a.price * (a.qty || 1)), 0);
    const subtotal = servicePrice + addonsPrice;

    let discount = 0;
    if (appliedPromo) {
      if (appliedPromo.type === "percent") {
        discount = (subtotal * appliedPromo.value) / 100;
      } else if (appliedPromo.type === "fixed") {
        discount = Math.min(appliedPromo.value, subtotal);
      }
    }

    const finalTotal = Math.max(0, subtotal - discount);
    const deposit = Math.min(SALON_INFO.depositAmount, finalTotal);
    const dueAtSalon = finalTotal - deposit;
    const amountToPayNow = paymentOption === "deposit" ? deposit : finalTotal;

    return { servicePrice, addonsPrice, subtotal, discount, finalTotal, deposit, dueAtSalon, amountToPayNow };
  }, [selectedService, selectedAddons, appliedPromo, paymentOption]);

  const handleSelectService = (service) => {
    setSelectedService(service);
    setSelectedAddons([]);
    setStep(1);
    bookingSectionRef.current?.scrollIntoView({ behavior: "smooth" });
    showToast(`Selected "${service.name}"`, "success");
  };

  const handleToggleAddon = (addon) => {
    if (selectedAddons.some(a => a.id === addon.id)) {
      setSelectedAddons(selectedAddons.filter(a => a.id !== addon.id));
    } else {
      setSelectedAddons([...selectedAddons, { ...addon, qty: 1 }]);
    }
  };

  const handleSetAddonQty = (addon, nextQty) => {
    const qty = Math.max(0, Math.min(10, Number(nextQty) || 0));
    setSelectedAddons((prev) => {
      if (qty === 0) return prev.filter((a) => a.id !== addon.id);
      const exists = prev.some((a) => a.id === addon.id);
      if (exists) return prev.map((a) => (a.id === addon.id ? { ...a, qty } : a));
      return [...prev, { ...addon, qty }];
    });
  };

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) {
      showToast("Please enter a promo code.", "info");
      return;
    }
    if (PROMO_CODES[code]) {
      setAppliedPromo(PROMO_CODES[code]);
      showToast(`Promo Applied! ${PROMO_CODES[code].name}`, "success");
    } else {
      showToast("Invalid promo code. Spin the Lucky Wheel to win one!", "warning");
    }
  };

  const copyToClipboard = (text) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedAccount(true);
      showToast(`Copied ${text} to clipboard!`, "success");
      setTimeout(() => setCopiedAccount(false), 2500);
    }
  };

  const triggerConfetti = () => {
    if (typeof window.confetti === "function") {
      window.confetti({ particleCount: 90, spread: 80, origin: { y: 0.6, x: 0.2 }, colors: ["#f43f5e", "#fb7185", "#ffd1dc", "#d4af37"] });
      window.confetti({ particleCount: 90, spread: 80, origin: { y: 0.6, x: 0.8 }, colors: ["#f43f5e", "#fb7185", "#ffd1dc", "#d4af37"] });
    }
  };

  // COMPLETE BOOKING & PROCESS PAYMENT
  const handleInitiatePayment = (e) => {
    e.preventDefault();
    if (!clientInfo.name || !clientInfo.email || !clientInfo.phone) {
      showToast("Please enter your name, email, and phone number!", "warning");
      return;
    }
    if (!termsAccepted) {
      showToast("Please accept the terms to proceed.", "warning");
      return;
    }

    const bookingId = "TDL-" + Math.floor(10000 + Math.random() * 90000);
    const amountToPay = totals.amountToPayNow;

    const baseBooking = {
      id: bookingId,
      createdAt: new Date().toISOString(),
      clientName: clientInfo.name,
      clientEmail: clientInfo.email,
      clientPhone: clientInfo.phone,
      clientInstagram: clientInfo.instagram || "None",
      deliveryMode: clientInfo.deliveryMode,
      serviceName: selectedService.name,
      servicePrice: selectedService.price,
      addons: selectedAddons.map(a => {
        const qty = a.qty || 1;
        return `${a.name} × ${qty} (${formatNaira(a.price * qty)})`;
      }),
      addonsTotal: totals.addonsPrice,
      discountTotal: totals.discount,
      finalTotal: totals.finalTotal,
      depositPaid: paymentOption === "deposit" ? totals.deposit : totals.finalTotal,
      dueAtSalon: paymentOption === "deposit" ? totals.dueAtSalon : 0,
      paymentOption,
      paymentMethod,
      stylistName: "TDL Studio",
      date: selectedDate,
      time: selectedTime,
      notes: clientInfo.notes || "None"
    };

    // Case 1: PAYSTACK ONLINE
    if (paymentMethod === "paystack") {
      // Check if real Paystack Pop is available and key is configured
      if (typeof window.PaystackPop !== "undefined" && paystackKey && paystackKey.startsWith("pk_")) {
        try {
          setIsProcessingPayment(true);
          const handler = window.PaystackPop.setup({
            key: paystackKey,
            email: clientInfo.email,
            amount: amountToPay * 100, // Paystack amount is in kobo
            currency: "NGN",
            ref: "TDL-PSTK-" + Math.floor((Math.random() * 10000000) + 1),
            metadata: {
              custom_fields: [
                { display_name: "Customer Name", variable_name: "customer_name", value: clientInfo.name },
                { display_name: "Service", variable_name: "service", value: selectedService.name },
                { display_name: "Phone", variable_name: "phone", value: clientInfo.phone }
              ]
            },
            callback: function(response) {
              setIsProcessingPayment(false);
              finalizeConfirmedBooking(baseBooking, "Paid Online (Paystack Verified - Awaiting Owner Confirmation)", response.reference, amountToPay, "Pending Verification");
            },
            onClose: function() {
              setIsProcessingPayment(false);
              showToast("Paystack payment window closed.", "info");
            }
          });
          handler.openIframe();
          return;
        } catch (err) {
          console.warn("Paystack launch error:", err);
          setIsProcessingPayment(false);
        }
      }

      // If live Paystack key is not yet set or in demo mode, launch the interactive Nigerian Paystack checkout modal!
      setPendingPaymentBooking(baseBooking);
      setIsPaystackSimModalOpen(true);
      return;
    }

    // Case 2: DIRECT NIGERIAN BANK TRANSFER
    if (paymentMethod === "bank_transfer") {
      const transferRef = "TDL-TXF-" + Math.floor(100000 + Math.random() * 900000);
      finalizeConfirmedBooking(baseBooking, "Direct Bank Transfer (Awaiting Studio Credit Alert)", transferRef, amountToPay, "Pending Verification");
    }
  };

  const finalizeConfirmedBooking = (bookingData, paymentStatus, paymentReference, amountPaid, initialStatus = "Pending Verification") => {
    const completedBooking = {
      ...bookingData,
      paymentStatus,
      paymentReference,
      amountPaidOnline: amountPaid,
      status: initialStatus, // Stays "Pending Verification" until owner confirms credit alert!
      receiptGenerated: true,
      receiptGeneratedAt: new Date().toISOString()
    };

    const updated = [completedBooking, ...adminBookings];
    persistBookings(updated);

    setConfirmedBooking(completedBooking);
    setIsConfirmationOpen(true);
    setIsPaystackSimModalOpen(false);
    triggerConfetti();

    // 1. Play sound chime so owner hears it immediately
    if (ownerNotificationSettings.soundAlerts) {
      playNotificationChime();
    }

    // 2. Trigger desktop notification
    triggerBrowserNotification(completedBooking);

    // 3. Mark in owner activity feed & unread counter
    setLatestNotification(completedBooking);
    setUnreadCount(prev => prev + 1);

    // 4. Dispatch Email
    tryDispatchEmailReceipt(completedBooking);

    showToast(`Order #${completedBooking.id} submitted! Awaiting studio credit alert verification`, "info");

    // Reset Form
    setClientInfo({ name: "", email: "", phone: "", instagram: "", deliveryMode: "Drop-off at Studio (Ago Palace Way)", notes: "" });
    setTermsAccepted(false);
    setSelectedAddons([]);
    setAppliedPromo(null);
    setStep(1);
  };

  const handleAddToGoogleCalendar = (b) => {
    const booking = b || confirmedBooking;
    if (!booking) return;
    const title = encodeURIComponent(`The Damian Label: ${booking.serviceName}`);
    const details = encodeURIComponent(`Appointment at The Damian Label.\nRef: #${booking.id}\nLocation: ${SALON_INFO.address}\nPhone: ${SALON_INFO.phone}`);
    const location = encodeURIComponent(SALON_INFO.address);
    const dClean = booking.date.replace(/-/g, "");
    const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dClean}T100000Z/${dClean}T120000Z&details=${details}&location=${location}`;
    window.open(url, "_blank");
  };

  const handleDownloadICS = (b) => {
    const booking = b || confirmedBooking;
    if (!booking) return;
    const dClean = booking.date.replace(/-/g, "");
    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//The Damian Label//Lagos Studio//EN",
      "BEGIN:VEVENT",
      `SUMMARY:The Damian Label: ${booking.serviceName}`,
      `DESCRIPTION:Appointment at The Damian Label (#${booking.id})`,
      `LOCATION:${SALON_INFO.address}`,
      `DTSTART:${dClean}T100000Z`,
      `DTEND:${dClean}T120000Z`,
      "STATUS:CONFIRMED",
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const link = document.createElement("a");
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute("download", `TDL-Booking-${booking.id}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast("Downloaded .ICS Calendar file!", "success");
  };

  const displayedServices = useMemo(() => {
    if (activeCategory === "all") return SERVICES;
    return SERVICES.filter(s => s.category === activeCategory);
  }, [activeCategory]);

  const calendarDays = useMemo(() => {
    const now = new Date();
    const targetDate = new Date(now.getFullYear(), now.getMonth() + calendarOffset, 1);
    const year = targetDate.getFullYear();
    const month = targetDate.getMonth();
    const monthLabel = targetDate.toLocaleString("en-US", { month: "long", year: "numeric" });
    const firstDayIndex = targetDate.getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();
    const todayStr = getFormattedFutureDate(0);

    const days = [];
    for (let i = 0; i < firstDayIndex; i++) {
      days.push({ blank: true, key: `b-${i}` });
    }
    for (let d = 1; d <= totalDays; d++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      const dayDate = new Date(year, month, d);
      const dayOfWeek = dayDate.getDay();
      const isPast = dateStr < todayStr;
      const isDayClosed = !availability.workingDays.includes(dayOfWeek);
      const isDateBlocked = availability.blockedDates.includes(dateStr);
      const isDisabled = isPast || isDayClosed || isDateBlocked;

      days.push({
        blank: false,
        dayNum: d,
        dateStr,
        dayOfWeek,
        isDayClosed,
        isDateBlocked,
        isDisabled,
        isSelected: selectedDate === dateStr,
        key: dateStr
      });
    }
    return { monthLabel, days };
  }, [calendarOffset, selectedDate, availability]);

  const timeSlots = ["09:30 AM", "11:00 AM", "12:30 PM", "02:00 PM", "03:30 PM", "05:00 PM"];

  return (
    <div className="min-h-screen flex flex-col justify-between overflow-x-hidden w-full max-w-full">
      {/* UNIFIED STICKY HEADER - FULLY VISIBLE & PINNED ON SCROLL */}
      <div className="sticky top-0 z-50 w-full bg-white shadow-md transition-all">
        {/* 1. TOP ANNOUNCEMENT TICKER - INFINITE MARQUEE SCROLL */}
        <aside className="bg-zinc-950 text-stone-200 py-2 text-[11px] font-medium tracking-wider overflow-hidden">
          <div className="ticker-wrapper">
            <div className="ticker-track">
              {/* Duplicated for seamless loop */}
              {[0,1].map(i => (
                <span key={i} className="ticker-segment">
                  <span className="ticker-item">THE DAMIAN LABEL — Ago Palace Way, Lagos</span>
                  <span className="ticker-sep text-rose-400">·</span>
                  <span className="ticker-item">Wig Revamping &amp; Custom Wigging</span>
                  <span className="ticker-sep text-rose-400">·</span>
                  <span className="ticker-item">Lace Customization &amp; Glueless Units</span>
                  <span className="ticker-sep text-rose-400">·</span>
                  <span className="ticker-item">Acrylic, Gel-X &amp; Nail Art</span>
                  <span className="ticker-sep text-rose-400">·</span>
                  <span className="ticker-item">Open Mon – Sat, 9:00 AM – 6:30 PM</span>
                  <span className="ticker-sep text-rose-400">·</span>
                  <span className="ticker-item">Call / WhatsApp: +234 810 002 4096</span>
                  <span className="ticker-sep text-rose-400">·</span>
                </span>
              ))}
            </div>
          </div>
        </aside>

        {/* 2. NAVIGATION BAR */}
        <header className="glass-nav relative z-30 w-full">
          <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
            
            {/* Brand Logo & Name (Secret 3-Click on TDL Badge opens Owner Security Gate) */}
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); handleLogoClick(); }}
              className="flex items-center gap-2 flex-shrink-0 group cursor-pointer"
              title="The Damian Label — Ago Palace Way, Lagos">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl gradient-babe flex items-center justify-center text-white font-black text-xs sm:text-sm shadow-sm flex-shrink-0">
                TDL
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-base sm:text-xl font-black tracking-wider text-zinc-900 font-serif-lux whitespace-nowrap block">
                  THE DAMIAN LABEL
                </span>
                <span className="hidden sm:inline-block px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[10px] font-bold uppercase tracking-wider whitespace-nowrap">
                  Lagos
                </span>
              </div>
            </a>

            {/* Desktop Nav Links - Clean & Centered */}
            <nav className="hidden xl:flex items-center gap-5 2xl:gap-7 text-xs sm:text-sm font-semibold text-zinc-700 whitespace-nowrap flex-shrink min-w-0">
              <a href="#services" className="hover:text-rose-600 transition">Services &amp; Pricing</a>
              <a href="#transformations" className="hover:text-rose-600 transition">Before &amp; After</a>
              <a href="#booking" className="hover:text-rose-600 transition">Book Online</a>
              <a href="#nail-inspo" className="hover:text-rose-600 transition">Nail Inspo</a>
              <a href="#flier-section" className="hover:text-rose-600 transition">Our Flier</a>
              <a href="#faq" className="hover:text-rose-600 transition">FAQ &amp; Care</a>
              <a href="#reviews" className="hover:text-rose-600 transition">Reviews</a>
            </nav>

            {/* Desktop Action Controls - 100% Fully Visible on Tablet/Desktop, NEVER cut off */}
            <div className="hidden md:flex items-center gap-1.5 sm:gap-2 flex-shrink-0 whitespace-nowrap">
              {/* Instagram Icon - Official Logo */}
              <a 
                href={SALON_INFO.instagramUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] hover:opacity-90 hover:scale-110 active:scale-95 text-white shadow-xs transition flex items-center justify-center flex-shrink-0"
                title="Follow @the_damian_label on Instagram">
                <InstagramIcon className="w-4 h-4 fill-current" />
              </a>

              {/* TikTok Icon - Official Logo */}
              <a 
                href={SALON_INFO.tiktokUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black hover:bg-zinc-800 hover:scale-110 active:scale-95 text-white shadow-xs transition flex items-center justify-center flex-shrink-0"
                title="Follow @thedamianslabel on TikTok">
                <TikTokIcon className="w-4 h-4 fill-current" />
              </a>

              {/* WhatsApp Icon - Official Logo */}
              <a 
                href="https://wa.me/2348100024096" 
                target="_blank" 
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#25D366] hover:bg-[#20ba5a] hover:scale-110 active:scale-95 text-white shadow-xs transition flex items-center justify-center flex-shrink-0"
                title="Chat on WhatsApp (+234 810 002 4096)">
                <WhatsAppIcon className="w-4 h-4 fill-current" />
              </a>

              {/* Studio Ambient Music Play/Pause Toggle */}
              <button 
                type="button"
                onClick={toggleMusicPlay} 
                style={{
                  background: isPlayingMusic 
                    ? '#18181b' 
                    : '#ffffff',
                  border: isPlayingMusic ? '1px solid #18181b' : '1px solid #e4e4e7',
                  color: isPlayingMusic ? '#ffffff' : '#52525b'
                }}
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full transition flex items-center justify-center flex-shrink-0 cursor-pointer hover:border-rose-300 hover:text-rose-600" 
                title={isPlayingMusic ? "Ambient Music On (Click to Mute)" : "Play Ambient Music"}
                aria-label={isPlayingMusic ? "Mute ambient music" : "Play ambient music"}>
                {isPlayingMusic ? <VolumeOnIcon className="w-4 h-4" />:<VolumeOffIcon className="w-4 h-4" />}
              </button>

              {/* Book Appointment - Solid Hot Pink */}
              <button 
                type="button"
                onClick={() => { 
                  playCuteGirlySound(); 
                  bookingSectionRef.current?.scrollIntoView({ behavior: "smooth" }); 
                }}
                style={{
                  backgroundColor: '#e11d48',
                  background: 'linear-gradient(135deg, #e11d48 0%, #f43f5e 50%, #be123c 100%)',
                  color: '#ffffff',
                  boxShadow: '0 4px 20px rgba(225, 29, 72, 0.55), 0 0 15px rgba(244, 63, 94, 0.4)',
                  border: '1.5px solid rgba(255, 255, 255, 0.8)',
                  whiteSpace: 'nowrap'
                }}
                className="btn-book-slay-full inline-flex items-center justify-center px-5 py-2 sm:py-2.5 rounded-full text-white text-xs sm:text-sm whitespace-nowrap cursor-pointer flex-shrink-0 ml-1">
                <span style={{ color: '#ffffff' }}>
                  Book Now
                </span>
              </button>
            </div>

            {/* Mobile View: Compact Spin Pill (< sm) + Hamburger Button on Right */}
            <div className="flex md:hidden items-center gap-2">
              <button
                type="button"
                onClick={() => { playCuteBubblePop(); setIsSpinWheelOpen(true); }}
                className="sm:hidden px-3 py-2 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-[11px] font-bold whitespace-nowrap transition active:scale-95 cursor-pointer flex-shrink-0">
                {spinCount >= 2 ? "2/2 Used" : spinCount === 1 ? "1 Spin Left" : "Spin"}
              </button>
              <button 
                type="button"
                onClick={() => { playCuteBubblePop(); setIsMobileMenuOpen(!isMobileMenuOpen); }}
                className="w-10 h-10 rounded-2xl bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 flex items-center justify-center shadow-xs transition active:scale-95 cursor-pointer flex-shrink-0"
                aria-label="Toggle mobile menu"
                aria-expanded={isMobileMenuOpen}
                title="Open Studio Menu">
                {isMobileMenuOpen ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
                  </svg>
                )}
              </button>
            </div>

          </div>

          {/* MOBILE HAMBURGER MENU DRAWER */}
          {isMobileMenuOpen && (
            <div className="md:hidden bg-white border-t border-rose-100 shadow-2xl px-5 py-6 space-y-5 animate-drawer">
              {/* Primary Mobile CTA */}
              <div className="space-y-2">
                <button 
                  type="button"
                  onClick={() => { 
                    setIsMobileMenuOpen(false);
                    playCuteGirlySound(); 
                    bookingSectionRef.current?.scrollIntoView({ behavior: "smooth" }); 
                  }}
                  style={{
                    backgroundColor: '#e11d48',
                    background: 'linear-gradient(135deg, #e11d48 0%, #f43f5e 50%, #be123c 100%)',
                    color: '#ffffff',
                    boxShadow: '0 6px 20px rgba(225, 29, 72, 0.45)',
                    border: '1.5px solid rgba(255, 255, 255, 0.8)'
                  }}
                  className="w-full py-3.5 rounded-full text-white font-black text-sm shadow-xl active:scale-95 transition flex items-center justify-center gap-2 cursor-pointer">
                  <span>Book Appointment</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    playCuteBubblePop();
                    setIsSpinWheelOpen(true);
                  }}
                  className="w-full py-2.5 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold text-xs transition flex items-center justify-center cursor-pointer">
                  {spinCount >= 2 ? "Spin Wheel (2/2 Used Today)" : spinCount === 1 ? "Spin for Discount (1 Spin Left)" : "Spin for Discount"}
                </button>
              </div>

              {/* Navigation Links */}
              <div className="space-y-1 text-sm font-bold text-zinc-800">
                <a 
                  href="#services" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between p-3 rounded-2xl hover:bg-rose-50 transition">
                  <span>Services &amp; Pricing</span>
                  <span className="text-zinc-400 text-xs">→</span>
                </a>
                <a 
                  href="#transformations" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between p-3 rounded-2xl hover:bg-rose-50 transition">
                  <span>Before &amp; After Studio</span>
                  <span className="text-zinc-400 text-xs">→</span>
                </a>
                <a 
                  href="#booking" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between p-3 rounded-2xl hover:bg-rose-50 transition">
                  <span>Book Online</span>
                  <span className="text-zinc-400 text-xs">→</span>
                </a>
                <a 
                  href="#nail-inspo" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between p-3 rounded-2xl hover:bg-rose-50 transition">
                  <span>Send Nail Inspo</span>
                  <span className="text-zinc-400 text-xs">→</span>
                </a>
                <a 
                  href="#flier-section" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between p-3 rounded-2xl hover:bg-rose-50 transition">
                  <span>Studio Showcase</span>
                  <span className="text-zinc-400 text-xs">→</span>
                </a>
                <a 
                  href="#faq" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between p-3 rounded-2xl hover:bg-rose-50 transition">
                  <span>FAQ &amp; Aftercare</span>
                  <span className="text-zinc-400 text-xs">→</span>
                </a>
                <a 
                  href="#reviews" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between p-3 rounded-2xl hover:bg-rose-50 transition">
                  <span>Client Reviews</span>
                  <span className="text-zinc-400 text-xs">→</span>
                </a>
              </div>

              {/* Mobile Social & Contact */}
              <div className="pt-3 border-t border-rose-100 grid grid-cols-2 gap-2 text-xs font-bold">
                <a 
                  href="https://wa.me/2348100024096"
                  target="_blank"
                  className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-2xl bg-[#25D366] text-white shadow-xs">
                  <WhatsAppIcon className="w-4 h-4 fill-current" />
                  <span>WhatsApp</span>
                </a>
                <a 
                  href={SALON_INFO.instagramUrl}
                  target="_blank"
                  className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-2xl bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white shadow-xs">
                  <InstagramIcon className="w-4 h-4 fill-current" />
                  <span>Instagram</span>
                </a>
                <a 
                  href={SALON_INFO.tiktokUrl}
                  target="_blank"
                  className="col-span-2 flex items-center justify-center gap-2 py-2.5 px-3 rounded-2xl bg-black text-white shadow-xs">
                  <TikTokIcon className="w-4 h-4 fill-current" />
                  <span>Follow on TikTok (@thedamianslabel)</span>
                </a>
              </div>

              {/* Mobile Audio Controls */}
              <div className="pt-3 border-t border-rose-100 flex items-center justify-end text-xs text-zinc-700">
                <button 
                  type="button"
                  onClick={toggleMusicPlay}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-50 text-zinc-800 font-semibold border border-zinc-200 active:scale-95 transition">
                  {isPlayingMusic ? <VolumeOnIcon className="w-3.5 h-3.5 text-rose-600" />:<VolumeOffIcon className="w-3.5 h-3.5 text-zinc-500" />}
                  <span>{isPlayingMusic ? "Mute Ambient Audio" : "Play Ambient Audio"}</span>
                </button>
              </div>
            </div>
          )}
        </header>
      </div>

      {/* 3. HERO SECTION */}
      <section className="relative pt-14 pb-24 lg:pt-20 lg:pb-28 min-h-[calc(100vh-110px)] flex items-center overflow-hidden reveal-on-scroll">
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            
            <div className="lg:col-span-7 text-center lg:text-left space-y-7">
              <h1 className="text-4xl sm:text-6xl lg:text-[76px] font-black text-zinc-900 leading-[1.06] font-serif-lux tracking-tight">
                Give Your Wigs &amp; Nails The <span className="italic font-normal text-rose-700">Care</span> They Deserve.
              </h1>

              <p className="text-base sm:text-lg text-zinc-600 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
                Welcome to <strong>The Damian Label</strong> on Ago Palace Way, Lagos. We bring tired wigs back to life with deep steam revamping, glueless lace customization, hair ventilation, and clean sculpted acrylic and Gel-X nail sets.
              </p>

              {/* Restrained Service Tags */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1 text-xs font-medium">
                <span className="px-3.5 py-1.5 rounded-full bg-white border border-stone-200 text-zinc-700">Hair Revamping</span>
                <span className="px-3.5 py-1.5 rounded-full bg-white border border-stone-200 text-zinc-700">Wigging</span>
                <span className="px-3.5 py-1.5 rounded-full bg-white border border-stone-200 text-zinc-700">Hair Ventilation</span>
                <span className="px-3.5 py-1.5 rounded-full bg-white border border-stone-200 text-zinc-700">Acrylics &amp; Gel-X</span>
                <span className="px-3.5 py-1.5 rounded-full bg-white border border-stone-200 text-zinc-700">Glueless Wigs</span>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-4">
                <button 
                  type="button"
                  onClick={() => { playCuteGirlySound(); bookingSectionRef.current?.scrollIntoView({ behavior: "smooth" }); }}
                  className="btn-book-slay-full w-full sm:w-auto px-8 py-4 rounded-full text-white text-sm sm:text-base cursor-pointer">
                  <span>Book Appointment</span>
                </button>
                <a 
                  href="https://wa.me/2348100024096?text=Hello%20The%20Damian%20Label,%20I%20would%20like%20to%20book%20an%20appointment." 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-zinc-900 border border-stone-300 text-sm sm:text-base font-semibold hover:border-zinc-900 transition flex items-center justify-center gap-2">
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366] fill-current" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              <div className="pt-6 border-t border-rose-100 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-zinc-600">
                <div className="flex items-center gap-2">
                  <span className="text-amber-500 text-sm tracking-tight">★★★★★</span>
                  <span className="font-semibold text-zinc-800">Top Rated in Ago Palace Way</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-rose-400"></span>
                  <span className="font-semibold text-zinc-800">Instant Email Receipts</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-rose-400"></span>
                  <span className="font-semibold text-zinc-800">Drop-off &amp; Dispatch Delivery</span>
                </div>
              </div>
            </div>

            {/* Right Cutesy Pinterest Hair & Nail Inspo Collage */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-[500px] lg:max-w-[520px] rounded-[32px] bg-white/95 border border-rose-100 p-3 sm:p-3.5 shadow-[0_28px_70px_-18px_rgba(190,18,60,0.24)]">
                <div className="rounded-[22px] overflow-hidden bg-[#faf3f1]">
                  <img
                    src="images/hero-inspo-collage.jpg?v=2"
                    alt="The Damian Label — Cute Hair & Nail Inspiration Collage"
                    className="w-full h-auto aspect-[3/4] object-cover block"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. EDITORIAL CINEMA GALLERY REEL (FULL-VIEWPORT DEDICATED SHOWCASE) */}
      <section id="services" className="min-h-[calc(100vh-80px)] flex flex-col justify-center py-8 sm:py-10 bg-gradient-to-b from-[#faf6f4] via-white to-[#faf6f4] border-t border-rose-100/80 reveal-on-scroll overflow-hidden">
        {/* Editorial Header */}
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 mb-5 sm:mb-7">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 border-b border-stone-200/80 pb-4">
            <div>
              <p className="text-[10px] font-bold text-rose-600 uppercase tracking-[0.3em] mb-1">
                The Damian Label · Studio Archive
              </p>
              <h2 className="text-3xl sm:text-5xl font-black text-zinc-900 font-serif-lux leading-[1.04]">
                Our Recent <span className="italic font-normal text-rose-600">Work</span>
              </h2>
            </div>
          </div>
        </div>

        {/* Dual-Row Seamless Reel — Row 1: Hair & Wigs | Row 2: Nails */}
        {(() => {
          const allIndexed = STUDIO_WORK_SLIDES.map((slide, idx) => ({ slide, idx }));
          const hairBase = allIndexed.filter((e) => e.slide.group === "hair");
          const nailsBase = allIndexed.filter((e) => e.slide.group === "nails");
          // Strictly alternate black & brown/honey wigs so similar wigs are never side-by-side
          const hairHalf = [
            hairBase[0], // black glueless pin curls
            hairBase[1], // honey-brown pin curls
            hairBase[5], // deep wave side-part curls
            hairBase[2], // honey-highlighted bob
            hairBase[3], // black melt band
            hairBase[1], // honey-brown pin curls
            hairBase[4], // black revamp after
            hairBase[2], // honey-highlighted bob
            hairBase[5], // deep wave side-part curls
            hairBase[1], // honey-brown pin curls
            hairBase[0], // black glueless pin curls
            hairBase[2]  // honey-highlighted bob
          ].filter(Boolean);
          const nailsHalf = nailsBase;

          const renderCard = (entry, keySuffix) => {
            const isContain = entry.slide.fit === "contain";
            return (
              <button
                key={`${entry.slide.image}-${keySuffix}`}
                type="button"
                onClick={() => setLightboxIndex(entry.idx)}
                className="tdl-gallery-card group w-[195px] sm:w-[235px] lg:w-[255px] mx-2 sm:mx-2.5 text-left cursor-pointer focus:outline-none flex flex-col bg-white border border-stone-200/80">
                {/* Clean Photo Area — zero text overlaid on image */}
                <div className={`relative w-full h-[195px] sm:h-[245px] lg:h-[265px] overflow-hidden ${isContain ? "bg-[#f6f1ef]" : "bg-stone-100"}`}>
                  <img
                    src={entry.slide.image}
                    alt={entry.slide.title}
                    loading="lazy"
                    className={`w-full h-full ${isContain ? "object-contain p-1.5" : "object-cover object-center"} block`}
                  />
                  <div className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-white/90 backdrop-blur-md text-zinc-900 text-[9px] font-bold uppercase tracking-wider opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-sm">
                    View
                  </div>
                </div>
                {/* Dedicated Caption Band Below Image */}
                <div className="px-3.5 py-2.5 bg-white border-t border-stone-100 flex-1 flex flex-col justify-center min-h-[3.5rem]">
                  <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-rose-600 block">
                    {entry.slide.category}
                  </span>
                  <h3 className="text-xs sm:text-sm font-serif-lux font-semibold text-zinc-900 leading-snug mt-0.5 line-clamp-2">
                    {entry.slide.title}
                  </h3>
                </div>
              </button>
            );
          };

          return (
            <div className="space-y-9 sm:space-y-12 w-full">
              {/* Row 1 — Hair & Wigs (glides left) */}
              <div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-2.5 flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-600">
                    Hair &amp; Wigs
                  </span>
                </div>
                <div className="tdl-reel-viewport w-full py-1.5">
                  <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-[#faf6f4] to-transparent z-10" />
                  <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-[#faf6f4] to-transparent z-10" />
                  <div className="tdl-reel-track tdl-reel-left">
                    {hairHalf.map((entry, i) => renderCard(entry, `r1a-${i}`))}
                    {hairHalf.map((entry, i) => renderCard(entry, `r1b-${i}`))}
                  </div>
                </div>
              </div>

              {/* Row 2 — Nails & Nail Art (glides right) */}
              <div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-2.5 flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-600">
                    Nails &amp; Nail Art
                  </span>
                </div>
                <div className="tdl-reel-viewport w-full py-1.5">
                  <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-[#faf6f4] to-transparent z-10" />
                  <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-[#faf6f4] to-transparent z-10" />
                  <div className="tdl-reel-track tdl-reel-right">
                    {nailsHalf.map((entry, i) => renderCard(entry, `r2a-${i}`))}
                    {nailsHalf.map((entry, i) => renderCard(entry, `r2b-${i}`))}
                  </div>
                </div>
              </div>
            </div>
          );
        })()}
      </section>

      {/* 4A. OFFICIAL PRICELIST SECTION (OWN DEDICATED SPACE BELOW GALLERY) */}
      <section id="pricelist" className="py-20 bg-white border-t border-rose-100 reveal-on-scroll scroll-mt-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div>
            <div className="text-center max-w-xl mx-auto mb-10">
              <span className="text-[11px] font-bold text-rose-500 uppercase tracking-[0.22em] block mb-2">Transparent Pricing</span>
              <h3 className="text-3xl sm:text-4xl font-black text-zinc-900 font-serif-lux">The Damian Label Pricelist</h3>
              <p className="text-xs sm:text-sm text-zinc-500 mt-2">Enhance your natural beauty — all prices in Nigerian Naira (₦).</p>
            </div>

            <div className="rounded-[28px] border border-stone-200 bg-[#fcfaf9] shadow-lg p-6 sm:p-10 space-y-9">
              {/* Hairstyling */}
              <div>
                <h4 className="text-xl sm:text-2xl font-serif-lux font-semibold text-[#8c6b54] mb-4 pb-2 border-b border-stone-200">
                  Hairstyling
                </h4>
                <div className="space-y-3 text-sm">
                  {[
                    { name: "Revamping & Styling", price: "₦12,000" },
                    { name: "Stretching", price: "from ₦6,000" },
                    { name: "Tiwa wig", price: "₦15,000" },
                    { name: "Filling", price: "from ₦6,000" },
                    { name: "Wigging", price: "₦10,000" },
                    { name: "Glueless", price: "₦10,000" }
                  ].map((item) => (
                    <div key={item.name} className="flex items-baseline gap-2">
                      <span className="font-medium text-zinc-800 whitespace-nowrap">{item.name}</span>
                      <span className="flex-1 border-b border-dotted border-stone-300" />
                      <span className="font-bold text-zinc-900 whitespace-nowrap font-mono text-[13px]">{item.price}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Nails Table */}
              <div>
                <h4 className="text-xl sm:text-2xl font-serif-lux font-semibold text-[#8c6b54] mb-4 pb-2 border-b border-stone-200">
                  Nails
                </h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead>
                      <tr className="text-xs uppercase tracking-wider text-zinc-500 border-b border-stone-200">
                        <th className="py-2.5 pr-4 font-bold">Length</th>
                        <th className="py-2.5 px-4 font-bold text-center">Acrylic</th>
                        <th className="py-2.5 pl-4 font-bold text-right">Gel-X</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                      {[
                        { length: "Short", acrylic: "₦8,000", gelx: "₦6,000" },
                        { length: "Medium", acrylic: "₦11,000", gelx: "₦8,000" },
                        { length: "Long", acrylic: "₦13,000", gelx: "₦11,000" },
                        { length: "X-long", acrylic: "₦16,000", gelx: "₦12,000" }
                      ].map((row) => (
                        <tr key={row.length}>
                          <td className="py-3 pr-4 font-medium text-zinc-800">{row.length}</td>
                          <td className="py-3 px-4 text-center font-bold text-zinc-900 font-mono text-[13px]">{row.acrylic}</td>
                          <td className="py-3 pl-4 text-right font-bold text-zinc-900 font-mono text-[13px]">{row.gelx}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Design per finger & Toe */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg sm:text-xl font-serif-lux font-semibold text-[#8c6b54] mb-3 pb-2 border-b border-stone-200">
                    Design per finger
                  </h4>
                  <div className="space-y-2.5 text-sm">
                    {[
                      { name: "Chrome", price: "₦250" },
                      { name: "Charm", price: "₦250" },
                      { name: "3D flower", price: "₦250" },
                      { name: "Blooming gel", price: "₦250" },
                      { name: "French-tip", price: "₦200" }
                    ].map((item) => (
                      <div key={item.name} className="flex items-baseline gap-2">
                        <span className="font-medium text-zinc-800">{item.name}</span>
                        <span className="flex-1 border-b border-dotted border-stone-300" />
                        <span className="font-bold text-zinc-900 font-mono text-[13px]">{item.price}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-lg sm:text-xl font-serif-lux font-semibold text-[#8c6b54] mb-3 pb-2 border-b border-stone-200">
                    Toe
                  </h4>
                  <div className="space-y-2.5 text-sm">
                    {[
                      { name: "Big toe", price: "₦4,000" },
                      { name: "Painting", price: "₦3,000" },
                      { name: "Acrylic", price: "₦10,000" }
                    ].map((item) => (
                      <div key={item.name} className="flex items-baseline gap-2">
                        <span className="font-medium text-zinc-800">{item.name}</span>
                        <span className="flex-1 border-b border-dotted border-stone-300" />
                        <span className="font-bold text-zinc-900 font-mono text-[13px]">{item.price}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Note & CTA */}
              <div className="pt-5 border-t border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-zinc-600 leading-relaxed max-w-lg">
                  <strong className="text-zinc-900">N/B:</strong> Prices may vary depending on the length, volume and style you want on the hair. Same applies for nails.
                </p>
                <div className="flex items-center gap-2.5 flex-shrink-0">
                  <a
                    href="images/tdl-pricelist.jpg"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 rounded-full bg-white hover:bg-stone-100 text-zinc-800 border border-stone-300 text-xs font-semibold transition whitespace-nowrap">
                    View Flyer
                  </a>
                  <button
                    type="button"
                    onClick={() => bookingSectionRef.current?.scrollIntoView({ behavior: "smooth" })}
                    className="px-5 py-2.5 rounded-full gradient-babe text-white text-xs font-bold shadow-md hover:shadow-lg transition cursor-pointer whitespace-nowrap">
                    Book Appointment
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4B. BEFORE & AFTER TRANSFORMATIONS */}
      <section id="transformations" className="py-20 bg-gradient-to-b from-white via-rose-50/40 to-white border-t border-rose-100 reveal-on-scroll">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <span className="text-[11px] font-bold text-rose-600 uppercase tracking-[0.25em] block mb-2">
              Real Studio Results
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-zinc-900 font-serif-lux">
              Before &amp; <span className="italic font-normal text-rose-700">After</span>
            </h2>
            <p className="text-sm text-zinc-600 mt-2">
              Swipe or tap to reveal the difference professional steam revamping, needle ventilation, and acrylic nail sculpting makes!
            </p>
          </div>

          {/* 3 Stacked Transformation Selectors (Prices removed from buttons as requested) */}
          <div className="flex flex-col gap-2.5 sm:gap-3 max-w-xl mx-auto mb-8 sm:mb-10">
            {TRANSFORMATIONS.map((item, idx) => {
              const isSelected = transformationTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    playCuteBubblePop();
                    setTransformationTab(item.id);
                    setTransformationSlide("after");
                  }}
                  style={isSelected ? {
                    background: 'linear-gradient(135deg, #fff1f2 0%, #ffe4e6 100%)',
                    borderColor: '#f43f5e',
                    boxShadow: '0 6px 20px rgba(225, 29, 72, 0.15)'
                  } : {}}
                  className={`w-full p-3.5 sm:p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between text-left group ${
                    isSelected 
                      ? "border-rose-500 scale-[1.01]" 
                      : "bg-white/95 backdrop-blur-xs border-zinc-200 hover:border-rose-300 hover:bg-rose-50/40"
                  }`}>
                  <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                    <div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center text-xs font-black font-serif-lux tracking-wider flex-shrink-0 transition-transform ${
                      isSelected ? "bg-rose-600 text-white shadow-md scale-105" : "bg-rose-50 text-rose-700 group-hover:scale-105"
                    }`}>
                      {`0${idx + 1}`}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className="text-xs sm:text-sm font-black text-zinc-900 truncate">{item.title}</h4>
                        {isSelected && (
                          <span className="w-2 h-2 rounded-full bg-rose-600 flex-shrink-0" />
                        )}
                      </div>
                      <p className="text-[11px] sm:text-xs text-rose-600 font-bold mt-0.5 truncate">{item.tag}</p>
                    </div>
                  </div>
                  <div className="flex items-center flex-shrink-0 ml-3">
                    <span className={`px-3 py-1 rounded-full text-[11px] font-black transition-all ${
                      isSelected 
                        ? "bg-rose-600 text-white shadow-xs" 
                        : "bg-zinc-100 text-zinc-500 group-hover:bg-rose-100 group-hover:text-rose-700"
                    }`}>
                      {isSelected ?" Viewing" : "Select"}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Transformation Showcase (Expansive & Un-Caged!) */}
          {(() => {
            const activeTrans = TRANSFORMATIONS.find(t => t.id === transformationTab) || TRANSFORMATIONS[0];
            const isAfter = transformationSlide === "after";

            return (
              <div className="max-w-4xl mx-auto">
                
                {/* View Mode Switcher: [  Before Slay ] [  After Slay ] */}
                <div className="flex items-center justify-center gap-2 p-1.5 bg-white/95 backdrop-blur-md rounded-full w-full max-w-xs mx-auto mb-6 shadow-sm border border-rose-200">
                  <button
                    type="button"
                    onClick={() => { playCuteBubblePop(); setTransformationSlide("before"); }}
                    className={`flex-1 py-2.5 px-4 rounded-full text-xs font-black transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                      !isAfter
                        ? "bg-rose-600 text-white shadow-md scale-102"
                        : "text-zinc-600 hover:text-zinc-900"
                    }`}>
                    <span>Before</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => { playCuteBubblePop(); setTransformationSlide("after"); }}
                    className={`flex-1 py-2.5 px-4 rounded-full text-xs font-black transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                      isAfter
                        ? "bg-emerald-600 text-white shadow-md scale-102"
                        : "text-zinc-600 hover:text-zinc-900"
                    }`}>
                    <span>After</span>
                  </button>
                </div>

                {/* Grand Un-Caged Image Canvas */}
                <div 
                  style={{ touchAction: "pan-y" }}
                  className="relative h-[420px] sm:h-[540px] md:h-[620px] lg:h-[660px] w-full rounded-[28px] sm:rounded-[36px] overflow-hidden select-none shadow-2xl bg-zinc-950 cursor-grab active:cursor-grabbing group border border-rose-100/60"
                  onClick={() => {
                    if (didSwipeRef.current) {
                      didSwipeRef.current = false;
                      return;
                    }
                    playCuteBubblePop();
                    setTransformationSlide(prev => prev === "after" ? "before" : "after");
                  }}
                  onPointerDown={(e) => {
                    if (e.button !== undefined && e.button !== 0 && e.pointerType === "mouse") return;
                    didSwipeRef.current = false;
                    touchStartXRef.current = e.clientX;
                    touchStartYRef.current = e.clientY;
                  }}
                  onPointerUp={(e) => {
                    if (touchStartXRef.current === null) return;
                    const diffX = e.clientX - touchStartXRef.current;
                    const diffY = e.clientY - (touchStartYRef.current || 0);
                    touchStartXRef.current = null;
                    touchStartYRef.current = null;
                    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 28) {
                      didSwipeRef.current = true;
                      playCuteBubblePop();
                      if (diffX < 0) {
                        setTransformationSlide("after");
                      } else {
                        setTransformationSlide("before");
                      }
                    }
                  }}
                  onPointerCancel={() => {
                    touchStartXRef.current = null;
                    touchStartYRef.current = null;
                  }}>

                  {/* Before Image */}
                  <img 
                    src={activeTrans.beforeImage} 
                    alt={`${activeTrans.title} - Before`} 
                    draggable={false}
                    className={`absolute inset-0 w-full h-full pointer-events-none ${activeTrans.beforeImage.startsWith("images/") ? "object-contain" : "object-cover object-top sm:object-center"} transition-all duration-500 ease-out ${
                      !isAfter 
                        ? "opacity-100 scale-100" 
                        : "opacity-0 scale-95"
                    }`}
                  />

                  {/* After Image */}
                  <img 
                    src={activeTrans.afterImage} 
                    alt={`${activeTrans.title} - After Slay`} 
                    draggable={false}
                    className={`absolute inset-0 w-full h-full pointer-events-none ${activeTrans.afterImage.startsWith("images/") ? "object-contain" : "object-cover object-top sm:object-center"} transition-all duration-500 ease-out ${
                      isAfter 
                        ? "opacity-100 scale-100" 
                        : "opacity-0 scale-95"
                    }`}
                  />

                  {/* Gradient Vignette at bottom for clean overlay visibility */}
                  <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/35 to-transparent pointer-events-none" />

                  {/* Before Slay Badge - ONLY shown when BEFORE image is visible */}
                  {!isAfter && (
                    <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-10 px-4 py-2 rounded-full bg-rose-600/95 backdrop-blur-md text-white text-xs sm:text-sm font-black shadow-2xl flex items-center gap-2 animate-fadeIn border border-white/20">
                      <span>BEFORE</span>
                    </div>
                  )}

                  {/* After Slay Badge - ONLY shown when AFTER image is visible */}
                  {isAfter && (
                    <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 px-4 py-2 rounded-full bg-emerald-600/95 backdrop-blur-md text-white text-xs sm:text-sm font-black shadow-2xl flex items-center gap-2 animate-fadeIn border border-white/20">
                      <span>AFTER</span>
                    </div>
                  )}

                  {/* Left Chevron (Switch to Before) */}
                  <button
                    type="button"
                    aria-label="View Before Slay"
                    onClick={(e) => {
                      e.stopPropagation();
                      playCuteBubblePop();
                      setTransformationSlide("before");
                    }}
                    className={`absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                      !isAfter 
                        ? "bg-white/20 text-white/40 backdrop-blur-xs cursor-default" 
                        : "bg-black/55 hover:bg-rose-600 text-white shadow-2xl backdrop-blur-md hover:scale-110 active:scale-95 border border-white/20"
                    }`}>
                    <span className="text-2xl font-bold leading-none select-none">‹</span>
                  </button>

                  {/* Right Chevron (Switch to After) */}
                  <button
                    type="button"
                    aria-label="View After Slay"
                    onClick={(e) => {
                      e.stopPropagation();
                      playCuteBubblePop();
                      setTransformationSlide("after");
                    }}
                    className={`absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                      isAfter 
                        ? "bg-white/20 text-white/40 backdrop-blur-xs cursor-default" 
                        : "bg-black/55 hover:bg-emerald-600 text-white shadow-2xl backdrop-blur-md hover:scale-110 active:scale-95 border border-white/20"
                    }`}>
                    <span className="text-2xl font-bold leading-none select-none">›</span>
                  </button>

                  {/* Bottom Indicator & Swipe/Tap Hint */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 px-4 py-2 rounded-full bg-black/70 backdrop-blur-md text-white text-xs font-bold flex items-center gap-2.5 pointer-events-none shadow-xl border border-white/10">
                    <span className={`w-2.5 h-2.5 rounded-full transition-all ${!isAfter ? "bg-rose-500 scale-125" : "bg-white/40"}`} />
                    <span>{!isAfter ? "Before" : "After"}</span>
                    <span className={`w-2.5 h-2.5 rounded-full transition-all ${isAfter ? "bg-emerald-400 scale-125" : "bg-white/40"}`} />
                    <span className="text-white/60 text-[10px] sm:text-xs ml-1 font-medium">· Swipe or Tap to flip</span>
                  </div>
                </div>
              </div>
            );
          })()}

        </div>
      </section>

      {/* 5. STUDIO FAQ & AFTERCARE GUIDE */}
      <section id="faq" className="py-20 bg-gradient-to-b from-[#faf6f4] via-white to-[#faf6f4] border-y border-stone-200/80 reveal-on-scroll scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[11px] font-bold text-rose-600 uppercase tracking-[0.25em] block mb-2">Good to Know</span>
            <h2 className="text-3xl sm:text-5xl font-black text-zinc-900 font-serif-lux">
              FAQ &amp; <span className="italic font-normal text-rose-600">Aftercare</span> Guide
            </h2>
            <p className="text-sm text-zinc-600 mt-3 leading-relaxed">
              Everything you need to know before booking your session, plus simple care tips to keep your wigs and nails looking fresh.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Expandable FAQ Accordion */}
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-stone-200 mb-1">
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-900">Frequently Asked Questions</h3>
              </div>
              {(() => {
                const faqs = [
                  {
                    q: "How long does a wig revamp or customization take?",
                    a: "Standard turnaround for revamping, deep steam wash, and styling is 72 hours. Custom wigging and hair ventilation take 3–5 days depending on density and repair needed. Need it faster? Express 24-hour rush service is available on request."
                  },
                  {
                    q: "Can I send my wig via a dispatch rider in Lagos?",
                    a: "Yes. You can drop off at our Ago Palace Way studio or send your wig via Chowdeck, or any trusted rider. Just message us on WhatsApp with the rider's contact details when dispatching."
                  },
                  {
                    q: "How do I lock in my appointment slot?",
                    a: "Select your service and preferred date in our booking section, pay the ₦5,000 booking deposit (or full payment), and send proof on WhatsApp if transferring directly. Your slot is officially confirmed once credit is verified."
                  },
                  {
                    q: "Do prices change based on length, volume, or nail art?",
                    a: "Base rates are listed on our pricelist. Extra-long hair, very thick bundles, custom coloring, or intricate 3D charms/chrome nail art may adjust the final quote — upload photos in the Custom Order section for an exact quote first."
                  },
                  {
                    q: "How long do sculpted acrylics and gel sets last?",
                    a: "With proper care, our non-lifting acrylic and Gel-X sets typically last 3–4 weeks. We recommend avoiding harsh chemicals without gloves and applying cuticle oil daily to keep your nails healthy and glossy."
                  },
                  {
                    q: "What are your studio opening hours?",
                    a: "We are open Monday to Saturday from 9:00 AM to 6:30 PM at Ago Palace Way, Lagos. We are closed on Sundays."
                  },
                  {
                    q: "What happens if I am late for my appointment?",
                    a: "Please arrive on time for your scheduled slot. Lateness attracts a fine, and arriving significantly late may require rescheduling so we do not keep other clients waiting."
                  }
                ];

                return faqs.map((item, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div
                      key={item.q}
                      className={`rounded-2xl border transition-all overflow-hidden ${
                        isOpen
                          ? "bg-white border-rose-200 shadow-sm"
                          : "bg-white/80 border-stone-200 hover:border-rose-200"
                      }`}>
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer">
                        <span className="text-sm font-bold text-zinc-900 leading-snug">{item.q}</span>
                        <span className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 transition ${
                          isOpen ? "bg-rose-600 text-white" : "bg-stone-100 text-zinc-600"
                        }`}>
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-5 pt-0 text-xs sm:text-[13px] text-zinc-600 leading-relaxed border-t border-stone-100 mt-0 pt-3">
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                });
              })()}
            </div>

            {/* Right Column: Aftercare Guide Card */}
            <div className="lg:col-span-5">
              <div className="rounded-[28px] bg-white border border-stone-200 shadow-sm p-6 sm:p-7 space-y-5">
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-rose-600">Keep It Fresh</p>
                    <h3 className="text-xl sm:text-2xl font-serif-lux font-semibold text-zinc-900">Aftercare Guide</h3>
                  </div>
                  <div className="inline-flex p-1 rounded-full bg-stone-100 border border-stone-200">
                    <button
                      type="button"
                      onClick={() => setAftercareTab("wigs")}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                        aftercareTab === "wigs" ? "bg-zinc-900 text-white shadow-xs" : "text-zinc-600 hover:text-zinc-900"
                      }`}>
                      Wigs
                    </button>
                    <button
                      type="button"
                      onClick={() => setAftercareTab("nails")}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                        aftercareTab === "nails" ? "bg-rose-600 text-white shadow-xs" : "text-zinc-600 hover:text-zinc-900"
                      }`}>
                      Nails
                    </button>
                  </div>
                </div>

                <div className="space-y-3.5">
                  {(aftercareTab === "wigs"
                    ? [
                        { n: "01", title: "Sleep in satin or silk", desc: "Wrap curls in a silk bonnet or scarf at night to prevent friction, frizz, and tangling." },
                        { n: "02", title: "Detangle from the ends up", desc: "Use a wide-tooth comb starting at the tips, gently working upward to reduce shedding." },
                        { n: "03", title: "Keep pin curls clipped when resting", desc: "Store your wig on a mannequin stand or in a satin bag so barrel curls hold their bounce longer." },
                        { n: "04", title: "Go light on oils & heat", desc: "Apply just a drop of lightweight serum and always use heat protectant before pressing." }
                      ]
                    : [
                        { n: "01", title: "Apply cuticle oil daily", desc: "Massage a drop of nourishing oil around each nail bed to keep cuticles soft and polish glossy." },
                        { n: "02", title: "Protect with gloves", desc: "Wear gloves when washing dishes, cleaning, or using harsh detergents to prevent lifting." },
                        { n: "03", title: "Never use nails as tools", desc: "Avoid prying open cans or peeling stickers — use the pads of your fingers to prevent snaps." },
                        { n: "04", title: "Book timely fills or soak-offs", desc: "Return every 2–4 weeks for a neat infill or safe professional removal instead of peeling sets off." }
                      ]
                  ).map((tip) => (
                    <div key={tip.n} className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-[#faf7f6] border border-stone-100">
                      <span className="text-[11px] font-black font-mono text-rose-600 bg-rose-50 border border-rose-200 rounded-lg px-2 py-1 flex-shrink-0">
                        {tip.n}
                      </span>
                      <div>
                        <h4 className="text-xs sm:text-sm font-bold text-zinc-900">{tip.title}</h4>
                        <p className="text-[11px] sm:text-xs text-zinc-600 mt-0.5 leading-relaxed">{tip.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-stone-100 flex items-center justify-between gap-3">
                  <span className="text-xs text-zinc-500">Still have a question?</span>
                  <a
                    href={SALON_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#25D366] hover:bg-[#1fb959] text-white text-xs font-bold transition">
                    <WhatsAppIcon className="w-3.5 h-3.5 fill-current" />
                    <span>Ask on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5B. CUSTOM ORDER & MULTI-PHOTO INSPIRATION (NAILS & WIGS) */}
      <section id="nail-inspo" ref={nailInspoSectionRef} className="py-20 bg-white border-t border-rose-100 reveal-on-scroll scroll-mt-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs font-bold text-rose-600 uppercase tracking-[0.2em] block mb-2">Custom Order &amp; Reference</span>
            <h2 className="text-3xl sm:text-5xl font-black text-zinc-900 font-serif-lux">Send Your Inspiration</h2>
            <p className="text-sm text-zinc-600 mt-3 leading-relaxed">
              Upload one or multiple photos — for wigs, share the <strong>current state of your wig</strong> plus the <strong>style you want</strong>. For nails, drop your reference set and customization notes.
            </p>
          </div>

          {/* Nails vs Wig Switcher */}
          <div className="flex items-center justify-center gap-2 p-1.5 bg-stone-100 border border-stone-200 rounded-full max-w-xs mx-auto mb-8">
            <button
              type="button"
              onClick={() => setInspoType("nails")}
              className={`flex-1 py-2 px-4 rounded-full text-xs font-bold transition cursor-pointer ${
                inspoType === "nails" ? "bg-zinc-900 text-white shadow-sm" : "text-zinc-600 hover:text-zinc-900"
              }`}>
              Nails
            </button>
            <button
              type="button"
              onClick={() => setInspoType("wig")}
              className={`flex-1 py-2 px-4 rounded-full text-xs font-bold transition cursor-pointer ${
                inspoType === "wig" ? "bg-rose-600 text-white shadow-sm" : "text-zinc-600 hover:text-zinc-900"
              }`}>
              Wig / Hair
            </button>
          </div>

          <div className="rounded-[28px] border border-stone-200 bg-[#faf7f6] shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            {/* Left: Multi-Photo Upload & Preview Grid */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-white border-b lg:border-b-0 lg:border-r border-stone-200 space-y-4">
              <input
                type="file"
                ref={nailInspoInputRef}
                accept="image/*"
                multiple
                onChange={(e) => handleAddInspoFiles(e.target.files)}
                className="hidden"
              />

              {nailInspoPhotos.length > 0 ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-zinc-900">
                      {nailInspoPhotos.length} / 6 photo{nailInspoPhotos.length > 1 ? "s" : ""} added
                    </span>
                    <button
                      type="button"
                      onClick={handleClearNailInspo}
                      className="text-rose-600 hover:text-rose-700 font-semibold underline cursor-pointer">
                      Clear all
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {nailInspoPhotos.map((photo) => (
                      <div key={photo.id} className="rounded-2xl overflow-hidden border border-stone-200 bg-stone-50 flex flex-col">
                        <div className="relative aspect-[4/5] bg-stone-100 overflow-hidden">
                          <img
                            src={photo.url}
                            alt={photo.label}
                            className="w-full h-full object-cover block"
                          />
                          <button
                            type="button"
                            aria-label="Remove photo"
                            onClick={() => handleRemoveInspoPhoto(photo.id)}
                            className="absolute top-2 right-2 w-6 h-6 rounded-full bg-zinc-950/75 hover:bg-rose-600 text-white text-[11px] font-bold flex items-center justify-center cursor-pointer transition">
                            ✕
                          </button>
                          {photo.isGallery && (
                            <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-full bg-zinc-950/75 text-white text-[9px] font-bold uppercase tracking-wider">
                              Gallery
                            </span>
                          )}
                        </div>
                        <div className="p-2 bg-white border-t border-stone-100">
                          <select
                            value={photo.label}
                            onChange={(e) => handleUpdateInspoPhotoLabel(photo.id, e.target.value)}
                            className="w-full text-[11px] font-semibold text-zinc-700 bg-stone-50 border border-stone-200 rounded-lg px-2 py-1 focus:outline-none focus:ring-1 focus:ring-rose-400">
                            {inspoType === "wig" ? (
                              <>
                                <option value="Current Wig State">Current Wig State</option>
                                <option value="Desired Style">Desired Style</option>
                                <option value="Lace / Hairline">Lace / Hairline</option>
                                <option value="Extra Reference">Extra Reference</option>
                              </>
                            ) : (
                              <>
                                <option value="Nail Reference">Nail Reference</option>
                                <option value="Current Nails">Current Nails</option>
                                <option value="Color / Charm Inspo">Color / Charm Inspo</option>
                                <option value="Extra Reference">Extra Reference</option>
                              </>
                            )}
                          </select>
                        </div>
                      </div>
                    ))}

                    {nailInspoPhotos.length < 6 && (
                      <button
                        type="button"
                        onClick={() => nailInspoInputRef.current?.click()}
                        className="aspect-[4/5] rounded-2xl border-2 border-dashed border-stone-300 bg-stone-50 hover:border-rose-400 hover:bg-rose-50/40 flex flex-col items-center justify-center gap-1.5 text-zinc-600 transition cursor-pointer p-3 text-center">
                        <span className="text-2xl font-light leading-none">+</span>
                        <span className="text-[11px] font-bold">Add Another</span>
                        <span className="text-[9px] text-zinc-400">
                          {inspoType === "wig" ? "State / Style" : "Extra angle"}
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => nailInspoInputRef.current?.click()}
                  onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") nailInspoInputRef.current?.click(); }}
                  onDragOver={(e) => { e.preventDefault(); setIsDraggingInspo(true); }}
                  onDragLeave={() => setIsDraggingInspo(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDraggingInspo(false);
                    handleAddInspoFiles(e.dataTransfer && e.dataTransfer.files);
                  }}
                  className={`flex-1 min-h-[290px] rounded-2xl border-2 border-dashed flex flex-col items-center justify-center text-center p-6 transition cursor-pointer ${
                    isDraggingInspo
                      ? "border-rose-500 bg-rose-50"
                      : "border-stone-300 bg-stone-50/70 hover:border-rose-400 hover:bg-rose-50/30"
                  }`}>
                  <div className="w-14 h-14 rounded-2xl bg-white border border-stone-200 text-zinc-600 flex items-center justify-center mb-4 shadow-xs">
                    <UploadPhotoIcon className="w-7 h-7" />
                  </div>
                  <p className="text-sm font-bold text-zinc-900">
                    {inspoType === "wig"
                      ? "Upload photos of your wig & desired style"
                      : "Upload photos of the nails you want"}
                  </p>
                  <p className="text-xs text-zinc-500 mt-1.5 max-w-xs">
                    {inspoType === "wig"
                      ? "Select up to 6 photos — e.g. current wig state, lace hairline, and the style you want."
                      : "Select up to 6 photos from your gallery, or drag and drop images here."}
                  </p>
                  <span className="mt-5 px-5 py-2 rounded-full bg-zinc-900 text-white text-xs font-semibold">
                    Choose Photos
                  </span>
                  <p className="text-[10px] text-zinc-400 mt-3 uppercase tracking-wider">JPG, PNG, WEBP or HEIC · Up to 6 photos</p>
                </div>
              )}
            </div>

            {/* Right: Nails / Wig Details & Send */}
            <div className="lg:col-span-7 p-6 sm:p-8 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-zinc-700 uppercase tracking-wider mb-1.5">Your Name</label>
                  <input
                    type="text"
                    value={nailInspoForm.name}
                    onChange={(e) => setNailInspoForm({ ...nailInspoForm, name: e.target.value })}
                    placeholder="e.g. Amaka"
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-rose-400"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-zinc-700 uppercase tracking-wider mb-1.5">Phone / WhatsApp</label>
                  <input
                    type="tel"
                    value={nailInspoForm.phone}
                    onChange={(e) => setNailInspoForm({ ...nailInspoForm, phone: e.target.value })}
                    placeholder="0803 000 0000"
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-rose-400"
                  />
                </div>
              </div>

              {inspoType === "wig" ? (
                <>
                  <div>
                    <label className="block text-[11px] font-bold text-zinc-700 uppercase tracking-wider mb-2">Service Needed</label>
                    <div className="flex flex-wrap gap-2">
                      {["Revamping & Styling", "Stretching", "Tiwa Wig", "Filling", "Wigging", "Glueless"].map((svc) => (
                        <button
                          key={svc}
                          type="button"
                          onClick={() => setNailInspoForm({ ...nailInspoForm, wigService: svc })}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                            nailInspoForm.wigService === svc
                              ? "bg-rose-600 text-white border-rose-600"
                              : "bg-white text-zinc-700 border-stone-300 hover:border-rose-400"
                          }`}>
                          {svc}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold text-zinc-700 uppercase tracking-wider mb-1.5">Hair Length / Lace Type</label>
                      <input
                        type="text"
                        value={nailInspoForm.wigLength}
                        onChange={(e) => setNailInspoForm({ ...nailInspoForm, wigLength: e.target.value })}
                        placeholder="e.g. 22 inch, HD frontal / closure"
                        className="w-full px-4 py-2 rounded-xl border border-stone-300 bg-white text-xs focus:outline-none focus:ring-2 focus:ring-rose-400"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-zinc-700 uppercase tracking-wider mb-1.5">Preferred Date (Optional)</label>
                      <input
                        type="date"
                        value={nailInspoForm.preferredDate}
                        min={new Date().toISOString().slice(0, 10)}
                        onChange={(e) => setNailInspoForm({ ...nailInspoForm, preferredDate: e.target.value })}
                        className="w-full px-4 py-2 rounded-xl border border-stone-300 bg-white text-xs font-mono focus:outline-none focus:ring-2 focus:ring-rose-400"
                      />
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-[11px] font-bold text-zinc-700 uppercase tracking-wider mb-2">Preferred Shape</label>
                    <div className="flex flex-wrap gap-2">
                      {["Almond", "Coffin", "Square", "Stiletto", "Round / Oval"].map((shape) => (
                        <button
                          key={shape}
                          type="button"
                          onClick={() => setNailInspoForm({ ...nailInspoForm, shape })}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                            nailInspoForm.shape === shape
                              ? "bg-zinc-900 text-white border-zinc-900"
                              : "bg-white text-zinc-700 border-stone-300 hover:border-rose-400"
                          }`}>
                          {shape}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                    <div>
                      <label className="block text-[11px] font-bold text-zinc-700 uppercase tracking-wider mb-2">Preferred Length</label>
                      <div className="flex flex-wrap gap-2">
                        {["Short", "Medium", "Long", "XXL"].map((len) => (
                          <button
                            key={len}
                            type="button"
                            onClick={() => setNailInspoForm({ ...nailInspoForm, length: len })}
                            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                              nailInspoForm.length === len
                                ? "bg-rose-600 text-white border-rose-600"
                                : "bg-white text-zinc-700 border-stone-300 hover:border-rose-400"
                            }`}>
                            {len}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-zinc-700 uppercase tracking-wider mb-1.5">Preferred Date (Optional)</label>
                      <input
                        type="date"
                        value={nailInspoForm.preferredDate}
                        min={new Date().toISOString().slice(0, 10)}
                        onChange={(e) => setNailInspoForm({ ...nailInspoForm, preferredDate: e.target.value })}
                        className="w-full px-4 py-2 rounded-xl border border-stone-300 bg-white text-xs font-mono focus:outline-none focus:ring-2 focus:ring-rose-400"
                      />
                    </div>
                  </div>
                </>
              )}

              <div>
                <label className="block text-[11px] font-bold text-zinc-700 uppercase tracking-wider mb-1.5">
                  {inspoType === "wig" ? "Wig Condition & Style Notes" : "Color & Design Notes"}
                </label>
                <textarea
                  rows={3}
                  value={nailInspoForm.notes}
                  onChange={(e) => setNailInspoForm({ ...nailInspoForm, notes: e.target.value })}
                  placeholder={
                    inspoType === "wig"
                      ? "Describe the current state (tangled, shedding, bald patches) and the exact finish you want (pin curls, bone straight, glueless)..."
                      : "Share colors, French tip style, chrome finish, stones, 3D charms, or any adjustments you want..."
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-rose-400 resize-none"
                />
              </div>

              <div className="pt-2 space-y-2.5">
                {canShareInspoFile && (
                  <button
                    type="button"
                    onClick={handleShareNailInspoPhoto}
                    className="w-full py-3.5 px-6 rounded-full bg-[#25D366] hover:bg-[#1fb959] text-white font-bold text-xs sm:text-sm shadow-md transition flex items-center justify-center gap-2 cursor-pointer">
                    <WhatsAppIcon className="w-4 h-4 fill-current" />
                    <span>Share {uploadedInspoFiles.length > 1 ? `${uploadedInspoFiles.length} Photos` : "Photo"} Directly to WhatsApp</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleSendNailInspoWhatsApp}
                  className={`w-full py-3.5 px-6 rounded-full font-bold text-xs sm:text-sm transition flex items-center justify-center gap-2 cursor-pointer ${
                    canShareInspoFile
                      ? "bg-white hover:bg-zinc-50 text-zinc-900 border border-stone-300"
                      : "bg-[#25D366] hover:bg-[#1fb959] text-white shadow-md"
                  }`}>
                  <WhatsAppIcon className="w-4 h-4 fill-current" />
                  <span>
                    {canShareInspoFile
                      ? "Open WhatsApp Chat (+234 810 002 4096)"
                      : inspoType === "wig"
                      ? "Send Custom Wig Order on WhatsApp"
                      : "Send Custom Nail Order on WhatsApp"}
                  </span>
                </button>

                <p className="text-[11px] text-zinc-500 leading-relaxed text-center">
                  {uploadedInspoFiles.length > 0
                    ? canShareInspoFile
                      ? `On mobile, tap Share ${uploadedInspoFiles.length > 1 ? "Photos" : "Photo"} Directly to send all images straight into WhatsApp with your details.`
                      : `WhatsApp will open with your details pre-filled — tap the attach icon in WhatsApp to drop in your ${uploadedInspoFiles.length} photo${uploadedInspoFiles.length > 1 ? "s" : ""}.`
                    : "Upload up to 6 photos above, tag each one (e.g. Current Wig State / Desired Style), and send to our WhatsApp (+234 810 002 4096)."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. MAIN APPOINTMENT BOOKING ENGINE */}
      <section id="booking" ref={bookingSectionRef} className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[11px] font-bold text-rose-600 uppercase tracking-[0.25em] block mb-2">Appointments</span>
            <h2 className="text-3xl sm:text-5xl font-black text-zinc-900 font-serif-lux">Reserve Your Appointment</h2>
            <p className="text-sm text-zinc-600 mt-2">Ago Palace Way, Lagos. Select your service, pick your date &amp; drop-off time, and complete your reservation.</p>
          </div>

          {/* Progress Indicators */}
          <div className="max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-between relative">
              <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 h-0.5 bg-zinc-200 -z-0"></div>
              {[
                { s: 1, label: "Service" },
                { s: 2, label: "Date & Time" },
                { s: 3, label: "Pay & Confirm" }
              ].map(item => (
                <div key={item.s} className="flex flex-col items-center relative z-10">
                  <div className={`w-8 h-8 rounded-full font-bold flex items-center justify-center text-xs shadow-md transition ${
                    step === item.s ? 'gradient-babe text-white ring-4 ring-rose-200' :
                    step > item.s ? 'bg-emerald-500 text-white' : 'bg-zinc-200 text-zinc-500'
                  }`}>
                    {step > item.s ? '✓' : item.s}
                  </div>
                  <span className="text-[11px] font-bold text-zinc-700 mt-1">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Step Panels */}
            <div className="lg:col-span-8 glass-panel p-6 sm:p-10 rounded-[36px] shadow-xl border border-white">
              
              {/* STEP 1: SERVICE & DESIGN ADD-ONS (SYNCED TO OFFICIAL PRICELIST) */}
              {step === 1 && (
                <div className="space-y-6">
                  <div className="flex flex-wrap justify-between items-center gap-2 pb-4 border-b border-rose-100">
                    <div>
                      <h3 className="text-xl font-bold text-zinc-900">Step 1: Choose Service &amp; Nail Designs</h3>
                      <p className="text-xs text-zinc-500">Select directly from our official pricelist — Hairstyling, Acrylic, Gel-X, or Toe.</p>
                    </div>
                    <a href="#pricelist" className="text-xs text-rose-600 font-bold hover:underline">View Full Pricelist ↑</a>
                  </div>

                  {/* Interactive Pricelist Service Picker */}
                  <div className="space-y-3">
                    {["Hairstyling", "Acrylic Nails", "Gel-X Nails", "Toe"].map((cat) => (
                      <div key={cat}>
                        <h4 className="text-[11px] font-bold text-zinc-500 uppercase tracking-[0.18em] mb-2">{cat}</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {SERVICES.filter((s) => s.category === cat).map((svc) => {
                            const isSelected = selectedService && selectedService.id === svc.id;
                            return (
                              <button
                                key={svc.id}
                                type="button"
                                onClick={() => setSelectedService(svc)}
                                className={`flex items-center justify-between gap-3 p-3 rounded-2xl border text-left transition cursor-pointer ${
                                  isSelected
                                    ? "border-rose-500 bg-rose-50 ring-2 ring-rose-200 shadow-xs"
                                    : "border-zinc-200 bg-white hover:border-rose-300"
                                }`}>
                                <div className="min-w-0">
                                  <p className="text-xs sm:text-sm font-bold text-zinc-900 truncate">{svc.name}</p>
                                  <p className="text-[11px] text-zinc-500">{svc.duration}</p>
                                </div>
                                <span className={`text-sm font-black font-mono whitespace-nowrap ${isSelected ? "text-rose-600" : "text-zinc-900"}`}>
                                  {formatNaira(svc.price)}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Design Per Finger Add-ons with Finger Quantity Stepper */}
                  <div className="space-y-3 pt-2 border-t border-rose-100">
                    <div>
                      <h4 className="text-xs font-bold text-zinc-700 uppercase tracking-wider">Design Per Finger (Optional)</h4>
                      <p className="text-[11px] text-zinc-500 mt-0.5">Use + / − to choose how many fingers (up to 10) for each design — your total updates automatically.</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {ADDONS.map(addon => {
                        const existing = selectedAddons.find(a => a.id === addon.id);
                        const qty = existing ? (existing.qty || 1) : 0;
                        const isSelected = qty > 0;
                        return (
                          <div
                            key={addon.id}
                            className={`flex items-center justify-between gap-2 p-3 rounded-2xl border transition ${
                              isSelected ? "border-rose-400 bg-rose-50/80 shadow-sm" : "border-zinc-200 bg-white hover:border-rose-200"
                            }`}>
                            <div className="min-w-0">
                              <p className="text-xs sm:text-sm font-semibold text-zinc-800 truncate">{addon.name.replace(" (per finger)", "")}</p>
                              <p className="text-[11px] text-zinc-500 font-mono">
                                {formatNaira(addon.price)} / finger
                                {isSelected && (
                                  <span className="ml-1.5 text-rose-600 font-bold">= +{formatNaira(addon.price * qty)}</span>
                                )}
                              </p>
                            </div>
                            <div className="flex items-center gap-1.5 flex-shrink-0">
                              <button
                                type="button"
                                aria-label={`Decrease fingers for ${addon.name}`}
                                disabled={qty === 0}
                                onClick={() => handleSetAddonQty(addon, qty - 1)}
                                className="w-7 h-7 rounded-full border border-stone-300 bg-white hover:bg-stone-100 text-zinc-800 font-bold text-sm flex items-center justify-center cursor-pointer disabled:opacity-35 disabled:cursor-default transition">
                                −
                              </button>
                              <span className={`w-6 text-center text-xs font-black font-mono ${isSelected ? "text-rose-600" : "text-zinc-400"}`}>
                                {qty}
                              </span>
                              <button
                                type="button"
                                aria-label={`Increase fingers for ${addon.name}`}
                                disabled={qty >= 10}
                                onClick={() => handleSetAddonQty(addon, qty + 1)}
                                className="w-7 h-7 rounded-full bg-zinc-900 hover:bg-rose-600 text-white font-bold text-sm flex items-center justify-center cursor-pointer disabled:opacity-35 disabled:cursor-default transition">
                                +
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-rose-100 flex justify-end">
                    <button 
                      onClick={() => setStep(2)}
                      className="px-8 py-3.5 rounded-full gradient-babe text-white text-sm font-bold shadow-md hover:shadow-lg transition cursor-pointer">
                      Next: Pick Date &amp; Time →
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: DATE & TIME */}
              {step === 2 && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center pb-4 border-b border-rose-100">
                    <div>
                      <h3 className="text-xl font-bold text-zinc-900">Step 2: Select Date &amp; Drop-Off Time</h3>
                      <p className="text-xs text-zinc-500">{availability.customNotice || "Studio open Mon - Sat at Ago Palace Way, Lagos."}</p>
                    </div>
                    <button onClick={() => setStep(1)} className="text-xs text-zinc-500 hover:text-zinc-800 font-bold">← Back</button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                    <div className="md:col-span-7 bg-white p-5 rounded-3xl border border-rose-100 shadow-sm">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-bold text-zinc-900 text-sm font-serif-lux">{calendarDays.monthLabel}</h4>
                        <div className="flex items-center gap-1">
                          <button onClick={() => setCalendarOffset(Math.max(0, calendarOffset - 1))} className="w-8 h-8 rounded-full border border-zinc-200 flex items-center justify-center text-xs">‹</button>
                          <button onClick={() => setCalendarOffset(Math.min(3, calendarOffset + 1))} className="w-8 h-8 rounded-full border border-zinc-200 flex items-center justify-center text-xs">›</button>
                        </div>
                      </div>

                      <div className="grid grid-cols-7 text-center text-[10px] font-bold text-zinc-400 uppercase mb-2">
                        <span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span>
                      </div>

                      <div className="grid grid-cols-7 gap-1">
                        {calendarDays.days.map(d => d.blank ? (
                          <div key={d.key} className="h-10"></div>
                        ) : (
                          <button
                            key={d.key}
                            disabled={d.isDisabled}
                            onClick={() => setSelectedDate(d.dateStr)}
                            className={`h-11 rounded-2xl flex flex-col items-center justify-center text-sm font-semibold calendar-day ${
                              d.isDisabled ? 'disabled text-zinc-300' : 'text-zinc-800 cursor-pointer'
                            } ${d.isSelected ? 'selected' : ''}`}>
                            <span>{d.dayNum}</span>
                            {d.isDayClosed ? (
                              <span className="text-[9px] text-zinc-300 font-normal">Closed</span>
                            ) : d.isDateBlocked ? (
                              <span className="text-[9px] text-rose-400 font-semibold">Booked</span>
                            ) : null}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="md:col-span-5 space-y-3">
                      <h4 className="text-xs font-bold text-zinc-700 uppercase tracking-wider">Available Times</h4>
                      <div className="grid grid-cols-2 gap-2">
                        {timeSlots.map(time => {
                          const isSelected = selectedTime === time;
                          return (
                            <button
                              key={time}
                              onClick={() => setSelectedTime(time)}
                              className={`time-slot py-3 px-3 rounded-2xl border text-xs font-bold transition text-center ${
                                isSelected ? 'selected' : 'border-zinc-200 bg-white text-zinc-800'
                              }`}>
                              <div>{time}</div>
                              <span className="text-[10px] opacity-75 font-normal">Available</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2.5">
                    <span className="font-black uppercase tracking-wider text-[10px] px-2 py-0.5 rounded-full bg-amber-200/80 text-amber-900 flex-shrink-0 mt-0.5">Studio Policy</span>
                    <p className="leading-relaxed">
                      <strong>Lateness attracts a fine.</strong> Please arrive on time for your scheduled slot, or message us on WhatsApp ahead of time if you are running behind.
                    </p>
                  </div>

                  <div className="pt-6 border-t border-rose-100 flex justify-between items-center">
                    <button onClick={() => setStep(1)} className="px-6 py-3 rounded-full bg-zinc-100 text-zinc-700 text-sm font-bold">← Back</button>
                    <button onClick={() => setStep(3)} className="px-8 py-3.5 rounded-full gradient-babe text-white text-sm font-bold shadow-md">Next: Pay & Confirm →</button>
                  </div>
                </div>
              )}

              {/* STEP 3: CLIENT INFO & ONLINE PAYMENT */}
              {step === 3 && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center pb-4 border-b border-rose-100">
                    <div>
                      <h3 className="text-xl font-bold text-zinc-900">Step 3: Details & Secure Online Payment</h3>
                      <p className="text-xs text-zinc-500">Pay deposit or full amount online to immediately secure your slot.</p>
                    </div>
                    <button onClick={() => setStep(2)} className="text-xs text-zinc-500 hover:text-zinc-800 font-bold">← Back</button>
                  </div>

                  <form onSubmit={handleInitiatePayment} className="space-y-5">
                    {/* Customer Info */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-zinc-700 uppercase mb-1">Full Name *</label>
                        <input 
                          type="text" 
                          required 
                          value={clientInfo.name} 
                          onChange={(e) => setClientInfo({ ...clientInfo, name: e.target.value })}
                          placeholder="e.g. Chioma Okafor" 
                          className="w-full px-4 py-3 rounded-2xl border border-zinc-200 text-sm bg-white" 
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-zinc-700 uppercase mb-1">Email (For Payment Receipt) *</label>
                        <input 
                          type="email" 
                          required 
                          value={clientInfo.email} 
                          onChange={(e) => setClientInfo({ ...clientInfo, email: e.target.value })}
                          placeholder="chioma@example.com" 
                          className="w-full px-4 py-3 rounded-2xl border border-zinc-200 text-sm bg-white" 
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-zinc-700 uppercase mb-1">Phone / WhatsApp Number *</label>
                        <input 
                          type="tel" 
                          required 
                          value={clientInfo.phone} 
                          onChange={(e) => setClientInfo({ ...clientInfo, phone: e.target.value })}
                          placeholder="e.g. +234 810 002 4096" 
                          className="w-full px-4 py-3 rounded-2xl border border-zinc-200 text-sm bg-white" 
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-zinc-700 uppercase mb-1">Instagram Handle (Optional)</label>
                        <input 
                          type="text" 
                          value={clientInfo.instagram} 
                          onChange={(e) => setClientInfo({ ...clientInfo, instagram: e.target.value })}
                          placeholder="@yourhandle (optional)" 
                          className="w-full px-4 py-3 rounded-2xl border border-zinc-200 text-sm bg-white" 
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-zinc-700 uppercase mb-1">Wig Hand-off / Delivery Preference</label>
                      <select 
                        value={clientInfo.deliveryMode} 
                        onChange={(e) => setClientInfo({ ...clientInfo, deliveryMode: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl border border-zinc-200 text-sm bg-white">
                        <option value="Drop-off at Studio (Ago Palace Way)">Drop-off in person at Ago Palace Way Studio</option>
                        <option value="Dispatch Rider Delivery">Sending via Dispatch Rider (Gokada / Chowdeck / Kwik)</option>
                        <option value="Studio Appointment (Nails & Wig Fitting)">Studio Appointment (Nails & Wig Fitting on site)</option>
                      </select>
                    </div>

                    {/* PAYMENT AMOUNT SELECTOR */}
                    <div className="p-4 rounded-3xl bg-rose-50/60 border border-rose-200 space-y-3">
                      <span className="text-xs font-black text-rose-600 uppercase tracking-wider block">1. Select Payment Option</span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <label className={`p-4 rounded-2xl border-2 cursor-pointer transition flex items-center justify-between ${
                          paymentOption === "deposit" ? 'border-rose-500 bg-white shadow-sm' : 'border-zinc-200 bg-white/70'
                        }`}>
                          <div className="flex items-center gap-3">
                            <input 
                              type="radio" 
                              name="paymentOption" 
                              checked={paymentOption === "deposit"} 
                              onChange={() => setPaymentOption("deposit")} 
                              className="text-rose-500 focus:ring-rose-400" 
                            />
                            <div>
                              <p className="text-xs font-bold text-zinc-900">Lock Slot Deposit</p>
                              <p className="text-[11px] text-zinc-500">Balance paid at pickup</p>
                            </div>
                          </div>
                          <span className="text-base font-black text-rose-600">{formatNaira(totals.deposit)}</span>
                        </label>

                        <label className={`p-4 rounded-2xl border-2 cursor-pointer transition flex items-center justify-between ${
                          paymentOption === "full" ? 'border-rose-500 bg-white shadow-sm' : 'border-zinc-200 bg-white/70'
                        }`}>
                          <div className="flex items-center gap-3">
                            <input 
                              type="radio" 
                              name="paymentOption" 
                              checked={paymentOption === "full"} 
                              onChange={() => setPaymentOption("full")} 
                              className="text-rose-500 focus:ring-rose-400" 
                            />
                            <div>
                              <p className="text-xs font-bold text-zinc-900">Pay Full Amount</p>
                              <p className="text-[11px] text-zinc-500">Zero balance due later</p>
                            </div>
                          </div>
                          <span className="text-base font-black text-rose-600">{formatNaira(totals.finalTotal)}</span>
                        </label>
                      </div>
                    </div>

                    {/* PAYMENT METHOD SELECTOR */}
                    <div className="p-4 rounded-3xl bg-white border border-zinc-200 space-y-3">
                      <span className="text-xs font-black text-zinc-700 uppercase tracking-wider block">2. Choose Payment Method</span>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {/* Option A: Paystack Online */}
                        <div 
                          onClick={() => setPaymentMethod("paystack")}
                          className={`p-4 rounded-2xl border-2 cursor-pointer transition ${
                            paymentMethod === "paystack" ? 'border-emerald-500 bg-emerald-50/50 shadow-sm' : 'border-zinc-200 hover:border-zinc-300'
                          }`}>
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-zinc-900 text-sm">Pay Online (Paystack)</span>
                            </div>
                            <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">Instant</span>
                          </div>
                          <p className="text-xs text-zinc-500">Pay instantly with Nigerian Debit Cards (Mastercard, Visa, Verve), Bank Transfer, or USSD.</p>
                        </div>

                        {/* Option B: Direct Bank Transfer */}
                        <div 
                          onClick={() => setPaymentMethod("bank_transfer")}
                          className={`p-4 rounded-2xl border-2 cursor-pointer transition ${
                            paymentMethod === "bank_transfer" ? 'border-rose-500 bg-rose-50/50 shadow-sm' : 'border-zinc-200 hover:border-zinc-300'
                          }`}>
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-zinc-900 text-sm">Direct Bank Transfer</span>
                            </div>
                            <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-rose-100 text-rose-800">Studio Bank</span>
                          </div>
                          <p className="text-xs text-zinc-500">Transfer directly to our Moniepoint studio account and share proof via WhatsApp.</p>
                        </div>
                      </div>

                      {/* Studio Bank Details preview if Direct Transfer is selected */}
                      {paymentMethod === "bank_transfer" && (
                        <div className="mt-3 p-4 rounded-2xl bg-zinc-50 border border-zinc-200 text-xs space-y-2 animate-fade-in">
                          <p className="font-bold text-zinc-800">Studio Account Details:</p>
                          <div className="flex justify-between items-center bg-white p-2.5 rounded-xl border border-zinc-200">
                            <div>
                              <p className="text-[11px] text-zinc-500">Bank: <strong>{bankDetails.bankName}</strong></p>
                              <p className="text-[11px] text-zinc-500">Account Name: <strong>{bankDetails.accountName}</strong></p>
                              <p className="text-sm font-black text-rose-600 font-mono tracking-wider">{bankDetails.accountNumber}</p>
                            </div>
                            <button 
                              type="button" 
                              onClick={() => copyToClipboard(bankDetails.accountNumber)} 
                              className="px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold text-xs transition border border-rose-200">
                              {copiedAccount ? "Copied! ✓" : "Copy Account"}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Promo Code */}
                    <div>
                      <label className="block text-xs font-bold text-zinc-700 uppercase mb-1">VIP Promo Code</label>
                      <div className="flex gap-2">
                        <input 
                          type="text" 
                          value={promoInput} 
                          onChange={(e) => setPromoInput(e.target.value)}
                          placeholder="Enter your promo code here..." 
                          className="flex-1 px-4 py-2.5 rounded-2xl border border-zinc-200 text-sm uppercase bg-white font-mono" 
                        />
                        <button type="button" onClick={handleApplyPromo} className="px-5 py-2.5 rounded-2xl bg-zinc-900 text-white text-xs font-bold">Apply</button>
                      </div>
                    </div>

                    <label className="flex items-start gap-3 cursor-pointer text-xs text-zinc-600">
                      <input type="checkbox" checked={termsAccepted} onChange={(e) => setTermsAccepted(e.target.checked)} className="mt-1" />
                      <span>I understand that online payment of <strong>{formatNaira(totals.amountToPayNow)}</strong> confirms and locks my slot with The Damian Label, and that <strong>lateness attracts a fine</strong>.</span>
                    </label>

                    <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2.5">
                    <span className="font-black uppercase tracking-wider text-[10px] px-2 py-0.5 rounded-full bg-amber-200/80 text-amber-900 flex-shrink-0 mt-0.5">Studio Policy</span>
                    <p className="leading-relaxed">
                      <strong>Lateness attracts a fine.</strong> Please arrive on time for your scheduled slot, or message us on WhatsApp ahead of time if you are running behind.
                    </p>
                  </div>

                  <div className="pt-6 border-t border-rose-100 flex justify-between items-center">
                      <button type="button" onClick={() => setStep(2)} className="px-6 py-3 rounded-full bg-zinc-100 text-sm font-bold">← Back</button>
                      <button 
                        type="submit" 
                        disabled={isProcessingPayment}
                        className={`px-10 py-4 rounded-full text-white text-base font-black shadow-xl hover:shadow-2xl transition flex items-center gap-2 ${
                          paymentMethod === "paystack" ? 'bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800' : 'gradient-babe'
                        }`}>
                        {isProcessingPayment ? (
                          <span>Connecting Paystack...</span>
                        ) : paymentMethod === "paystack" ? (
                          <>
                            <span>Pay {formatNaira(totals.amountToPayNow)} Online via Paystack</span>
                          </>
                        ) : (
                          <>
                            <span>Complete & Confirm Bank Transfer ({formatNaira(totals.amountToPayNow)})</span>
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              )}

            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:col-span-4 sticky top-28">
              <div className="glass-panel p-6 rounded-[32px] shadow-lg border border-white">
                <h3 className="text-base font-bold text-zinc-900 border-b border-rose-100 pb-3 mb-4 flex items-center justify-between">
                  <span>Booking Summary</span>
                  <span className="text-xs bg-rose-100 text-rose-700 px-2 py-0.5 rounded-full font-semibold">Step {step} of 3</span>
                </h3>

                {selectedService && (
                  <div className="flex items-center gap-3 mb-4">
                    <img src={selectedService.image} className="w-14 h-14 rounded-2xl object-cover" />
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] font-bold text-rose-500 uppercase">{selectedService.category}</p>
                      <h4 className="text-sm font-bold text-zinc-900 truncate">{selectedService.name}</h4>
                      <span className="text-xs text-zinc-500">{selectedService.duration}</span>
                    </div>
                    <span className="text-sm font-bold text-zinc-900">{formatNaira(selectedService.price)}</span>
                  </div>
                )}

                {selectedAddons.length > 0 && (
                  <div className="space-y-1.5 mb-4 pt-3 border-t border-rose-50">
                    <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider block">Nail Designs:</span>
                    {selectedAddons.map(a => {
                      const qty = a.qty || 1;
                      return (
                        <div key={a.id} className="flex justify-between text-xs text-zinc-600">
                          <span className="truncate mr-2">
                            + {a.name.replace(" (per finger)", "")} × {qty} {qty === 1 ? "finger" : "fingers"}
                          </span>
                          <span className="font-semibold text-zinc-800 font-mono whitespace-nowrap">+{formatNaira(a.price * qty)}</span>
                        </div>
                      );
                    })}
                  </div>
                )}

                {selectedDate && selectedTime && (
                  <div className="py-2.5 px-3 rounded-2xl bg-rose-50/50 border border-rose-100 flex items-center justify-between text-xs mb-4">
                    <span className="text-zinc-500 font-medium">Date & Time:</span>
                    <span className="font-bold text-rose-600">{formatReadableDate(selectedDate)} @ {selectedTime}</span>
                  </div>
                )}

                <div className="space-y-2 pt-3 border-t border-rose-100 text-xs">
                  <div className="flex justify-between text-zinc-600">
                    <span>Subtotal</span>
                    <span className="font-semibold text-zinc-800">{formatNaira(totals.subtotal)}</span>
                  </div>

                  {totals.discount > 0 && (
                    <div className="flex justify-between text-emerald-600 font-medium">
                      <span>Discount ({appliedPromo.name})</span>
                      <span>-{formatNaira(totals.discount)}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-sm font-black text-zinc-900 pt-2 border-t border-rose-100">
                    <span>Total Service Value</span>
                    <span className="text-rose-600 font-extrabold text-base">{formatNaira(totals.finalTotal)}</span>
                  </div>

                  <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200 mt-3 text-xs">
                    <div className="flex justify-between font-black text-emerald-900 mb-1">
                      <span>Amount Due Today:</span>
                      <span className="text-emerald-700 text-sm">{formatNaira(totals.amountToPayNow)}</span>
                    </div>
                    {paymentOption === "deposit" && (
                      <div className="flex justify-between text-[11px] text-zinc-600 pt-1 border-t border-emerald-200">
                        <span>Balance due upon delivery:</span>
                        <span className="font-bold text-zinc-800">{formatNaira(totals.dueAtSalon)}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 7. OFFICIAL FLIER SHOWCASE */}
      <section id="flier-section" className="py-20 bg-white border-t border-rose-100 reveal-on-scroll">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-black text-rose-500 uppercase tracking-widest block mb-1">Our Official Flier & Lookbook</span>
            <h2 className="text-3xl sm:text-5xl font-black text-zinc-900 font-serif-lux">The Damian Label Showcase</h2>
            <p className="text-sm text-zinc-600 mt-2">Ago Palace Way, Lagos. Hair Revamping, Wigging, Hair Ventilation, Glueless Wigs & Acrylic Nails.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 text-center">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-rose-200 inline-block max-w-sm">
                <img src="flier.jpg" alt="TDL Official Flier" className="w-full h-auto" />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="p-6 rounded-3xl bg-rose-50/70 border border-rose-200 space-y-3">
                <h3 className="text-xl font-bold text-zinc-900 font-serif-lux">Studio Details:</h3>
                <p className="text-sm text-zinc-700"><strong>Location:</strong> Ago Palace Way, Lagos, Nigeria</p>
                <p className="text-sm text-zinc-700"><strong>Call / WhatsApp:</strong> <a href="tel:+2348100024096" className="text-rose-600 font-bold underline">+234 810 002 4096</a></p>
                <p className="text-sm text-zinc-700"><strong>Opening Hours:</strong> Monday – Saturday: 9:00 AM – 6:30 PM (Sundays Closed)</p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-2xl bg-white border border-zinc-200 shadow-sm">
                  <span className="text-[11px] font-black tracking-widest text-rose-600 mb-1.5 block">01</span>
                  <h4 className="font-bold text-zinc-900">Hair Revamping</h4>
                  <p className="text-zinc-500">Restores shine, silkiness, and bounce to dry or tangled wigs.</p>
                </div>
                <div className="p-4 rounded-2xl bg-white border border-zinc-200 shadow-sm">
                  <span className="text-[11px] font-black tracking-widest text-rose-600 mb-1.5 block">02</span>
                  <h4 className="font-bold text-zinc-900">Hair Ventilation</h4>
                  <p className="text-zinc-500">Reconstructs balding closures and frontals strand-by-strand.</p>
                </div>
                <div className="p-4 rounded-2xl bg-white border border-zinc-200 shadow-sm">
                  <span className="text-[11px] font-black tracking-widest text-rose-600 mb-1.5 block">03</span>
                  <h4 className="font-bold text-zinc-900">Glueless Wigs</h4>
                  <p className="text-zinc-500">Bleached knots, plucked natural hairline, and elastic bands.</p>
                </div>
                <div className="p-4 rounded-2xl bg-white border border-zinc-200 shadow-sm">
                  <span className="text-[11px] font-black tracking-widest text-rose-600 mb-1.5 block">04</span>
                  <h4 className="font-bold text-zinc-900">Nails (Acrylics & Gel)</h4>
                  <p className="text-zinc-500">Sculpted full sets, French chrome, 3D crystals and floral art.</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a 
                  href="https://wa.me/2348100024096" 
                  target="_blank" 
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-xs shadow-md transition">
                  <WhatsAppIcon className="w-4 h-4 fill-current" />
                  <span>WhatsApp (+234 810 002 4096)</span>
                </a>
                <a 
                  href={SALON_INFO.instagramUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white font-bold text-xs shadow-md hover:opacity-90 transition">
                  <InstagramIcon className="w-4 h-4 fill-current" />
                  <span>Follow @the_damian_label on Instagram</span>
                </a>
                <a 
                  href={SALON_INFO.tiktokUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-black text-white font-bold text-xs shadow-md hover:bg-zinc-800 transition">
                  <TikTokIcon className="w-4 h-4 fill-current" />
                  <span>Follow @thedamianslabel on TikTok</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CLIENT REVIEWS */}
      <section id="reviews" className="py-20 bg-rose-50/40 reveal-on-scroll">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[11px] font-bold text-rose-600 uppercase tracking-[0.25em] block mb-2">Testimonials</span>
            <h2 className="text-3xl sm:text-5xl font-black text-zinc-900 font-serif-lux">Client Reviews</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                text: "TDL revived my 4-year-old bone straight wig that I almost threw away! The silk press and silicon treatment brought back mirror shine. Best revamp studio on Ago Palace Way!",
                name: "Amaka Eze",
                badge: "Deluxe Revamp • Ago Palace",
                init: "A"
              },
              {
                text: "The glueless wig customization is 10/10. Bleached knots look completely invisible on my skin. Plus my acrylic nails lasted 4 weeks without a single crack. Definitely coming back!",
                name: "Gloria Obasi",
                badge: "Glueless Wig + Acrylics",
                init: "G"
              },
              {
                text: "My frontal was completely balding in the center. TDL ventilated fresh human hair and you can't even tell it was ever damaged. Saved me buying a new ₦150,000 frontal!",
                name: "Blessing Okon",
                badge: "Hair Ventilation Specialist",
                init: "B"
              }
            ].map((rev, i) => (
              <div key={i} className="p-8 rounded-[32px] bg-white border border-rose-100 shadow-sm">
                <div className="text-amber-400 text-sm mb-3">★★★★★</div>
                <p className="text-sm text-zinc-700 italic leading-relaxed mb-6">"{rev.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full gradient-babe text-white font-bold flex items-center justify-center text-sm">
                    {rev.init}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-zinc-900">{rev.name}</p>
                    <p className="text-[11px] text-rose-500 font-medium">{rev.badge}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. VIP NEWSLETTER */}
      <section className="py-16 gradient-dark-lux text-white text-center space-y-6">
        <div className="max-w-4xl mx-auto px-4">
          <span className="text-[11px] font-bold text-rose-300 uppercase tracking-[0.25em] block mb-2">
            Stay Updated
          </span>
          <h2 className="text-3xl sm:text-5xl font-black font-serif-lux">Join The Damian Label List</h2>
          <p className="text-sm text-zinc-300 max-w-lg mx-auto">
            Hear first about seasonal offers, priority festive bookings, and studio updates.
          </p>

          <form 
            onSubmit={(e) => {
              e.preventDefault();
              if (newsletterEmail) {
                showToast("Welcome to TDL VIP Club! Check your inbox for exclusive perks", "success");
                setNewsletterEmail("");
              }
            }} 
            className="max-w-md mx-auto flex gap-2 pt-2">
            <input 
              type="email" 
              required 
              value={newsletterEmail} 
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Enter your email address" 
              className="flex-1 px-5 py-3 rounded-full bg-white/10 border border-white/20 text-white placeholder-zinc-400 focus:outline-none focus:border-rose-400 text-sm" 
            />
            <button type="submit" className="px-7 py-3 rounded-full gradient-babe text-white font-bold text-sm shadow-lg hover:shadow-xl transition">
              Join 
            </button>
          </form>
        </div>
      </section>

      {/* 10. FOOTER */}
      <footer className="relative bg-zinc-950 text-zinc-400 pt-12 sm:pt-14 pb-20 md:pb-8 border-t border-zinc-800/80 overflow-hidden">
        {/* Subtle ambient rose glow at top edge */}
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[540px] h-px bg-gradient-to-r from-transparent via-rose-500/45 to-transparent" />

        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8 md:gap-x-12 md:gap-y-10 lg:gap-x-12 xl:gap-x-16 pb-9 sm:pb-10">

            {/* Brand */}
            <div className="col-span-2 md:col-span-1 flex items-center justify-between md:justify-center pb-6 md:pb-0 border-b border-zinc-900 md:border-b-0">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-2xl gradient-babe flex items-center justify-center text-white font-black text-xs tracking-wider leading-none shadow-lg shadow-rose-950/50 flex-shrink-0">
                  TDL
                </div>
                <div className="flex flex-col items-start md:items-center justify-center text-left md:text-center gap-1">
                  <span className="text-base font-bold text-white font-serif-lux tracking-[0.06em] leading-none whitespace-nowrap">
                    THE DAMIAN LABEL
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-zinc-400 leading-none whitespace-nowrap">
                    Lagos Hair &amp; Nail Atelier
                  </span>
                </div>
              </div>
              <a
                href="#booking"
                className="md:hidden px-3.5 py-2 rounded-full bg-rose-600 hover:bg-rose-500 text-white text-[11px] font-bold tracking-wide whitespace-nowrap transition shadow-md shadow-rose-950/40">
                Book Now
              </a>
            </div>

            {/* Explore */}
            <div className="col-span-1 space-y-3.5">
              <h4 className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.22em]">Explore</h4>
              <ul className="space-y-3 text-xs leading-relaxed">
                <li><a href="#services" className="text-zinc-300 hover:text-white transition">Services &amp; Pricing</a></li>
                <li><a href="#transformations" className="text-zinc-300 hover:text-white transition">Before &amp; After</a></li>
                <li><a href="#faq" className="text-zinc-300 hover:text-white transition">FAQ &amp; Care</a></li>
                <li><a href="#nail-inspo" className="text-zinc-300 hover:text-white transition">Send Nail Inspo</a></li>
                <li><a href="#booking" className="text-zinc-300 hover:text-white transition">Book Online</a></li>
                <li><a href="#reviews" className="text-zinc-300 hover:text-white transition">Client Reviews</a></li>
              </ul>
            </div>

            {/* Visit the Studio */}
            <div className="col-span-1 space-y-3.5">
              <h4 className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.22em]">Visit the Studio</h4>
              <div className="space-y-3.5 text-xs leading-loose">
                <p className="leading-relaxed">
                  <span className="text-zinc-100 font-semibold block">Ago Palace Way</span>
                  <span className="text-zinc-500">Lagos, Nigeria</span>
                </p>
                <div className="space-y-2 text-zinc-300 leading-relaxed">
                  <p><span className="text-zinc-500">Mon – Sat:</span> 9:00 AM – 6:30 PM</p>
                  <p><span className="text-zinc-500">Sunday:</span> Closed</p>
                </div>
                <p className="text-zinc-500 text-[11px] leading-relaxed">
                  Walk-in drop-off &amp; Lagos dispatch delivery available.
                </p>
              </div>
            </div>

            {/* Direct Concierge / Contact */}
            <div className="col-span-2 md:col-span-1">
              <div className="rounded-2xl bg-zinc-900/60 border border-zinc-800/80 p-4 sm:p-5 space-y-3">
                <h4 className="text-[10px] font-bold text-rose-400 uppercase tracking-[0.22em]">Studio Concierge</h4>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Have a custom wig request or dispatch rider on the way? Reach us directly.
                </p>
                <div className="space-y-2 pt-0.5 text-xs">
                  <a
                    href="tel:+2348100024096"
                    className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-zinc-950/80 hover:bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-200 transition">
                    <span className="font-medium">{SALON_INFO.phoneFormatted}</span>
                    <span className="text-zinc-500">Call →</span>
                  </a>
                  <a
                    href={SALON_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-zinc-950/80 hover:bg-emerald-950/40 border border-zinc-800 hover:border-emerald-500/40 text-zinc-200 transition">
                    <span className="inline-flex items-center gap-2 font-medium">
                      <WhatsAppIcon className="w-3.5 h-3.5 text-emerald-400 fill-current" />
                      <span>WhatsApp Studio</span>
                    </span>
                    <span className="text-zinc-500">→</span>
                  </a>
                  <a
                    href={SALON_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-zinc-950/80 hover:bg-pink-950/40 border border-zinc-800 hover:border-pink-500/40 text-zinc-200 transition">
                    <span className="inline-flex items-center gap-2 font-medium">
                      <InstagramIcon className="w-3.5 h-3.5 text-pink-400 fill-current" />
                      <span>{SALON_INFO.instagram}</span>
                    </span>
                    <span className="text-zinc-500">→</span>
                  </a>
                  <a
                    href={SALON_INFO.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-zinc-950/80 hover:bg-zinc-900 border border-zinc-800 hover:border-zinc-600 text-zinc-200 transition">
                    <span className="inline-flex items-center gap-2 font-medium">
                      <TikTokIcon className="w-3.5 h-3.5 text-zinc-300 fill-current" />
                      <span>{SALON_INFO.tiktok}</span>
                    </span>
                    <span className="text-zinc-500">→</span>
                  </a>
                </div>
              </div>
            </div>

          </div>

          {/* Subtle Divider & Bottom Bar */}
          <div className="h-px w-full bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
          <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-1.5 text-[11px] text-zinc-500 text-center sm:text-left">
            <p>© {new Date().getFullYear()} The Damian Label. All rights reserved.</p>
            <p>Ago Palace Way, Lagos, Nigeria</p>
          </div>
        </div>
      </footer>

      {/* 11. CONFIRMATION SUCCESS MODAL WITH PAYMENT DETAILS */}
      {isConfirmationOpen && confirmedBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-backdrop">
          <div className="bg-white rounded-[36px] max-w-lg w-full p-8 shadow-2xl relative text-center">
            {confirmedBooking.status === "Pending Verification" ? (
              <>
                <div className="w-16 h-16 mx-auto rounded-full bg-amber-100 text-amber-800 flex items-center justify-center text-xs font-black tracking-widest uppercase shadow-sm mb-4">WAIT</div>
                <span className="inline-block px-3.5 py-1 bg-amber-100 text-amber-900 border border-amber-300 rounded-full text-xs font-bold mb-2">
                   Payment Submitted — Pending Studio Credit Alert Verification
                </span>
                <h3 className="text-2xl font-black text-zinc-900 font-serif-lux mb-1">Slot Held! Verifying Credit Alert</h3>
                <p className="text-xs text-zinc-600 mb-4">Reference ID: <strong className="text-rose-600">#{confirmedBooking.id}</strong></p>
                
                <div className="p-3 bg-amber-50 rounded-2xl border border-amber-200 text-xs text-amber-900 mb-4 text-left leading-relaxed">
                  <strong>Notice:</strong> Your appointment slot is provisionally held. <strong>The Damian Label</strong> verifies all incoming bank credit alerts before officially confirming and locking the calendar schedule. Please share your debit alert or Paystack receipt on WhatsApp for instant confirmation.
                </div>
              </>
            ) : (
              <>
                <div className="w-16 h-16 mx-auto rounded-full gradient-babe text-white flex items-center justify-center text-2xl font-bold shadow-lg mb-4">✓</div>
                <span className="inline-block px-3.5 py-1 bg-emerald-100 text-emerald-800 border border-emerald-300 rounded-full text-xs font-bold mb-2">
                   Payment Verified &amp; Schedule Locked!
                </span>
                <h3 className="text-2xl font-black text-zinc-900 font-serif-lux mb-1">Your Booking is Confirmed!</h3>
                <p className="text-xs text-zinc-600 mb-4">Reference ID: <strong className="text-rose-600">#{confirmedBooking.id}</strong></p>
              </>
            )}

            <div className="bg-rose-50/70 p-4 rounded-2xl border border-rose-200 text-xs text-left space-y-2 mb-4">
              <div className="flex justify-between"><span>Service:</span><b>{confirmedBooking.serviceName}</b></div>
              <div className="flex justify-between"><span>Studio:</span><b>{SALON_INFO.name} (Ago Palace Way)</b></div>
              <div className="flex justify-between"><span>Date & Time:</span><b className="text-rose-600">{formatReadableDate(confirmedBooking.date)} @ {confirmedBooking.time}</b></div>
              <div className="flex justify-between"><span>Delivery Method:</span><b className="text-zinc-800">{confirmedBooking.deliveryMode}</b></div>
              
              <div className="pt-2 border-t border-rose-200 flex justify-between font-bold">
                <span>Verification Status:</span>
                <span className={`px-2 py-0.5 rounded-full text-[11px] ${
                  confirmedBooking.status === "Pending Verification" 
                    ? "text-amber-800 bg-amber-100 border border-amber-300" 
                    : "text-emerald-700 bg-emerald-100"
                }`}>
                  {confirmedBooking.status === "Pending Verification" 
                    ? "Awaiting Studio Credit Alert" 
                    : "Verified & Locked ✓"}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Amount Paid:</span>
                <b className="text-emerald-600 text-sm">{formatNaira(confirmedBooking.amountPaidOnline)}</b>
              </div>
              {confirmedBooking.dueAtSalon > 0 && (
                <div className="flex justify-between text-amber-800 font-bold">
                  <span>Balance due at delivery:</span>
                  <span>{formatNaira(confirmedBooking.dueAtSalon)}</span>
                </div>
              )}
              {confirmedBooking.paymentReference && (
                <div className="flex justify-between text-[11px] text-zinc-500 font-mono">
                  <span>Payment Ref:</span>
                  <span>{confirmedBooking.paymentReference}</span>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2 mb-3">
              <button 
                onClick={() => handleOpenPrintReceipt(confirmedBooking)} 
                className="py-2.5 px-3 rounded-xl border text-xs font-bold bg-white text-zinc-800 hover:border-rose-300 flex items-center justify-center gap-1 shadow-xs">
                <span>Print Receipt</span>
              </button>
              <button onClick={() => handleAddToGoogleCalendar(confirmedBooking)} className="py-2.5 px-3 rounded-xl border text-xs font-bold bg-white text-zinc-800 hover:border-rose-300 flex items-center justify-center gap-1">
                <span>Google Calendar</span>
              </button>
            </div>

            <a 
              href={buildOwnerBookingWhatsAppUrl(confirmedBooking)} 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full mb-2 py-3 rounded-2xl bg-[#25D366] hover:bg-[#1fb959] text-white font-bold text-xs shadow-md flex items-center justify-center gap-2">
              <WhatsAppIcon className="w-4 h-4 fill-current" />
              <span>Send Booking &amp; Proof on WhatsApp (+234 810 002 4096)</span>
            </a>

            <button onClick={() => setIsConfirmationOpen(false)} className="w-full py-2.5 rounded-2xl bg-zinc-100 hover:bg-zinc-200 text-zinc-700 font-bold text-xs">
              Back to Website
            </button>
          </div>
        </div>
      )}

      {/* 12. PAYSTACK CHECKOUT POPUP (DEMO / SIMULATION MODAL) */}
      {isPaystackSimModalOpen && pendingPaymentBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-backdrop animate-fade-in">
          <div className="bg-white rounded-[32px] max-w-md w-full p-6 shadow-2xl border border-emerald-300 relative text-left">
            
            {/* Paystack Header */}
            <div className="flex items-center justify-between pb-4 border-b border-zinc-100 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white font-black text-xs">
                  P
                </div>
                <div>
                  <h4 className="text-sm font-black text-zinc-900">Paystack Checkout</h4>
                  <p className="text-[10px] text-zinc-400">Secured by Paystack Payments (Nigeria)</p>
                </div>
              </div>
              <button 
                onClick={() => setIsPaystackSimModalOpen(false)} 
                className="w-7 h-7 rounded-full bg-zinc-100 text-zinc-600 flex items-center justify-center text-xs font-bold">
                ✕
              </button>
            </div>

            {/* Transaction Info */}
            <div className="bg-emerald-50/70 p-4 rounded-2xl border border-emerald-200 mb-4 text-xs">
              <div className="flex justify-between text-zinc-600 mb-1">
                <span>Paying To:</span>
                <strong className="text-zinc-900">THE DAMIAN LABEL</strong>
              </div>
              <div className="flex justify-between text-zinc-600 mb-1">
                <span>Customer Email:</span>
                <span>{pendingPaymentBooking.clientEmail}</span>
              </div>
              <div className="flex justify-between text-base font-black text-emerald-800 pt-2 border-t border-emerald-200">
                <span>Amount:</span>
                <span>{formatNaira(totals.amountToPayNow)}</span>
              </div>
            </div>

            {/* Payment Channels */}
            <p className="text-xs font-bold text-zinc-700 mb-2">Simulate Nigerian Payment Method:</p>
            <div className="space-y-2 mb-6">
              <button
                type="button"
                onClick={() => {
                  const ref = "PSTK-CARD-" + Math.floor(100000 + Math.random() * 900000);
                  finalizeConfirmedBooking(pendingPaymentBooking, "Debit Card (Pending Credit Alert)", ref, totals.amountToPayNow, "Pending Verification");
                }}
                className="w-full p-3.5 rounded-xl border border-zinc-200 hover:border-emerald-500 bg-white hover:bg-emerald-50/50 text-left transition flex items-center justify-between text-xs font-bold text-zinc-800">
                <div className="flex items-center gap-2">
                  <span>Pay with Nigerian Debit Card (Verve / Mastercard / Visa)</span>
                </div>
                <span className="text-emerald-600">→</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const ref = "PSTK-TXF-" + Math.floor(100000 + Math.random() * 900000);
                  finalizeConfirmedBooking(pendingPaymentBooking, "Bank Transfer (Pending Credit Alert)", ref, totals.amountToPayNow, "Pending Verification");
                }}
                className="w-full p-3.5 rounded-xl border border-zinc-200 hover:border-emerald-500 bg-white hover:bg-emerald-50/50 text-left transition flex items-center justify-between text-xs font-bold text-zinc-800">
                <div className="flex items-center gap-2">
                  <span>Pay with Instant Bank Transfer (Virtual Account)</span>
                </div>
                <span className="text-emerald-600">→</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const ref = "PSTK-USSD-" + Math.floor(100000 + Math.random() * 900000);
                  finalizeConfirmedBooking(pendingPaymentBooking, "USSD (Pending Credit Alert)", ref, totals.amountToPayNow, "Pending Verification");
                }}
                className="w-full p-3.5 rounded-xl border border-zinc-200 hover:border-emerald-500 bg-white hover:bg-emerald-50/50 text-left transition flex items-center justify-between text-xs font-bold text-zinc-800">
                <div className="flex items-center gap-2">
                  <span>Pay with USSD (*737#, *919#, etc.)</span>
                </div>
                <span className="text-emerald-600">→</span>
              </button>
            </div>

            <p className="text-[11px] text-zinc-400 text-center">
               <em>Studio Owner: To route real customer funds directly to your Nigerian bank, paste your Paystack Public Key in the Owner Portal!</em>
            </p>
          </div>
        </div>
      )}

      {/* 13. OWNER ADMIN PORTAL MODAL WITH PAYSTACK & BANK SETTINGS */}
      {isAdminOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-backdrop">
          <div className="bg-white rounded-[36px] max-w-4xl w-full p-8 shadow-2xl relative max-h-[85vh] overflow-y-auto">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6">
              <div>
                <h3 className="text-xl font-bold font-serif-lux flex items-center gap-2">
                  <span>The Damian Label — Owner Portal</span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-mono font-bold">Authenticated</span>
                </h3>
                <p className="text-xs text-zinc-500">Ago Palace Way, Lagos • Live Appointments &amp; Payment Management</p>
              </div>
              <div className="flex items-center gap-2 self-end sm:self-auto">
                <button 
                  type="button" 
                  onClick={handleOwnerLogout}
                  className="px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs flex items-center gap-1 transition cursor-pointer border border-rose-200"
                  title="Lock session and log out">
                  <span>Lock &amp; Log Out</span>
                </button>
                <button 
                  type="button"
                  onClick={() => setIsAdminOpen(false)} 
                  className="w-8 h-8 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-600 font-black text-sm flex items-center justify-center cursor-pointer">
                  ✕
                </button>
              </div>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
              <div className="p-4 bg-rose-50 rounded-2xl border border-rose-100">
                <span className="text-xs text-zinc-500">Total Bookings</span>
                <p className="text-xl font-black text-zinc-900">{adminBookings.length}</p>
              </div>
              <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                <span className="text-xs text-emerald-700">Online Paid</span>
                <p className="text-xl font-black text-emerald-700">{adminBookings.filter(b => b.paymentStatus && b.paymentStatus.includes("Paid")).length}</p>
              </div>
              <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100">
                <span className="text-xs text-amber-700">Funds Collected (₦)</span>
                <p className="text-xl font-black text-amber-700">{formatNaira(adminBookings.reduce((sum, b) => sum + getCollectedAmount(b), 0))}</p>
              </div>
              <div className="p-4 bg-zinc-50 rounded-2xl border border-zinc-200">
                <span className="text-xs text-zinc-500">Projected Revenue</span>
                <p className="text-xl font-black text-rose-600">{formatNaira(adminBookings.reduce((sum, b) => sum + (b.finalTotal || 0), 0))}</p>
              </div>
            </div>

            {/* ADMIN SUB-TABS */}
            <div className="flex border-b border-zinc-200 mb-6 gap-2 overflow-x-auto pb-2">
              <button
                type="button"
                onClick={() => setAdminTab("bookings")}
                className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 whitespace-nowrap transition ${
                  adminTab === "bookings" 
                    ? "bg-rose-600 text-white shadow-sm" 
                    : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
                }`}>
                <span>Orders &amp; Payment Verification</span>
                {adminBookings.filter(b => b.status === "Pending Verification").length > 0 && (
                  <span className="bg-amber-400 text-zinc-950 px-2 py-0.5 rounded-full text-[10px] font-black">
                    {adminBookings.filter(b => b.status === "Pending Verification").length} PENDING
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setAdminTab("availability")}
                className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 whitespace-nowrap transition ${
                  adminTab === "availability" 
                    ? "bg-rose-600 text-white shadow-sm" 
                    : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
                }`}>
                <span>Working Days &amp; Availability</span>
              </button>

              <button
                type="button"
                onClick={() => setAdminTab("payments")}
                className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 whitespace-nowrap transition ${
                  adminTab === "payments" 
                    ? "bg-rose-600 text-white shadow-sm" 
                    : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
                }`}>
                <span>Bank &amp; Paystack Keys</span>
              </button>

              <button
                type="button"
                onClick={() => setAdminTab("alerts")}
                className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 whitespace-nowrap transition ${
                  adminTab === "alerts" 
                    ? "bg-rose-600 text-white shadow-sm" 
                    : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
                }`}>
                <span>Sound &amp; Alerts</span>
              </button>

              <button
                type="button"
                onClick={() => setAdminTab("analytics")}
                className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 whitespace-nowrap transition ${
                  adminTab === "analytics" 
                    ? "bg-rose-600 text-white shadow-sm" 
                    : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
                }`}>
                <span>Sales Analytics</span>
              </button>

              <button
                type="button"
                onClick={() => setAdminTab("security")}
                className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 whitespace-nowrap transition ${
                  adminTab === "security" 
                    ? "bg-rose-600 text-white shadow-sm" 
                    : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
                }`}>
                <span>Security &amp; PIN</span>
              </button>
            </div>

            {/* TAB: SALES ANALYTICS — Daily / Weekly / Monthly */}
            {adminTab === "analytics" && (() => {
              // ── Helpers ──────────────────────────────────────────────
              const toDateStr = (iso) => (iso || "").slice(0, 10); // "YYYY-MM-DD"
              const getWeekBounds = (dateStr) => {
                const d = new Date(dateStr);
                const day = d.getDay(); // 0=Sun
                const mon = new Date(d); mon.setDate(d.getDate() - ((day + 6) % 7));
                const sun = new Date(mon); sun.setDate(mon.getDate() + 6);
                return { mon, sun };
              };
              const fmt = (n) => formatNaira(n);
              const fmtDate = (str) => {
                if (!str) return "";
                const [y, m, d] = str.split("-");
                const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
                return `${d} ${months[+m-1]} ${y}`;
              };
              const dayNames = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];

              // ── Booking helpers ───────────────────────────────────────
              // Use booking.date (the appointment date, "YYYY-MM-DD" or display)
              // Also fall back to receiptGeneratedAt for the booking-received date
              const getBookingDay = (b) => {
                // Prefer appointment date, fallback to booking creation date
                const raw = b.date || toDateStr(b.receiptGeneratedAt);
                // Normalize "Thursday, Nov 20 2026" → YYYY-MM-DD
                if (raw && raw.match(/^\d{4}-\d{2}-\d{2}$/)) return raw;
                // Try parsing display format
                try {
                  const parsed = new Date(raw);
                  if (!isNaN(parsed)) return parsed.toISOString().slice(0, 10);
                } catch {}
                return toDateStr(b.receiptGeneratedAt);
              };

              // ── Daily ────────────────────────────────────────────────
              const dailyBookings = adminBookings.filter(b => getBookingDay(b) === analyticsDate);
              const dailyRevenue = dailyBookings.reduce((s, b) => s + getCollectedAmount(b), 0);
              const dailyProjected = dailyBookings.reduce((s, b) => s + (b.finalTotal || 0), 0);

              // ── Weekly ───────────────────────────────────────────────
              const { mon, sun } = getWeekBounds(analyticsDate);
              const weekDays = Array.from({ length: 7 }, (_, i) => {
                const d = new Date(mon); d.setDate(mon.getDate() + i);
                return d.toISOString().slice(0, 10);
              });
              const weeklyData = weekDays.map((day, i) => {
                const bs = adminBookings.filter(b => getBookingDay(b) === day);
                return {
                  day: dayNames[i],
                  date: day,
                  count: bs.length,
                  revenue: bs.reduce((s, b) => s + getCollectedAmount(b), 0),
                  projected: bs.reduce((s, b) => s + (b.finalTotal || 0), 0),
                  confirmed: bs.filter(b => b.status === "Confirmed").length
                };
              });
              const weekTotal = weeklyData.reduce((s, d) => s + d.revenue, 0);
              const weekOrders = weeklyData.reduce((s, d) => s + d.count, 0);
              const weekMax = Math.max(...weeklyData.map(d => d.revenue), 1);

              // ── Monthly ──────────────────────────────────────────────
              const [selYear, selMonth] = analyticsDate.split("-").map(Number);
              const daysInMonth = new Date(selYear, selMonth, 0).getDate();
              const monthlyData = Array.from({ length: daysInMonth }, (_, i) => {
                const day = `${selYear}-${String(selMonth).padStart(2,"0")}-${String(i+1).padStart(2,"0")}`;
                const bs = adminBookings.filter(b => getBookingDay(b) === day);
                return {
                  d: i + 1, day,
                  count: bs.length,
                  revenue: bs.reduce((s, b) => s + getCollectedAmount(b), 0),
                  projected: bs.reduce((s, b) => s + (b.finalTotal || 0), 0),
                  confirmed: bs.filter(b => b.status === "Confirmed").length
                };
              });
              const monthTotal = monthlyData.reduce((s, d) => s + d.revenue, 0);
              const monthOrders = monthlyData.reduce((s, d) => s + d.count, 0);
              const monthMax = Math.max(...monthlyData.map(d => d.revenue), 1);
              const monthNames = ["January","February","March","April","May","June","July","August","September","October","November","December"];

              return (
                <div className="space-y-5">
                  {/* View Switcher + Date Picker */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex gap-2">
                      {[
                        { id: "daily", label: "Daily" },
                        { id: "weekly", label: "Weekly" },
                        { id: "monthly", label: "Monthly" }
                      ].map(v => (
                        <button
                          key={v.id}
                          type="button"
                          onClick={() => setAnalyticsView(v.id)}
                          className={`px-4 py-2 rounded-xl font-bold text-xs transition cursor-pointer ${
                            analyticsView === v.id
                              ? "bg-rose-600 text-white shadow-sm"
                              : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
                          }`}>
                          {v.label}
                        </button>
                      ))}
                    </div>
                    <div className="flex items-center gap-2">
                      <label className="text-xs text-zinc-500 font-semibold">
                        {analyticsView === "monthly" ? "Month:" : "Date:"}
                      </label>
                      <input
                        type={analyticsView === "monthly" ? "month" : "date"}
                        value={analyticsView === "monthly" ? analyticsDate.slice(0,7) : analyticsDate}
                        max={new Date().toISOString().slice(0, analyticsView === "monthly" ? 7 : 10)}
                        onChange={e => {
                          const v = e.target.value;
                          setAnalyticsDate(analyticsView === "monthly" ? v + "-01" : v);
                        }}
                        className="border border-zinc-300 rounded-xl px-3 py-1.5 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-rose-400 bg-white"
                      />
                      <button
                        type="button"
                        onClick={() => setAnalyticsDate(new Date().toISOString().slice(0,10))}
                        className="px-3 py-1.5 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-zinc-700 font-bold text-xs transition cursor-pointer">
                        Today
                      </button>
                    </div>
                  </div>

                  {/* ── DAILY VIEW ─────────────────────────────────── */}
                  {analyticsView === "daily" && (
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <h4 className="font-black text-zinc-900 text-sm">{fmtDate(analyticsDate)}</h4>
                        {analyticsDate === new Date().toISOString().slice(0,10) && (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-black">TODAY</span>
                        )}
                      </div>

                      {/* Daily KPIs */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-100 text-center">
                          <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">Orders</p>
                          <p className="text-3xl font-black text-zinc-900 mt-1">{dailyBookings.length}</p>
                        </div>
                        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-100 text-center">
                          <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">Confirmed</p>
                          <p className="text-3xl font-black text-emerald-700 mt-1">{dailyBookings.filter(b => b.status === "Confirmed").length}</p>
                        </div>
                        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-100 text-center">
                          <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">Cash Collected</p>
                          <p className="text-xl font-black text-amber-700 mt-1">{fmt(dailyRevenue)}</p>
                        </div>
                        <div className="p-4 rounded-2xl bg-purple-50 border border-purple-100 text-center">
                          <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">Service Value</p>
                          <p className="text-xl font-black text-purple-700 mt-1">{fmt(dailyProjected)}</p>
                        </div>
                      </div>

                      {/* Daily Order List */}
                      {dailyBookings.length === 0 ? (
                        <div className="text-center py-12 text-zinc-400">
                          <p className="font-bold text-sm">No orders on {fmtDate(analyticsDate)}</p>
                          <p className="text-xs mt-1">Use the date picker above to browse other days</p>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Orders on this day</p>
                          {dailyBookings.map(b => (
                            <div key={b.id} className={`p-3.5 rounded-2xl border flex items-center justify-between gap-3 ${
                              b.status === "Confirmed" ? "bg-emerald-50/60 border-emerald-200" :
                              b.status === "Pending Verification" ? "bg-amber-50/60 border-amber-200" :
                              "bg-zinc-50 border-zinc-200"
                            }`}>
                              <div className="min-w-0">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="font-mono text-xs text-rose-600 font-black">#{b.id}</span>
                                  <span className="font-bold text-zinc-900 text-sm truncate">{b.clientName}</span>
                                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                                    b.status === "Confirmed" ? "bg-emerald-100 text-emerald-800" :
                                    b.status === "Pending Verification" ? "bg-amber-200 text-amber-900" :
                                    "bg-rose-100 text-rose-800"
                                  }`}>{b.status === "Confirmed" ? "Confirmed" : b.status === "Pending Verification" ? "Pending" : "Declined"}</span>
                                </div>
                                <p className="text-xs text-zinc-600 mt-0.5 truncate">{b.serviceName}</p>
                                <p className="text-xs text-zinc-400">{b.time} · {b.deliveryMode}</p>
                              </div>
                              <div className="text-right flex-shrink-0">
                                <p className="font-black text-sm text-emerald-700">{fmt(b.amountPaidOnline || b.depositPaid || 0)}</p>
                                <p className="text-[10px] text-zinc-400">of {fmt(b.finalTotal || 0)}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* ── WEEKLY VIEW ────────────────────────────────── */}
                  {analyticsView === "weekly" && (
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <h4 className="font-black text-zinc-900 text-sm">
                           Week of {fmtDate(weekDays[0])} — {fmtDate(weekDays[6])}
                        </h4>
                      </div>

                      {/* Weekly KPIs */}
                      <div className="grid grid-cols-3 gap-3">
                        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-100 text-center">
                          <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">Week Orders</p>
                          <p className="text-3xl font-black text-zinc-900 mt-1">{weekOrders}</p>
                        </div>
                        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-100 text-center">
                          <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">Week Revenue</p>
                          <p className="text-xl font-black text-amber-700 mt-1">{fmt(weekTotal)}</p>
                        </div>
                        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-100 text-center">
                          <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">Best Day</p>
                          <p className="text-xl font-black text-emerald-700 mt-1">
                            {weeklyData.reduce((best, d) => d.revenue > best.revenue ? d : best, weeklyData[0]).day}
                          </p>
                        </div>
                      </div>

                      {/* Bar Chart */}
                      <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200">
                        <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-4">Revenue by Day</p>
                        <div className="flex items-end gap-2 h-32">
                          {weeklyData.map((d, i) => {
                            const pct = weekMax > 0 ? (d.revenue / weekMax) * 100 : 0;
                            const isToday = d.date === new Date().toISOString().slice(0,10);
                            const isSelected = d.date === analyticsDate;
                            return (
                              <div key={i} className="flex-1 flex flex-col items-center gap-1 cursor-pointer group"
                                onClick={() => { setAnalyticsDate(d.date); setAnalyticsView("daily"); }}>
                                <span className="text-[9px] font-black text-zinc-500 opacity-0 group-hover:opacity-100 transition whitespace-nowrap">{fmt(d.revenue)}</span>
                                <div
                                  className={`w-full rounded-t-lg transition-all ${
                                    d.count === 0 ? "bg-zinc-200" :
                                    isToday ? "bg-rose-500" :
                                    isSelected ? "bg-amber-400" : "bg-rose-300 group-hover:bg-rose-500"
                                  }`}
                                  style={{ height: `${Math.max(pct, d.count > 0 ? 8 : 2)}%` }}
                                />
                                <span className={`text-[10px] font-black ${isToday ? "text-rose-600" : "text-zinc-500"}`}>{d.day}</span>
                                {d.count > 0 &&<span className="text-[9px] text-zinc-400">{d.count}</span>}
                              </div>
                            );
                          })}
                        </div>
                        <p className="text-[10px] text-zinc-400 mt-2 text-center">Tap a bar to see that day&apos;s details</p>
                      </div>

                      {/* Weekly breakdown table */}
                      <div className="rounded-2xl border border-zinc-200 overflow-hidden">
                        <table className="w-full text-xs">
                          <thead className="bg-zinc-50">
                            <tr>
                              <th className="p-3 text-left font-bold text-zinc-600">Day</th>
                              <th className="p-3 text-center font-bold text-zinc-600">Orders</th>
                              <th className="p-3 text-center font-bold text-zinc-600">Confirmed</th>
                              <th className="p-3 text-right font-bold text-zinc-600">Cash In</th>
                              <th className="p-3 text-right font-bold text-zinc-600">Service Value</th>
                            </tr>
                          </thead>
                          <tbody>
                            {weeklyData.map((d, i) => {
                              const isToday = d.date === new Date().toISOString().slice(0,10);
                              return (
                                <tr
                                  key={i}
                                  onClick={() => { setAnalyticsDate(d.date); setAnalyticsView("daily"); }}
                                  className={`border-t border-zinc-100 cursor-pointer transition ${
                                    isToday ? "bg-rose-50/60 hover:bg-rose-100/60" : "hover:bg-zinc-50"
                                  }`}>
                                  <td className="p-3">
                                    <span className={`font-black ${isToday ? "text-rose-600" : "text-zinc-800"}`}>{d.day}</span>
                                    <span className="text-zinc-400 ml-2">{fmtDate(d.date)}</span>
                                    {isToday && <span className="ml-2 px-1.5 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[9px] font-black">TODAY</span>}
                                  </td>
                                  <td className="p-3 text-center font-bold text-zinc-900">{d.count || "—"}</td>
                                  <td className="p-3 text-center font-bold text-emerald-700">{d.confirmed || "—"}</td>
                                  <td className="p-3 text-right font-black text-amber-700">{d.revenue > 0 ? fmt(d.revenue) : "—"}</td>
                                  <td className="p-3 text-right font-semibold text-zinc-500">{d.projected > 0 ? fmt(d.projected) : "—"}</td>
                                </tr>
                              );
                            })}
                          </tbody>
                          <tfoot className="bg-zinc-50">
                            <tr className="border-t border-zinc-200">
                              <td className="p-3 font-black text-zinc-900">TOTAL</td>
                              <td className="p-3 text-center font-black text-zinc-900">{weekOrders}</td>
                              <td className="p-3 text-center font-black text-emerald-700">{weeklyData.reduce((s,d)=> s+d.confirmed,0)}</td>
                              <td className="p-3 text-right font-black text-amber-700">{fmt(weekTotal)}</td>
                              <td className="p-3 text-right font-black text-zinc-500">{fmt(weeklyData.reduce((s,d)=> s+d.projected,0))}</td>
                            </tr>
                          </tfoot>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* ── MONTHLY VIEW ───────────────────────────────── */}
                  {analyticsView === "monthly" && (
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <h4 className="font-black text-zinc-900 text-sm">
                           {monthNames[selMonth - 1]} {selYear}
                        </h4>
                        {selYear === new Date().getFullYear() && selMonth === new Date().getMonth() + 1 && (
                          <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[10px] font-black">THIS MONTH</span>
                        )}
                      </div>

                      {/* Monthly KPIs */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-100 text-center">
                          <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">Total Orders</p>
                          <p className="text-3xl font-black text-zinc-900 mt-1">{monthOrders}</p>
                        </div>
                        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-100 text-center">
                          <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">Confirmed</p>
                          <p className="text-3xl font-black text-emerald-700 mt-1">{monthlyData.reduce((s,d)=> s+d.confirmed,0)}</p>
                        </div>
                        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-100 text-center">
                          <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">Cash Collected</p>
                          <p className="text-xl font-black text-amber-700 mt-1">{fmt(monthTotal)}</p>
                        </div>
                        <div className="p-4 rounded-2xl bg-purple-50 border border-purple-100 text-center">
                          <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">Service Value</p>
                          <p className="text-xl font-black text-purple-700 mt-1">{fmt(monthlyData.reduce((s,d)=> s+d.projected,0))}</p>
                        </div>
                      </div>

                      {/* Monthly mini bar chart (calendar-style) */}
                      <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200">
                        <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-3">Revenue Activity — {monthNames[selMonth-1]}</p>
                        <div className="flex flex-wrap gap-1.5">
                          {monthlyData.map((d) => {
                            const pct = monthMax > 0 ? d.revenue / monthMax : 0;
                            const todayStr = new Date().toISOString().slice(0,10);
                            const isToday = d.day === todayStr;
                            const isFuture = d.day > todayStr;
                            return (
                              <div
                                key={d.d}
                                title={`${fmtDate(d.day)}: ${d.count} order${d.count !== 1 ? "s" : ""} · ${fmt(d.revenue)}`}
                                onClick={() => { if (!isFuture) { setAnalyticsDate(d.day); setAnalyticsView("daily"); }}}
                                className={`w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer transition text-[10px] font-black border ${
                                  isToday ? "border-rose-500 ring-2 ring-rose-400" :
                                  isFuture ? "border-zinc-100 opacity-30" :
                                  "border-transparent hover:border-rose-300"
                                } ${
                                  isFuture ? "bg-zinc-100" :
                                  d.count === 0 ? "bg-zinc-200 text-zinc-500" :
                                  pct > 0.75 ? "bg-rose-600 text-white" :
                                  pct > 0.4 ? "bg-rose-400 text-white" :
                                  pct > 0.1 ? "bg-rose-200 text-rose-800" :
                                  "bg-rose-100 text-rose-700"
                                }`}>
                                {d.d}
                              </div>
                            );
                          })}
                        </div>
                        <div className="flex items-center gap-2 mt-3 flex-wrap">
                          <span className="text-[10px] text-zinc-400">Revenue intensity:</span>
                          {[["bg-zinc-200","No orders"],["bg-rose-100","Low"],["bg-rose-300","Mid"],["bg-rose-500 text-white","High"]].map(([cls,lbl]) => (
                            <span key={lbl} className={`w-5 h-5 rounded ${cls} inline-flex items-center justify-center`} title={lbl} />
                          ))}
                          <span className="text-[10px] text-zinc-400">· Tap a day to zoom in</span>
                        </div>
                      </div>

                      {/* Monthly table — only days with orders */}
                      {monthlyData.some(d => d.count > 0) ? (
                        <div className="rounded-2xl border border-zinc-200 overflow-hidden">
                          <table className="w-full text-xs">
                            <thead className="bg-zinc-50">
                              <tr>
                                <th className="p-3 text-left font-bold text-zinc-600">Date</th>
                                <th className="p-3 text-center font-bold text-zinc-600">Orders</th>
                                <th className="p-3 text-center font-bold text-zinc-600">Done</th>
                                <th className="p-3 text-right font-bold text-zinc-600">Cash In</th>
                                <th className="p-3 text-right font-bold text-zinc-600">Service Value</th>
                              </tr>
                            </thead>
                            <tbody>
                              {monthlyData.filter(d => d.count > 0).map((d, i) => {
                                const isToday = d.day === new Date().toISOString().slice(0,10);
                                return (
                                  <tr
                                    key={i}
                                    onClick={() => { setAnalyticsDate(d.day); setAnalyticsView("daily"); }}
                                    className={`border-t border-zinc-100 cursor-pointer transition ${isToday ? "bg-rose-50/60 hover:bg-rose-100/60" : "hover:bg-zinc-50"}`}>
                                    <td className="p-3">
                                      <span className={`font-black ${isToday ? "text-rose-600" : "text-zinc-800"}`}>{fmtDate(d.day)}</span>
                                      {isToday && <span className="ml-2 px-1.5 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[9px] font-black">TODAY</span>}
                                    </td>
                                    <td className="p-3 text-center font-bold text-zinc-900">{d.count}</td>
                                    <td className="p-3 text-center font-bold text-emerald-700">{d.confirmed || "—"}</td>
                                    <td className="p-3 text-right font-black text-amber-700">{fmt(d.revenue)}</td>
                                    <td className="p-3 text-right font-semibold text-zinc-500">{fmt(d.projected)}</td>
                                  </tr>
                                );
                              })}
                            </tbody>
                            <tfoot className="bg-zinc-50">
                              <tr className="border-t border-zinc-200">
                                <td className="p-3 font-black text-zinc-900">MONTH TOTAL</td>
                                <td className="p-3 text-center font-black text-zinc-900">{monthOrders}</td>
                                <td className="p-3 text-center font-black text-emerald-700">{monthlyData.reduce((s,d)=> s+d.confirmed,0)}</td>
                                <td className="p-3 text-right font-black text-amber-700">{fmt(monthTotal)}</td>
                                <td className="p-3 text-right font-black text-zinc-500">{fmt(monthlyData.reduce((s,d)=> s+d.projected,0))}</td>
                              </tr>
                            </tfoot>
                          </table>
                        </div>
                      ) : (
                        <div className="text-center py-10 text-zinc-400">
                          <p className="font-bold text-sm">No orders in {monthNames[selMonth-1]} {selYear}</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })()}

            {/* TAB 1: BOOKINGS & PAYMENT VERIFICATION */}
            {adminTab === "bookings" && (
              <div className="space-y-4">
                {/* Filter Pills & Search */}
                <div className="flex flex-col gap-3 pb-3 border-b border-zinc-100">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex gap-2 flex-wrap">
                      {[
                        { id: "all", label: `All Orders (${adminBookings.length})` },
                        { id: "pending", label: `Awaiting Credit Check (${adminBookings.filter(b => b.status === "Pending Verification").length})` },
                        { id: "confirmed", label: `Confirmed (${adminBookings.filter(b => b.status === "Confirmed").length})` },
                        { id: "balance_due", label: `Balance Due (${adminBookings.filter(b => b.status !== "Declined" && b.dueAtSalon > 0 && !b.balancePaid).length})` }
                      ].map(f => (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => setAdminBookingsFilter(f.id)}
                          className={`px-3 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                            adminBookingsFilter === f.id
                              ? "bg-zinc-900 text-white shadow-xs"
                              : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
                          }`}>
                          {f.label}
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center gap-2 flex-wrap">
                      <input
                        type="search"
                        value={adminSearchQuery}
                        onChange={(e) => setAdminSearchQuery(e.target.value)}
                        placeholder="Search name, phone, or #ID..."
                        className="px-3 py-1.5 rounded-full border border-zinc-200 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-rose-300 w-52"
                      />
                      {adminBookings.length > 0 && (
                        <button
                          type="button"
                          onClick={() => {
                            if (window.confirm(` Clear ALL ${adminBookings.length} order(s) permanently? This cannot be undone.`)) {
                              persistBookings([]);
                              showToast("All orders cleared. Fresh start!", "info");
                            }
                          }}
                          className="px-3 py-1.5 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold text-[11px] border border-rose-200 transition cursor-pointer flex items-center gap-1">
                          <span>Clear All Orders</span>
                        </button>
                      )}
                    </div>
                  </div>
                  <p className="text-[11px] text-zinc-400">
                    <em>Tap "I Have Seen The Money" once funds hit your account, and confirm Cash or Transfer when the remaining balance is paid at pickup.</em>
                  </p>
                </div>

                {/* Orders List */}
                <div className="space-y-3">
                  {adminBookings
                    .filter(b => {
                      if (adminBookingsFilter === "pending" && b.status !== "Pending Verification") return false;
                      if (adminBookingsFilter === "confirmed" && b.status !== "Confirmed") return false;
                      if (adminBookingsFilter === "balance_due" && !(b.status !== "Declined" && b.dueAtSalon > 0 && !b.balancePaid)) return false;
                      const q = adminSearchQuery.trim().toLowerCase();
                      if (q) {
                        const hay = `${b.id || ""} ${b.clientName || ""} ${b.clientPhone || ""} ${b.serviceName || ""}`.toLowerCase();
                        if (!hay.includes(q)) return false;
                      }
                      return true;
                    })
                    .map(b => {
                      const isPending = b.status === "Pending Verification";
                      const isConfirmed = b.status === "Confirmed";
                      const isDeclined = b.status === "Declined";

                      return (
                        <div 
                          key={b.id} 
                          className={`p-4 rounded-2xl border transition shadow-xs ${
                            isPending 
                              ? "bg-amber-50/60 border-amber-300" 
                              : isConfirmed 
                              ? "bg-white border-emerald-200" 
                              : "bg-zinc-50 border-zinc-200"
                          }`}>
                          
                          {/* Order Top Meta */}
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-zinc-200/70 gap-2 text-xs">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-mono font-black text-rose-600 text-sm">#{b.id}</span>
                              <span className="font-bold text-zinc-900 text-sm">{b.clientName}</span>
                              <span className="text-zinc-500">{b.clientPhone}</span>
                              {b.clientInstagram && b.clientInstagram !== "None" && (
                                <span className="text-pink-600 font-semibold bg-pink-50 px-2 py-0.5 rounded-full text-[10px]">
                                  {b.clientInstagram}
                                </span>
                              )}
                            </div>
                            
                            <div className="flex items-center gap-2">
                              <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                                isPending 
                                  ? "bg-amber-200 text-amber-900 border border-amber-300" 
                                  : isConfirmed 
                                  ? "bg-emerald-100 text-emerald-800 border border-emerald-300" 
                                  : "bg-rose-100 text-rose-800"
                              }`}>
                                {isPending ? "Pending Studio Credit Alert" : isConfirmed ? "Confirmed & Locked ✓" : "Declined"}
                              </span>
                            </div>
                          </div>

                          {/* Order Service & Pricing Details */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 py-3 text-xs">
                            <div>
                              <p className="font-bold text-zinc-900">{b.serviceName}</p>
                              {b.addons && b.addons.length > 0 && (
                                <p className="text-[11px] text-zinc-500">Addons: {b.addons.join(",")}</p>
                              )}
                              <p className="text-zinc-600 mt-1">
                                 <strong>{b.date}</strong>@<strong className="text-rose-600">{b.time}</strong>
                              </p>
                              <p className="text-[11px] text-zinc-500">Mode: {b.deliveryMode}</p>
                            </div>

                            <div className="space-y-1 sm:text-right">
                              <div className="flex sm:justify-end gap-2 text-zinc-600">
                                <span>Total Service Value:</span>
                                <strong className="text-zinc-900">{formatNaira(b.finalTotal)}</strong>
                              </div>
                              <div className="flex sm:justify-end gap-2 text-emerald-700 font-bold">
                                <span>Amount Paid Online:</span>
                                <span>{formatNaira(b.amountPaidOnline || b.depositPaid || 0)}</span>
                              </div>
                              {b.dueAtSalon > 0 && (
                                <div className={`flex sm:justify-end gap-2 font-semibold text-[11px] ${b.balancePaid ? "text-emerald-700" : "text-amber-800"}`}>
                                  <span>{b.balancePaid ? `Balance Paid (${b.balanceMethod}):` : "Balance Due at Pickup:"}</span>
                                  <span>{formatNaira(b.dueAtSalon)}</span>
                                </div>
                              )}
                              {b.paymentReference && (
                                <p className="font-mono text-[10px] text-zinc-500">Ref: {b.paymentReference}</p>
                              )}
                            </div>
                          </div>

                          {/* Balance Collection Confirmation (Cash or Transfer) */}
                          {!isDeclined && b.dueAtSalon > 0 && (
                            <div className={`mt-2 px-3 py-2.5 rounded-xl border flex flex-wrap items-center justify-between gap-2 text-xs ${
                              b.balancePaid
                                ? "bg-emerald-50/70 border-emerald-200 text-emerald-900"
                                : "bg-stone-50 border-stone-200 text-zinc-800"
                            }`}>
                              {b.balancePaid ? (
                                <>
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <span className="font-bold text-emerald-800">
                                      Balance of {formatNaira(b.dueAtSalon)} received via {b.balanceMethod} ✓
                                    </span>
                                    {b.balancePaidAt && (
                                      <span className="text-[10px] text-zinc-500">
                                        ({new Date(b.balancePaidAt).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })})
                                      </span>
                                    )}
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => handleResetBalance(b.id)}
                                    className="text-[11px] font-bold text-zinc-500 hover:text-rose-600 underline cursor-pointer">
                                    Undo
                                  </button>
                                </>
                              ) : (
                                <>
                                  <span>
                                    <strong>Balance Due ({formatNaira(b.dueAtSalon)}):</strong> Confirm how you received it:
                                  </span>
                                  <div className="flex items-center gap-2">
                                    <button
                                      type="button"
                                      onClick={() => handleConfirmBalance(b.id, "Cash")}
                                      className="px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-[11px] transition cursor-pointer">
                                      Confirm Cash
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleConfirmBalance(b.id, "Transfer")}
                                      className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold text-[11px] transition cursor-pointer">
                                      Confirm Transfer
                                    </button>
                                  </div>
                                </>
                              )}
                            </div>
                          )}

                          {/* Action Area based on Verification State */}
                          {isPending && (
                            <div className="mt-2 pt-3 border-t border-amber-200/80 flex flex-wrap items-center justify-between gap-3">
                              <div className="text-xs text-amber-900">
                                <strong>Action Required:</strong> Verify that <strong>{formatNaira(b.amountPaidOnline || b.depositPaid || 0)}</strong> was credited into your account.
                              </div>

                              <div className="flex flex-wrap items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => handleVerifyPayment(b.id)}
                                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition flex items-center gap-1.5">
                                  <span>I Have Seen The Money (Confirm Schedule)</span>
                                </button>

                                <button
                                  type="button"
                                  onClick={() => handleOpenPrintReceipt(b)}
                                  className="px-3 py-2 rounded-xl bg-white hover:bg-zinc-100 text-zinc-800 font-bold text-xs border border-zinc-300 shadow-xs flex items-center gap-1 transition">
                                  <span>Print Receipt</span>
                                </button>

                                <a
                                  href={`https://wa.me/234${b.clientPhone.replace(/^0|\D/g, '')}?text=Hello%20${encodeURIComponent(b.clientName)},%20this%20is%20The%20Damian%20Label%20regarding%20your%20appointment%20%23${b.id}.%20Please%20send%20us%20your%20debit%20or%20transfer%20receipt%20so%20we%20can%20lock%20your%20schedule.`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="px-3 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold text-xs border border-emerald-300 flex items-center gap-1 transition">
                                  <span>Chat Client</span>
                                </a>

                                <button
                                  type="button"
                                  onClick={() => handleDeclineBooking(b.id)}
                                  className="px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs border border-rose-300 flex items-center gap-1 transition">
                                  <span>Decline</span>
                                </button>
                              </div>
                            </div>
                          )}

                          {isConfirmed && (
                            <div className="mt-2 pt-3 border-t border-emerald-200 flex flex-wrap items-center justify-between gap-2 text-xs">
                              <span className="text-emerald-800 font-semibold flex items-center gap-1">
                                <span>✓</span>
                                <span>Money Verified &amp; Schedule Locked</span>
                                {b.verifiedAt && <span className="text-[10px] text-zinc-500">({new Date(b.verifiedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })})</span>}
                              </span>

                              <div className="flex items-center gap-2 flex-wrap">
                                <button
                                  type="button"
                                  onClick={() => handleToggleServiceCompleted(b.id)}
                                  className={`px-3 py-1.5 rounded-xl font-bold text-xs border transition cursor-pointer ${
                                    b.serviceCompleted
                                      ? "bg-zinc-900 text-white border-zinc-900"
                                      : "bg-zinc-50 hover:bg-zinc-100 text-zinc-700 border-zinc-300"
                                  }`}>
                                  {b.serviceCompleted ? "Service Completed ✓" : "Mark Completed"}
                                </button>

                                <button
                                  type="button"
                                  onClick={() => handleOpenPrintReceipt(b)}
                                  className="px-3 py-1.5 rounded-xl bg-white hover:bg-zinc-100 text-zinc-800 font-bold text-xs border border-zinc-300 shadow-xs flex items-center gap-1 transition">
                                  <span>Print Official Receipt</span>
                                </button>

                                <a
                                  href={`https://wa.me/234${b.clientPhone.replace(/^0|\D/g, '')}?text=Hello%20${encodeURIComponent(b.clientName)}!%20Your%20payment%20for%20appointment%20%23${b.id}%20at%20The%20Damian%20Label%20has%20been%20verified%20and%20your%20schedule%20is%20officially%20CONFIRMED%20for%20${b.date}%20at%20${b.time}.%20See%20you%20soon%20at%20Ago%20Palace%20Way!`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs flex items-center gap-1 transition">
                                  <span>WhatsApp Receipt</span>
                                </a>
                              </div>
                            </div>
                          )}

                          {isDeclined && (
                            <div className="mt-2 pt-2 border-t border-zinc-200 flex items-center justify-between text-xs text-rose-700">
                              <span>Declined / Payment Not Seen</span>
                              <button
                                type="button"
                                onClick={() => handleVerifyPayment(b.id)}
                                className="font-bold underline text-xs">
                                Re-verify Payment
                              </button>
                            </div>
                          )}

                        </div>
                      );
                    })}
                </div>
              </div>
            )}

            {/* TAB 2: WORKING DAYS & AVAILABILITY MANAGEMENT (PRIVATE - OWNER ONLY) */}
            {adminTab === "availability" && (
              <div className="space-y-6">
                <div className="p-4 rounded-2xl bg-rose-50/80 border border-rose-200">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-bold text-zinc-900 text-sm">Private Studio Working Days &amp; Blackout Dates</h4>
                  </div>
                  <p className="text-xs text-zinc-600 leading-relaxed">
                    <strong>Only you can see this section.</strong> Toggle the days of the week you accept bookings and block off specific dates (holidays, rest days, market trips). Any change immediately updates your client-facing booking calendar.
                  </p>
                </div>

                {/* Master Booking Toggle */}
                <div className="p-4 rounded-2xl bg-white border border-zinc-200 flex items-center justify-between">
                  <div>
                    <h5 className="font-bold text-zinc-900 text-xs">Studio Online Booking Switch</h5>
                    <p className="text-[11px] text-zinc-500">Temporarily pause new online orders whenever you want.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => updateAvailability({ ...availability, acceptingOrders: !availability.acceptingOrders })}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition shadow-xs ${
                      availability.acceptingOrders !== false ? "bg-emerald-600 text-white" : "bg-rose-600 text-white"
                    }`}>
                    {availability.acceptingOrders !== false ? "Taking Online Bookings" : "Bookings Paused"}
                  </button>
                </div>

                {/* Weekly Working Days */}
                <div className="p-5 rounded-2xl bg-white border border-zinc-200 space-y-3">
                  <div>
                    <h5 className="font-bold text-zinc-900 text-xs uppercase tracking-wider">Weekly Available Days</h5>
                    <p className="text-[11px] text-zinc-500">Tap a day to toggle OPEN or CLOSED. Closed days cannot be booked by clients.</p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
                    {[
                      { day: 0, label: "Sunday", short: "Sun" },
                      { day: 1, label: "Monday", short: "Mon" },
                      { day: 2, label: "Tuesday", short: "Tue" },
                      { day: 3, label: "Wednesday", short: "Wed" },
                      { day: 4, label: "Thursday", short: "Thu" },
                      { day: 5, label: "Friday", short: "Fri" },
                      { day: 6, label: "Saturday", short: "Sat" }
                    ].map(item => {
                      const isOpen = availability.workingDays.includes(item.day);
                      return (
                        <button
                          key={item.day}
                          type="button"
                          onClick={() => toggleWorkingDay(item.day)}
                          className={`p-3 rounded-2xl border text-center transition flex flex-col items-center justify-center gap-1 cursor-pointer ${
                            isOpen 
                              ? "bg-emerald-50 border-emerald-400 text-emerald-900 shadow-xs" 
                              : "bg-zinc-100 border-zinc-200 text-zinc-400 opacity-70"
                          }`}>
                          <span className="font-bold text-xs">{item.label}</span>
                          <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                            isOpen ? "bg-emerald-200 text-emerald-800" : "bg-zinc-200 text-zinc-600"
                          }`}>
                            {isOpen ? "OPEN ✓" : "CLOSED ✕"}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Block Specific Dates */}
                <div className="p-5 rounded-2xl bg-white border border-zinc-200 space-y-4">
                  <div>
                    <h5 className="font-bold text-zinc-900 text-xs uppercase tracking-wider">Block Specific Dates (Blackout Calendar)</h5>
                    <p className="text-[11px] text-zinc-500">Pick any date you want to mark as Booked / Closed on the calendar.</p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="date"
                      min={getFormattedFutureDate(0)}
                      value={newBlockedDateInput}
                      onChange={(e) => setNewBlockedDateInput(e.target.value)}
                      className="px-4 py-2 rounded-xl border border-zinc-300 text-xs bg-white text-zinc-800"
                    />
                    <button
                      type="button"
                      onClick={handleAddBlockedDate}
                      className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs transition shadow-xs flex items-center justify-center gap-1">
                      <span>Block This Date</span>
                    </button>
                  </div>

                  {availability.blockedDates && availability.blockedDates.length > 0 ? (
                    <div className="space-y-2 pt-2 border-t border-zinc-100">
                      <span className="text-[11px] font-bold text-zinc-600 uppercase">Currently Blocked Dates:</span>
                      <div className="flex flex-wrap gap-2">
                        {availability.blockedDates.map(dateStr => (
                          <div key={dateStr} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-rose-100 border border-rose-300 text-rose-800 text-xs font-bold">
                            <span>{formatReadableDate(dateStr)} ({dateStr})</span>
                            <button
                              type="button"
                              onClick={() => handleRemoveBlockedDate(dateStr)}
                              className="w-5 h-5 rounded-full bg-rose-200 hover:bg-rose-300 text-rose-900 flex items-center justify-center text-xs ml-1"
                              title="Unblock date">
                              ✕
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs text-zinc-400 italic">No specific dates currently blocked.</p>
                  )}
                </div>

                {/* Custom Notice Banner */}
                <div className="p-5 rounded-2xl bg-white border border-zinc-200 space-y-2">
                  <h5 className="font-bold text-zinc-900 text-xs uppercase tracking-wider">Client Notice Banner Above Calendar</h5>
                  <input
                    type="text"
                    value={availability.customNotice || ""}
                    onChange={(e) => updateAvailability({ ...availability, customNotice: e.target.value })}
                    placeholder="e.g. Studio open Monday - Saturday at Ago Palace Way, Lagos."
                    className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 text-xs bg-white"
                  />
                  <p className="text-[10px] text-zinc-400">This notice appears directly above the booking calendar in Step 2.</p>
                </div>
              </div>
            )}

            {/* TAB 3: PAYSTACK & BANK SETTINGS */}
            {adminTab === "payments" && (
              <div className="p-5 rounded-2xl bg-emerald-50/60 border border-emerald-200 space-y-4">
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-zinc-900 text-sm">Paystack &amp; Studio Bank Account Configuration</h4>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div>
                    <label className="block font-bold text-zinc-700 mb-1">Paystack Public Key</label>
                    <input 
                      type="text" 
                      value={paystackKey} 
                      onChange={(e) => {
                        setPaystackKey(e.target.value);
                        localStorage.setItem("tdl_paystack_key", e.target.value);
                      }} 
                      placeholder="pk_live_xxxx or pk_test_xxxx" 
                      className="w-full px-3 py-2 rounded-xl border border-zinc-200 bg-white font-mono text-[11px]" 
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-zinc-700 mb-1">Bank Name</label>
                    <input 
                      type="text" 
                      value={bankDetails.bankName} 
                      onChange={(e) => {
                        const updated = { ...bankDetails, bankName: e.target.value };
                        setBankDetails(updated);
                        localStorage.setItem("tdl_bank_details", JSON.stringify(updated));
                      }} 
                      className="w-full px-3 py-2 rounded-xl border border-zinc-200 bg-white text-xs" 
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-zinc-700 mb-1">Studio Account Number</label>
                    <input 
                      type="text" 
                      value={bankDetails.accountNumber} 
                      onChange={(e) => {
                        const updated = { ...bankDetails, accountNumber: e.target.value };
                        setBankDetails(updated);
                        localStorage.setItem("tdl_bank_details", JSON.stringify(updated));
                      }} 
                      className="w-full px-3 py-2 rounded-xl border border-zinc-200 bg-white text-xs font-mono font-bold" 
                    />
                  </div>
                </div>
                <p className="text-[11px] text-zinc-500">
                  Enter your Paystack Public Key from your <a href="https://dashboard.paystack.com" target="_blank" className="text-emerald-700 font-bold underline">Paystack Dashboard</a> to receive card and bank payments straight into your Nigerian account!
                </p>
              </div>
            )}

            {/* TAB 4: ALERTS & SOUND */}
            {adminTab === "alerts" && (
              <div className="p-5 rounded-2xl bg-white border border-zinc-200 space-y-4">
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-zinc-900 text-sm">Notifications &amp; Audio Alerts</h4>
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-50 border border-zinc-200 text-xs">
                  <div>
                    <p className="font-bold text-zinc-900">Audio Chime on Booking / Payment</p>
                    <p className="text-zinc-500">Plays an instant chime sound whenever an appointment is submitted.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const updated = { ...ownerNotificationSettings, soundAlerts: !ownerNotificationSettings.soundAlerts };
                      setOwnerNotificationSettings(updated);
                      localStorage.setItem("tdl_owner_notifications", JSON.stringify(updated));
                    }}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                      ownerNotificationSettings.soundAlerts ? "bg-emerald-600 text-white" : "bg-zinc-200 text-zinc-700"
                    }`}>
                    {ownerNotificationSettings.soundAlerts ? "Enabled" : "Muted "}
                  </button>
                </div>

                <div className="p-3 rounded-xl bg-zinc-50 border border-zinc-200 text-xs flex items-center justify-between">
                  <div>
                    <p className="font-bold text-zinc-900">Desktop Browser Notification</p>
                    <p className="text-zinc-500">Receive popup notification on your phone or PC when a booking arrives.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if ("Notification" in window) {
                        Notification.requestPermission().then(permission => {
                          showToast(`Notification permission: ${permission}`, "info");
                        });
                      }
                    }}
                    className="px-4 py-2 rounded-xl bg-zinc-900 text-white text-xs font-bold hover:bg-zinc-800">
                    Enable Desktop Push
                  </button>
                </div>

                {/* Booking Notifications: Email (EmailJS) & WhatsApp */}
                <div className="p-4 rounded-xl bg-rose-50/50 border border-rose-200 text-xs space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-bold text-zinc-900">Booking Notifications (Email &amp; WhatsApp)</p>
                      <p className="text-zinc-600 mt-0.5">
                        Receive an automatic email alert every time a client books (using EmailJS). Clients also get a one-tap WhatsApp summary sent to <strong>{SALON_INFO.phone}</strong>.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSaveEmailSettings({ ...emailSettings, enabled: !emailSettings.enabled })}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                        emailSettings.enabled ? "bg-emerald-600 text-white" : "bg-zinc-200 text-zinc-700"
                      }`}>
                      {emailSettings.enabled ? "Email On" : "Email Off"}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-zinc-700 mb-1">Your Owner Email (receives booking alerts)</label>
                      <input
                        type="email"
                        value={emailSettings.ownerEmail || ""}
                        onChange={(e) => handleSaveEmailSettings({ ...emailSettings, ownerEmail: e.target.value })}
                        placeholder="you@gmail.com"
                        className="w-full px-3 py-2 rounded-xl border border-zinc-300 bg-white text-xs"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-zinc-700 mb-1">EmailJS Service ID</label>
                      <input
                        type="text"
                        value={emailSettings.serviceId || ""}
                        onChange={(e) => handleSaveEmailSettings({ ...emailSettings, serviceId: e.target.value })}
                        placeholder="service_xxxxxxx"
                        className="w-full px-3 py-2 rounded-xl border border-zinc-300 bg-white font-mono text-[11px]"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-zinc-700 mb-1">Client Receipt Template ID</label>
                      <input
                        type="text"
                        value={emailSettings.templateId || ""}
                        onChange={(e) => handleSaveEmailSettings({ ...emailSettings, templateId: e.target.value })}
                        placeholder="template_xxxxxxx"
                        className="w-full px-3 py-2 rounded-xl border border-zinc-300 bg-white font-mono text-[11px]"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-zinc-700 mb-1">Owner Alert Template ID (optional)</label>
                      <input
                        type="text"
                        value={emailSettings.ownerTemplateId || ""}
                        onChange={(e) => handleSaveEmailSettings({ ...emailSettings, ownerTemplateId: e.target.value })}
                        placeholder="Uses client template if blank"
                        className="w-full px-3 py-2 rounded-xl border border-zinc-300 bg-white font-mono text-[11px]"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block font-bold text-zinc-700 mb-1">EmailJS Public Key</label>
                      <input
                        type="text"
                        value={emailSettings.publicKey || ""}
                        onChange={(e) => handleSaveEmailSettings({ ...emailSettings, publicKey: e.target.value })}
                        placeholder="Your EmailJS public key"
                        className="w-full px-3 py-2 rounded-xl border border-zinc-300 bg-white font-mono text-[11px]"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <p className="text-[11px] text-zinc-500">
                      Free setup at <a href="https://www.emailjs.com" target="_blank" rel="noopener noreferrer" className="text-rose-600 font-semibold underline">emailjs.com</a>. Template variables: <code>to_email</code>, <code>client_name</code>, <code>client_phone</code>, <code>service_name</code>, <code>booking_date</code>, <code>booking_time</code>, <code>amount_paid</code>, <code>balance_due</code>.
                    </p>
                    <button
                      type="button"
                      disabled={isSendingTestEmail}
                      onClick={handleSendTestEmailAlert}
                      className="px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-xs cursor-pointer disabled:opacity-50">
                      {isSendingTestEmail ? "Sending..." : "Send Test Email"}
                    </button>
                  </div>
                </div>

                {/* Private Ambient Music Control (hidden from bottom-left of public site) */}
                <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 text-xs space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="font-bold text-zinc-900">Ambient Background Music</p>
                      <p className="text-zinc-500 truncate max-w-xs">{musicTrackTitle}</p>
                    </div>
                    <button
                      type="button"
                      onClick={toggleMusicPlay}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                        isPlayingMusic ? "bg-zinc-900 text-white" : "bg-zinc-200 text-zinc-700"
                      }`}>
                      {isPlayingMusic ? "Mute" : "Play"}
                    </button>
                  </div>
                  <div className="flex items-center justify-between gap-3 pt-2 border-t border-zinc-200">
                    <div className="flex items-center gap-2">
                      <span className="text-zinc-600 font-semibold">Volume ({Math.round(musicVolume * 100)}%)</span>
                      <input
                        type="range"
                        min="0"
                        max="0.5"
                        step="0.01"
                        value={musicVolume}
                        onChange={(e) => handleMusicVolumeChange(parseFloat(e.target.value))}
                        className="w-28 accent-rose-600 h-1 bg-zinc-200 rounded-lg cursor-pointer"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="file"
                        ref={musicFileInputRef}
                        onChange={handleCustomMusicUpload}
                        accept="audio/*"
                        className="hidden"
                      />
                      <button
                        type="button"
                        onClick={() => musicFileInputRef.current?.click()}
                        className="px-3 py-1.5 rounded-lg bg-white hover:bg-zinc-100 text-zinc-800 font-semibold border border-zinc-300 cursor-pointer">
                        Upload Track
                      </button>
                      {musicTrack !== "studio-music.mp3" && musicTrack !== "studio-music.wav" && (
                        <button
                          type="button"
                          onClick={handleResetToDefaultMusic}
                          className="text-zinc-500 hover:text-zinc-800 underline cursor-pointer">
                          Reset
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 5: SECURITY & OWNER PIN */}
            {adminTab === "security" && (
              <div className="p-5 rounded-2xl bg-zinc-50 border border-zinc-200 space-y-4">
                <div className="flex items-center gap-2">
                  <div>
                    <h4 className="font-bold text-zinc-900 text-sm">Owner Master Security PIN</h4>
                    <p className="text-xs text-zinc-500">Protect confidential appointments, customer phone numbers, and revenue stats.</p>
                  </div>
                </div>

                <div className="p-4 bg-white rounded-xl border border-zinc-200 space-y-3 max-w-md">
                  <p className="text-xs text-zinc-600 leading-relaxed">
                    Clients see <strong>zero visible owner portal buttons</strong> anywhere on the website. To open this dashboard, visit <strong>#owner</strong> (or <strong>?admin</strong>), press <strong>Ctrl + Shift + O</strong> (<strong>Cmd + Shift + O</strong> on Mac), or triple-tap the <strong>TDL</strong> logo at top-left — then enter your Master PIN.
                  </p>
                  
                  <div className="pt-2">
                    <label className="block text-xs font-bold text-zinc-700 mb-1">Set New Master Owner PIN:</label>
                    <div className="flex gap-2">
                      <input 
                        type="password" 
                        maxLength={6}
                        value={newPinInput}
                        onChange={(e) => setNewPinInput(e.target.value)}
                        placeholder="New PIN (e.g. 8100)" 
                        className="px-4 py-2 rounded-xl border border-zinc-300 text-xs font-mono tracking-widest bg-zinc-50 focus:bg-white w-40" 
                      />
                      <button 
                        type="button" 
                        onClick={handleChangeOwnerPin}
                        className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-xs transition">
                        Update PIN 
                      </button>
                    </div>
                    <p className="text-[10px] text-zinc-400 mt-1">Default PIN stored in your browser's local storage. Change it after first login.</p>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

      {/* OWNER PIN SECURITY GATE MODAL (HIDDEN FROM REGULAR CLIENTS) */}
      {isOwnerPinModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-white rounded-[32px] max-w-sm w-full p-6 sm:p-7 shadow-2xl relative text-center border border-pink-200 animate-scaleUp">
            <button 
              type="button" 
              onClick={() => { setIsOwnerPinModalOpen(false); setOwnerPinInput(""); setOwnerPinError(""); }}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-600 font-black text-sm flex items-center justify-center cursor-pointer">
              ✕
            </button>

            <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-tr from-rose-500 to-pink-500 text-white flex items-center justify-center text-sm font-black tracking-wider shadow-lg mb-3">
              TDL
            </div>

            <h3 className="text-xl font-black text-zinc-900 font-serif-lux mb-1">
              Owner Security Check
            </h3>
            <p className="text-xs text-zinc-500 mb-5">
              Enter Master PIN to open The Damian Label salon records &amp; revenue manager.
            </p>

            <form onSubmit={handleVerifyOwnerPin} className="space-y-4">
              <div>
                <input 
                  type="password" 
                  maxLength={6}
                  autoFocus
                  value={ownerPinInput}
                  onChange={(e) => { setOwnerPinInput(e.target.value); setOwnerPinError(""); }}
                  placeholder="Enter 4-Digit PIN"
                  className="w-full text-center px-4 py-3 rounded-2xl border-2 border-rose-200 focus:border-rose-600 text-xl font-mono tracking-widest outline-none bg-rose-50/50 focus:bg-white transition"
                />
                {ownerPinError && (
                  <p className="text-xs text-rose-600 font-bold mt-2">
                    {ownerPinError}
                  </p>
                )}
              </div>

              <button 
                type="submit"
                style={{
                  backgroundColor: '#e11d48',
                  background: 'linear-gradient(135deg, #e11d48 0%, #f43f5e 100%)'
                }}
                className="w-full py-3 rounded-full text-white font-black text-xs sm:text-sm shadow-lg hover:shadow-xl active:scale-95 transition cursor-pointer">
                Unlock Salon Manager 
              </button>

              <p className="text-[11px] text-zinc-400">
                 Confidential Studio Portal • Master PIN Protected
              </p>
            </form>
          </div>
        </div>
      )}

      {/* 14. DEDICATED PRINTABLE RECEIPT MODAL */}
      {receiptToPrint && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-backdrop overflow-y-auto">
          <div id="printable-receipt-modal" className="bg-white rounded-[32px] max-w-xl w-full p-8 shadow-2xl relative text-left border border-zinc-200 my-8">
            {/* Top Controls (Hidden on Print) */}
            <div className="flex justify-between items-center pb-4 mb-4 border-b border-zinc-200 no-print">
              <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Official Studio Receipt</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleTriggerBrowserPrint}
                  className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow flex items-center gap-1.5 transition">
                  <span>Print Now / Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => setReceiptToPrint(null)}
                  className="w-8 h-8 rounded-full bg-zinc-100 text-zinc-600 flex items-center justify-center font-bold text-xs hover:bg-zinc-200">
                  ✕
                </button>
              </div>
            </div>

            {/* Receipt Content */}
            <div className="space-y-5 text-zinc-800">
              {/* Header */}
              <div className="flex justify-between items-start border-b-2 border-zinc-900 pb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-8 h-8 rounded-lg gradient-babe text-white font-black flex items-center justify-center text-xs">TDL</div>
                    <h2 className="text-xl font-black text-zinc-900 font-serif-lux tracking-wide">THE DAMIAN LABEL</h2>
                  </div>
                  <p className="text-xs text-zinc-600 font-medium">Luxury Wig Revamping, Wigging, Ventilation &amp; Nails</p>
                  <p className="text-[11px] text-zinc-500">Ago Palace Way, Lagos, Nigeria • +234 810 002 4096</p>
                  <p className="text-[11px] text-zinc-500">IG: @the_damian_label • TikTok: @thedamianslabel</p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 block">Receipt / Booking ID</span>
                  <span className="text-lg font-mono font-black text-rose-600">#{receiptToPrint.id}</span>
                  <p className="text-[10px] text-zinc-400 mt-1">{new Date(receiptToPrint.createdAt || Date.now()).toLocaleDateString("en-NG", { dateStyle: "medium" })}</p>
                </div>
              </div>

              {/* Watermark Status Stamp */}
              <div className="py-2 text-center">
                {receiptToPrint.status === "Confirmed" ? (
                  <div className="inline-block px-5 py-2 rounded-xl watermark-stamp-verified font-black text-xs uppercase tracking-widest bg-emerald-50">
                    ✓ OFFICIAL RECEIPT — PAYMENT VERIFIED &amp; SCHEDULE CONFIRMED
                  </div>
                ) : (
                  <div className="inline-block px-5 py-2 rounded-xl watermark-stamp-pending font-black text-xs uppercase tracking-widest bg-amber-50">
                    PROVISIONAL RECEIPT — AWAITING STUDIO BANK CREDIT CHECK
                  </div>
                )}
              </div>

              {/* Client & Booking Schedule Info */}
              <div className="grid grid-cols-2 gap-4 bg-zinc-50 p-4 rounded-2xl border border-zinc-200 text-xs">
                <div>
                  <span className="text-[10px] uppercase font-bold text-zinc-400 block mb-1">Billed To (Client):</span>
                  <p className="font-bold text-zinc-900 text-sm">{receiptToPrint.clientName}</p>
                  <p className="text-zinc-600">{receiptToPrint.clientPhone}</p>
                  <p className="text-zinc-500">{receiptToPrint.clientEmail}</p>
                  {receiptToPrint.clientInstagram && receiptToPrint.clientInstagram !== "None" && (
                    <p className="text-pink-600 font-semibold">{receiptToPrint.clientInstagram}</p>
                  )}
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-zinc-400 block mb-1">Appointment Schedule:</span>
                  <p className="font-bold text-rose-600 text-sm">{formatReadableDate(receiptToPrint.date)}</p>
                  <p className="font-semibold text-zinc-800">Time: {receiptToPrint.time}</p>
                  <p className="text-zinc-600">Mode: {receiptToPrint.deliveryMode}</p>
                </div>
              </div>

              {/* Items Table */}
              <div className="border border-zinc-200 rounded-2xl overflow-hidden text-xs">
                <table className="w-full text-left">
                  <thead className="bg-zinc-100 text-zinc-700 text-[11px] font-bold uppercase">
                    <tr>
                      <th className="p-3">Description</th>
                      <th className="p-3 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200">
                    <tr>
                      <td className="p-3 font-semibold text-zinc-900">
                        {receiptToPrint.serviceName}
                        <span className="block text-[10px] text-zinc-500 font-normal">Primary Salon Service</span>
                      </td>
                      <td className="p-3 text-right font-bold text-zinc-900">{formatNaira(receiptToPrint.servicePrice)}</td>
                    </tr>
                    {receiptToPrint.addons && receiptToPrint.addons.length > 0 && (
                      <tr>
                        <td className="p-3 text-zinc-700">
                          <span className="font-semibold">Custom Add-ons:</span>
                          <ul className="list-disc list-inside text-[11px] text-zinc-500 mt-0.5">
                            {receiptToPrint.addons.map((a, idx) => (
                              <li key={idx}>{a}</li>
                            ))}
                          </ul>
                        </td>
                        <td className="p-3 text-right font-semibold text-zinc-800">+{formatNaira(receiptToPrint.addonsTotal || 0)}</td>
                      </tr>
                    )}
                    {receiptToPrint.discountTotal > 0 && (
                      <tr className="bg-emerald-50/50">
                        <td className="p-3 font-semibold text-emerald-800">VIP Promo Discount</td>
                        <td className="p-3 text-right font-bold text-emerald-700">-{formatNaira(receiptToPrint.discountTotal)}</td>
                      </tr>
                    )}
                  </tbody>
                  <tfoot className="bg-zinc-50 font-bold border-t-2 border-zinc-200">
                    <tr>
                      <td className="p-3 text-zinc-900">Total Value:</td>
                      <td className="p-3 text-right text-base font-black text-zinc-900">{formatNaira(receiptToPrint.finalTotal)}</td>
                    </tr>
                    <tr className="text-emerald-700">
                      <td className="p-3">Amount Paid Online:</td>
                      <td className="p-3 text-right font-black text-sm">{formatNaira(receiptToPrint.amountPaidOnline || receiptToPrint.depositPaid || 0)}</td>
                    </tr>
                    {receiptToPrint.dueAtSalon > 0 && (
                      <tr className={receiptToPrint.balancePaid ? "text-emerald-700" : "text-amber-800"}>
                        <td className="p-3">
                          {receiptToPrint.balancePaid
                            ? `Balance Paid (${receiptToPrint.balanceMethod || "Studio"}):`
                            : "Balance Due at Studio / Delivery:"}
                        </td>
                        <td className="p-3 text-right font-black text-sm">{formatNaira(receiptToPrint.dueAtSalon)}</td>
                      </tr>
                    )}
                  </tfoot>
                </table>
              </div>

              {/* Payment & Verification Footer */}
              <div className="bg-rose-50/60 p-4 rounded-2xl border border-rose-200 text-xs space-y-1">
                <div className="flex justify-between">
                  <span className="text-zinc-600">Payment Channel:</span>
                  <strong className="text-zinc-900">{receiptToPrint.paymentMethod === 'bank_transfer' ? 'Direct Nigerian Bank Transfer' : 'Paystack Online (Card/Transfer/USSD)'}</strong>
                </div>
                {receiptToPrint.balancePaid && (
                  <div className="flex justify-between">
                    <span className="text-zinc-600">Balance Payment Method:</span>
                    <strong className="text-emerald-700">{receiptToPrint.balanceMethod} (Settled)</strong>
                  </div>
                )}
                {receiptToPrint.paymentReference && (
                  <div className="flex justify-between font-mono">
                    <span className="text-zinc-600">Transaction Reference:</span>
                    <strong className="text-rose-600">{receiptToPrint.paymentReference}</strong>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-zinc-600">Studio Phone / WhatsApp:</span>
                  <strong className="text-emerald-700">+234 810 002 4096</strong>
                </div>
                <p className="pt-2 mt-2 border-t border-rose-200/70 text-[11px] text-amber-900 font-semibold">
                  Policy Notice: Lateness attracts a fine. Please arrive on time for your scheduled appointment.
                </p>
              </div>

              {/* Studio Policy Note */}
              <div className="text-[10px] text-zinc-400 text-center border-t border-zinc-200 pt-3">
                <p>Thank you for choosing <strong>The Damian Label</strong>! Ago Palace Way, Lagos, Nigeria.</p>
                <p>Follow us on Instagram <strong>@the_damian_label</strong> &amp; TikTok <strong>@thedamianslabel</strong> to see our latest work.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 14. TOAST NOTIFICATIONS */}
      <div className="fixed top-6 right-6 z-50 space-y-2">
        {toasts.map(t => (
          <div key={t.id} className="px-4 py-2 rounded-xl bg-white shadow-xl border border-rose-200 text-xs font-bold text-zinc-800 flex items-center gap-2">
            <span>{t.type === "success" ? "" : t.type === "warning" ? "" : ""}</span>
            <span>{t.message}</span>
          </div>
        ))}
      </div>

      {/* 15. FLOATING LUCKY SLAY WHEEL TRIGGER BUTTON (Tablet & PC only; mobile uses header/menu so nothing is covered) */}
      <button 
        type="button"
        onClick={() => { playCuteBubblePop(); setIsSpinWheelOpen(true); }}
        style={{
          background: 'linear-gradient(135deg, #be123c 0%, #e11d48 100%)',
          boxShadow: '0 8px 25px rgba(225, 29, 72, 0.35)',
          color: '#ffffff',
          border: '1px solid rgba(255, 255, 255, 0.5)'
        }}
        className="hidden sm:flex fixed bottom-6 right-6 z-40 px-4 py-2.5 rounded-full items-center gap-2 cursor-pointer hover:scale-105 active:scale-95 transition-all shadow-xl font-bold text-xs tracking-wide">
        <span>
          {spinCount >= 2 ? "Wheel Used (2/2)" : spinCount === 1 ? "1 Spin Left" : "Spin for Discount"}
        </span>
      </button>

      {/* 17B. FULL-SCREEN GALLERY LIGHTBOX VIEWER (ROOT LEVEL — ALWAYS CENTERED IN VIEWPORT) */}
      {lightboxIndex !== null && (() => {
        const item = STUDIO_WORK_SLIDES[lightboxIndex];
        const prev = (e) => {
          e.stopPropagation();
          setLightboxIndex((p) => (p - 1 + STUDIO_WORK_SLIDES.length) % STUDIO_WORK_SLIDES.length);
        };
        const next = (e) => {
          e.stopPropagation();
          setLightboxIndex((p) => (p + 1) % STUDIO_WORK_SLIDES.length);
        };
        const waText = encodeURIComponent(`Hello The Damian Label! I love the "${item.title}" (${item.category}) look from your gallery. Can I book this style?`);

        return (
          <div
            className="fixed inset-0 z-[100] bg-zinc-950/92 backdrop-blur-md flex items-center justify-center p-3 sm:p-8 overflow-y-auto"
            onClick={() => setLightboxIndex(null)}>
            <button
              type="button"
              aria-label="Close gallery viewer"
              onClick={() => setLightboxIndex(null)}
              className="fixed top-3.5 right-3.5 sm:top-5 sm:right-5 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white/15 hover:bg-white/30 text-white border border-white/25 flex items-center justify-center text-sm sm:text-base font-bold cursor-pointer transition z-20">
              ✕
            </button>

            <button
              type="button"
              aria-label="Previous look"
              onClick={prev}
              className="fixed left-2 sm:left-6 top-[25dvh] md:top-1/2 -translate-y-1/2 w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-black/55 sm:bg-white/15 hover:bg-white/30 text-white border border-white/25 flex items-center justify-center text-xl sm:text-2xl cursor-pointer transition z-20">
              ‹
            </button>

            <button
              type="button"
              aria-label="Next look"
              onClick={next}
              className="fixed right-2 sm:right-6 top-[25dvh] md:top-1/2 -translate-y-1/2 w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-black/55 sm:bg-white/15 hover:bg-white/30 text-white border border-white/25 flex items-center justify-center text-xl sm:text-2xl cursor-pointer transition z-20">
              ›
            </button>

            <div
              className="max-w-4xl w-full my-auto grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-6 items-center bg-zinc-900/70 border border-white/10 rounded-3xl p-3.5 sm:p-7 shadow-2xl"
              onClick={(e) => e.stopPropagation()}>
              <div className="md:col-span-7 flex items-center justify-center">
                <img
                  src={item.image}
                  alt={item.title}
                  className="max-h-[40dvh] sm:max-h-[52vh] md:max-h-[76vh] w-auto rounded-2xl shadow-2xl object-contain"
                />
              </div>
              <div className="md:col-span-5 text-white space-y-2 sm:space-y-4 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-2.5 flex-wrap">
                  <span className="text-[10px] sm:text-[11px] font-mono tracking-[0.2em] text-zinc-400">
                    {String(lightboxIndex + 1).padStart(2, "0")} / {String(STUDIO_WORK_SLIDES.length).padStart(2, "0")}
                  </span>
                  <span className="text-zinc-600">·</span>
                  <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-rose-300">
                    {item.category}
                  </span>
                </div>
                <h3 className="text-lg sm:text-3xl font-serif-lux font-semibold leading-tight">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-300 leading-snug sm:leading-relaxed">
                  {item.caption}
                </p>
                <div className="pt-2 sm:pt-3 grid grid-cols-2 md:grid-cols-1 gap-2 sm:gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleUseGalleryLook(item)}
                    className="w-full py-2.5 sm:py-3 px-3 sm:px-6 rounded-full gradient-babe text-white text-[11px] sm:text-sm font-bold shadow-lg hover:scale-[1.02] transition cursor-pointer whitespace-nowrap">
                    Book / Customize
                  </button>
                  <a
                    href={`https://wa.me/2348100024096?text=${waText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 sm:py-3 px-3 sm:px-6 rounded-full bg-[#25D366] hover:bg-[#1fb959] text-white text-[11px] sm:text-sm font-bold flex items-center justify-center gap-1.5 sm:gap-2 transition whitespace-nowrap">
                    <WhatsAppIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current flex-shrink-0" />
                    <span>Ask on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* 18. LUCKY SLAY FORTUNE WHEEL MODAL */}
      {isSpinWheelOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-3 sm:p-5 overflow-y-auto">
          <div className="bg-white p-5 sm:p-8 rounded-[32px] max-w-xl w-full border border-rose-200/80 shadow-2xl relative text-center my-auto max-h-[95vh] overflow-y-auto">
            
            {/* Close Button */}
            <button 
              type="button" 
              onClick={() => setIsSpinWheelOpen(false)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-700 font-bold text-sm flex items-center justify-center cursor-pointer transition">
              ✕
            </button>

            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-rose-500 block mb-1">
              The Damian Label
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-zinc-900 font-serif-lux mb-1.5">
              Spin &amp; Win Studio Discounts
            </h3>
            
            {/* Spin Counter Status Badge */}
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-xs font-bold text-rose-700 mb-3">
              <span>{spinCount === 0 ? "2 Spins Available Today" : spinCount === 1 ? "1 Final Spin Remaining Today" : "2 of 2 Daily Spins Used"}</span>
            </div>

            {/* Visual Spinning Wheel — Large & High-Readability */}
            <div className="relative w-[min(82vw,370px)] h-[min(82vw,370px)] mx-auto mb-5 mt-3 flex items-center justify-center">
              {/* Top Pointer Arrow (Centered at 12 o'clock) */}
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center pointer-events-none drop-shadow-xl">
                <div className="w-4 h-4 rounded-full bg-zinc-900 border-2 border-white shadow-md -mb-1.5 z-10"></div>
                <div className="w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[24px] border-t-zinc-900"></div>
              </div>

              {/* Rotating Wheel Container */}
              <div 
                className="w-full h-full rounded-full border-[6px] border-zinc-900 shadow-2xl overflow-hidden relative ring-4 ring-rose-100"
                style={{
                  transform: `rotate(${wheelRotation}deg)`,
                  transition: isSpinning ? "transform 3.8s cubic-bezier(0.15, 0.9, 0.25, 1)" : "none",
                  boxShadow: "0 16px 45px rgba(24, 24, 27, 0.28)"
                }}>
                <svg viewBox="0 0 100 100" className="w-full h-full block">
                  {WHEEL_PRIZES.map((prize, idx) => {
                    const sector = 360 / WHEEL_PRIZES.length;
                    const startAngle = idx * sector;
                    const endAngle = (idx + 1) * sector;
                    const x1 = 50 + 50 * Math.cos((Math.PI * (startAngle - 90)) / 180);
                    const y1 = 50 + 50 * Math.sin((Math.PI * (startAngle - 90)) / 180);
                    const x2 = 50 + 50 * Math.cos((Math.PI * (endAngle - 90)) / 180);
                    const y2 = 50 + 50 * Math.sin((Math.PI * (endAngle - 90)) / 180);
                    const path = `M 50 50 L ${x1} ${y1} A 50 50 0 0 1 ${x2} ${y2} Z`;
                    
                    const midAngle = startAngle + (sector / 2);
                    const isWinningSlice = wonWheelPrize && (wonWheelPrize.id === prize.id);
                    const hasLine2 = Boolean(prize.line2 && prize.line2.trim());

                    return (
                      <g key={prize.id || idx}>
                        <path 
                          d={path} 
                          fill={prize.color} 
                          stroke={isWinningSlice ? "#fde047" : "#ffffff"} 
                          strokeWidth={isWinningSlice ? "1.8" : "0.8"} 
                        />
                        {/* Large, Centered, Straight Slice Label */}
                        <g transform={`rotate(${midAngle}, 50, 50)`}>
                          {hasLine2 ? (
                            <>
                              <text
                                x="50"
                                y="18.5"
                                fill="#ffffff"
                                fontSize={prize.isDiscount ? "4.6" : "4.2"}
                                fontWeight="900"
                                letterSpacing="0.15"
                                textAnchor="middle"
                                dominantBaseline="central"
                                style={{ paintOrder: "stroke", stroke: "rgba(0,0,0,0.22)", strokeWidth: "0.6px" }}>
                                {prize.line1}
                              </text>
                              <text
                                x="50"
                                y="24.5"
                                fill={prize.isDiscount ? "#fef08a" : "#ffffff"}
                                fontSize={prize.id === "jackpot15" ? "3.5" : "4.0"}
                                fontWeight="900"
                                letterSpacing="0.2"
                                textAnchor="middle"
                                dominantBaseline="central"
                                style={{ paintOrder: "stroke", stroke: "rgba(0,0,0,0.22)", strokeWidth: "0.55px" }}>
                                {prize.line2}
                              </text>
                            </>
                          ) : (
                            <text
                              x="50"
                              y="21"
                              fill="#ffffff"
                              fontSize="4.1"
                              fontWeight="800"
                              letterSpacing="0.1"
                              textAnchor="middle"
                              dominantBaseline="central"
                              style={{ paintOrder: "stroke", stroke: "rgba(0,0,0,0.2)", strokeWidth: "0.5px" }}>
                              {prize.line1}
                            </text>
                          )}
                        </g>
                      </g>
                    );
                  })}
                  {/* Subtle inner decorative ring */}
                  <circle cx="50" cy="50" r="49.2" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="0.6" />
                </svg>

                {/* Center Hub */}
                <div className="absolute inset-0 m-auto w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white border-4 border-zinc-900 shadow-xl flex items-center justify-center font-black text-zinc-900 text-xs sm:text-sm tracking-wider">
                  TDL
                </div>
              </div>
            </div>

            {/* Clear Discount Prizes Strip */}
            <div className="grid grid-cols-3 gap-2 mb-5 max-w-md mx-auto">
              <div className="py-2 px-2 rounded-xl bg-rose-50 border border-rose-200">
                <p className="text-xs sm:text-sm font-black text-rose-700 leading-tight">₦1,000 OFF</p>
                <p className="text-[10px] text-zinc-500 mt-0.5">Discount</p>
              </div>
              <div className="py-2 px-2 rounded-xl bg-fuchsia-50 border border-fuchsia-200">
                <p className="text-xs sm:text-sm font-black text-fuchsia-700 leading-tight">₦2,000 OFF</p>
                <p className="text-[10px] text-zinc-500 mt-0.5">Rare Win</p>
              </div>
              <div className="py-2 px-2 rounded-xl bg-zinc-900 border border-zinc-800">
                <p className="text-xs sm:text-sm font-black text-amber-300 leading-tight">15% OFF</p>
                <p className="text-[10px] text-zinc-300 mt-0.5">Jackpot</p>
              </div>
            </div>

            {/* Action / Result */}
            {wonWheelPrize ? (
              wonWheelPrize.isDiscount ? (
                <div className="space-y-3 bg-rose-50/90 p-4 rounded-2xl border border-rose-300">
                  <p className="text-[11px] font-black uppercase tracking-[0.2em] text-rose-600 mb-1">Winner</p>
                  <h4 className="text-lg font-black text-rose-600 font-serif-lux">
                    JACKPOT WINNER: {wonWheelPrize.label}!
                  </h4>
                  <p className="text-xs text-zinc-700 font-medium">
                    {wonWheelPrize.desc}
                  </p>
                  <div className="bg-white p-2 rounded-xl border border-rose-200 flex items-center justify-center gap-2">
                    <span className="text-xs text-zinc-500 font-bold">PROMO CODE:</span>
                    <strong className="font-mono text-sm text-rose-600 font-black tracking-wider bg-rose-50 px-2.5 py-0.5 rounded border border-rose-200">
                      {wonWheelPrize.code}
                    </strong>
                  </div>
                  <button
                    type="button"
                    onClick={handleApplyWheelPrize}
                    style={{ backgroundColor: '#e11d48' }}
                    className="w-full py-3 rounded-full text-white font-black text-xs sm:text-sm shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition cursor-pointer">
                    Claim &amp; Apply Discount to Booking 
                  </button>
                  <p className="text-[11px] text-zinc-500 font-medium">
                    {spinCount >= 2 ? "You've completed your 2 spins today! Use your code at checkout" : "You have 1 spin remaining! You can spin again or claim this code now "}
                  </p>
                </div>
              ) : (
                <div className="space-y-3 bg-zinc-50 p-4 rounded-2xl border border-zinc-200">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-400 mb-1">Result</p>
                  <h4 className="text-base font-black text-zinc-900 font-serif-lux">
                    {wonWheelPrize.label}
                  </h4>
                  <p className="text-xs text-zinc-600">
                    {wonWheelPrize.desc}
                  </p>
                  <div className="pt-1 flex flex-col sm:flex-row gap-2">
                    {spinCount < 2 ? (
                      <button
                        type="button"
                        onClick={() => { setWonWheelPrize(null); handleSpinWheel(); }}
                        className="flex-1 py-2.5 rounded-full bg-rose-100 hover:bg-rose-200 text-rose-800 font-bold text-xs transition cursor-pointer">
                        Spin Again (1 Spin Left) 
                      </button>
                    ) : (
                      <div className="flex-1 py-2.5 px-3 rounded-full bg-amber-50 border border-amber-200 text-[11px] font-bold text-amber-800 flex items-center justify-center gap-1">
                        <span>2 of 2 Spins Used Today</span>
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => { setIsSpinWheelOpen(false); bookingSectionRef.current?.scrollIntoView({ behavior: "smooth" }); }}
                      style={{ backgroundColor: '#e11d48' }}
                      className="flex-1 py-2.5 rounded-full text-white font-bold text-xs shadow-md hover:scale-105 active:scale-95 transition cursor-pointer">
                      Book Appointment 
                    </button>
                  </div>
                  {spinCount >= 2 && (
                    <p className="text-[11px] text-zinc-500 italic mt-1">
                      You've used both of your spins for today. Come back tomorrow for 2 more, or book your appointment directly. 
                    </p>
                  )}
                </div>
              )
            ) : spinCount >= 2 ? (
              <div className="space-y-3 bg-amber-50/80 p-4 rounded-2xl border border-amber-200">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-700 mb-1">Limit Reached</p>
                <h4 className="text-sm font-black text-amber-900 font-serif-lux">
                  2 of 2 Daily Spins Used!
                </h4>
                <p className="text-xs text-zinc-600">
                  You've used both of your spins for today. Come back tomorrow to spin again, or book your appointment right now. 
                </p>
                <button
                  type="button"
                  onClick={() => { setIsSpinWheelOpen(false); bookingSectionRef.current?.scrollIntoView({ behavior: "smooth" }); }}
                  style={{ backgroundColor: '#e11d48' }}
                  className="w-full py-3 rounded-full text-white font-black text-xs sm:text-sm shadow-md hover:scale-105 active:scale-95 transition cursor-pointer">
                  Book Your Appointment Now 
                </button>
              </div>
            ) : (
              <button
                type="button"
                disabled={isSpinning}
                onClick={handleSpinWheel}
                style={{
                  backgroundColor: '#e11d48',
                  background: 'linear-gradient(135deg, #e11d48 0%, #f43f5e 50%, #be123c 100%)',
                  color: '#ffffff',
                  boxShadow: '0 6px 20px rgba(225, 29, 72, 0.45)'
                }}
                className="w-full py-3.5 rounded-full text-white font-black text-sm uppercase tracking-wider shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition cursor-pointer disabled:opacity-50">
                {isSpinning 
                  ? "Spinning Lucky Wheel..." 
                  : spinCount === 1 
                  ? "USE FINAL SPIN! (1 Left)" 
                  : "SPIN FOR DISCOUNT"}
              </button>
            )}

          </div>
        </div>
      )}

      {/* 19. LIVE LAGOS SOCIAL PROOF ACTIVITY TICKER */}
      {isSocialProofVisible && (
        <div 
          onClick={() => bookingSectionRef.current?.scrollIntoView({ behavior: "smooth" })}
          style={{
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(12px)',
            border: '1.5px solid rgba(251, 113, 133, 0.4)',
            boxShadow: '0 8px 25px rgba(0, 0, 0, 0.08)'
          }}
          className="fixed bottom-5 left-1/2 transform -translate-x-1/2 z-30 hidden lg:flex items-center gap-2.5 px-4 py-2 rounded-full text-xs transition-all shadow-lg cursor-pointer hover:scale-105">
          <span className="text-zinc-700 font-medium">
            <strong className="text-zinc-900 font-bold">{SOCIAL_PROOF_EVENTS[socialProofIndex].client}</strong> from {SOCIAL_PROOF_EVENTS[socialProofIndex].area} booked <span className="text-rose-600 font-bold">{SOCIAL_PROOF_EVENTS[socialProofIndex].service}</span>
          </span>
          <span className="text-[10px] text-zinc-400 font-mono">({SOCIAL_PROOF_EVENTS[socialProofIndex].time})</span>
          <button 
            type="button"
            onClick={(e) => { e.stopPropagation(); setIsSocialProofVisible(false); }}
            className="text-zinc-400 hover:text-zinc-700 ml-1 text-xs cursor-pointer">
            ✕
          </button>
        </div>
      )}

      {/* 20. MOBILE STICKY QUICK-BOOKING BAR */}
      {showMobileStickyBar && (
        <div 
          style={{
            background: 'rgba(255, 255, 255, 0.97)',
            backdropFilter: 'blur(16px)',
            boxShadow: '0 -4px 20px rgba(0, 0, 0, 0.08)'
          }}
          className="fixed bottom-0 left-0 right-0 z-40 md:hidden border-t border-rose-200 px-4 py-2 flex items-center justify-between transition-all">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl gradient-babe text-white font-black text-xs flex items-center justify-center shadow-xs">
              TDL
            </div>
            <div>
              <p className="text-xs font-black text-zinc-900 leading-tight">The Damian Label</p>
              <p className="text-[10px] text-rose-500 font-bold">Ago Palace Way, Lagos</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              playCuteGirlySound();
              bookingSectionRef.current?.scrollIntoView({ behavior: "smooth" });
            }}
            style={{
              backgroundColor: '#e11d48',
              background: 'linear-gradient(135deg, #e11d48 0%, #f43f5e 100%)',
              color: '#ffffff',
              boxShadow: '0 4px 14px rgba(225, 29, 72, 0.4)'
            }}
            className="px-5 py-2 rounded-full text-white font-black text-xs shadow-md active:scale-95 cursor-pointer">
            Book Now 
          </button>
        </div>
      )}
    </div>
  );
}

export { AppErrorBoundary };
export default App;
