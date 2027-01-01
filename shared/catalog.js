// Prices and booking rules. Used by the website to display totals and
// by the server (api/) to calculate them, so a customer cannot change what they owe.

export const DEPOSIT_AMOUNT = 5000;

export const TIME_SLOTS = ["09:30 AM", "11:00 AM", "12:30 PM", "02:00 PM", "03:30 PM", "05:00 PM"];

export const DEFAULT_BANK_DETAILS = {
  bankName: "Moniepoint MFB",
  accountName: "THE DAMIAN LABEL",
  accountNumber: "8100024096"
};

export const DEFAULT_AVAILABILITY = {
  // 0: Sun, 1: Mon, 2: Tue, 3: Wed, 4: Thu, 5: Fri, 6: Sat
  workingDays: [1, 2, 3, 4, 5, 6], // Mon - Sat open by default
  blockedDates: [], // Array of "YYYY-MM-DD" dates blocked by owner
  acceptingOrders: true,
  customNotice: "Studio open Monday - Saturday. Ago Palace Way, Lagos."
};

export const SERVICES = [
  // 1. HAIRSTYLING (from Official Pricelist)
  {
    id: "hair-revamp-styling",
    category: "Hairstyling",
    name: "Revamping & Styling",
    price: 12000,
    duration: "72 hrs turnaround",
    image: "images/tdl-revamp-after.webp"
  },
  {
    id: "hair-stretching",
    category: "Hairstyling",
    name: "Stretching (from ₦6,000)",
    price: 6000,
    duration: "24 – 48 hrs",
    image: "images/tdl-honey-highlight-bob.webp"
  },
  {
    id: "hair-tiwa-wig",
    category: "Hairstyling",
    name: "Tiwa Wig",
    price: 15000,
    duration: "72 hrs turnaround",
    image: "images/tdl-brown-pin-curls.webp"
  },
  {
    id: "hair-filling",
    category: "Hairstyling",
    name: "Filling (from ₦6,000)",
    price: 6000,
    duration: "2 – 4 days",
    image: "images/tdl-lace-after-v2.webp"
  },
  {
    id: "hair-wigging",
    category: "Hairstyling",
    name: "Wigging",
    price: 10000,
    duration: "3 – 5 days",
    image: "images/tdl-melt-band-curls.webp"
  },
  {
    id: "hair-glueless",
    category: "Hairstyling",
    name: "Glueless",
    price: 10000,
    duration: "72 hrs turnaround",
    image: "images/tdl-black-glueless-curls.webp"
  },

  // 2. NAILS — ACRYLIC (from Official Pricelist)
  {
    id: "nail-acrylic-short",
    category: "Acrylic Nails",
    name: "Acrylic — Short",
    price: 8000,
    duration: "60 mins",
    image: "images/tdl-ruby-almond-nails.webp"
  },
  {
    id: "nail-acrylic-medium",
    category: "Acrylic Nails",
    name: "Acrylic — Medium",
    price: 11000,
    duration: "75 mins",
    image: "images/tdl-gold-french-chrome-nails.webp"
  },
  {
    id: "nail-acrylic-long",
    category: "Acrylic Nails",
    name: "Acrylic — Long",
    price: 13000,
    duration: "90 mins",
    image: "images/tdl-pink-leopard-stiletto.webp"
  },
  {
    id: "nail-acrylic-xlong",
    category: "Acrylic Nails",
    name: "Acrylic — X-long",
    price: 16000,
    duration: "105 mins",
    image: "images/tdl-red-stiletto-nails.webp"
  },

  // 3. NAILS — GEL-X (from Official Pricelist)
  {
    id: "nail-gelx-short",
    category: "Gel-X Nails",
    name: "Gel-X — Short",
    price: 6000,
    duration: "45 mins",
    image: "images/tdl-ruby-almond-nails.webp"
  },
  {
    id: "nail-gelx-medium",
    category: "Gel-X Nails",
    name: "Gel-X — Medium",
    price: 8000,
    duration: "60 mins",
    image: "images/tdl-pink-polkadot-french.webp"
  },
  {
    id: "nail-gelx-long",
    category: "Gel-X Nails",
    name: "Gel-X — Long",
    price: 11000,
    duration: "75 mins",
    image: "images/tdl-silver-cateye-french.webp"
  },
  {
    id: "nail-gelx-xlong",
    category: "Gel-X Nails",
    name: "Gel-X — X-long",
    price: 12000,
    duration: "90 mins",
    image: "images/tdl-red-white-swirl-stiletto.webp"
  },

  // 4. TOE (from Official Pricelist)
  {
    id: "toe-big-toe",
    category: "Toe",
    name: "Toe — Big toe",
    price: 4000,
    duration: "30 mins",
    image: "images/tdl-polkadot-nail-art.webp"
  },
  {
    id: "toe-painting",
    category: "Toe",
    name: "Toe — Painting",
    price: 3000,
    duration: "30 mins",
    image: "images/tdl-ruby-almond-nails.webp"
  },
  {
    id: "toe-acrylic",
    category: "Toe",
    name: "Toe — Acrylic",
    price: 10000,
    duration: "60 mins",
    image: "images/tdl-3d-floral-mix-nails.webp"
  }
];

export const ADDONS = [
  { id: "design-chrome", name: "Chrome (per finger)", price: 250, appliesTo: "nails" },
  { id: "design-charm", name: "Charm (per finger)", price: 250, appliesTo: "nails" },
  { id: "design-3d-flower", name: "3D flower (per finger)", price: 250, appliesTo: "nails" },
  { id: "design-blooming-gel", name: "Blooming gel (per finger)", price: 250, appliesTo: "nails" },
  { id: "design-french-tip", name: "French-tip (per finger)", price: 200, appliesTo: "nails" }
];

export function calculateTotals({ service, addons, promo, paymentOption }) {
  const servicePrice = service ? service.price : 0;
  const addonsPrice = addons.reduce((sum, a) => sum + a.price * (a.qty || 1), 0);
  const subtotal = servicePrice + addonsPrice;

  let discount = 0;
  if (promo?.type === "percent") discount = Math.round((subtotal * promo.value) / 100);
  else if (promo?.type === "fixed") discount = Math.min(promo.value, subtotal);

  const finalTotal = Math.max(0, subtotal - discount);
  const deposit = Math.min(DEPOSIT_AMOUNT, finalTotal);
  const dueAtSalon = finalTotal - deposit;
  const amountToPayNow = paymentOption === "deposit" ? deposit : finalTotal;
  return { servicePrice, addonsPrice, subtotal, discount, finalTotal, deposit, dueAtSalon, amountToPayNow };
}

// What to add to a Paystack payment so the studio still receives the full amount.
// Paystack keeps 1.5% + ₦100 of a Nigerian payment: no ₦100 under ₦2,500, never more than ₦2,000.
export function paystackFee(amount) {
  const small = amount / 0.985;
  const total = small < 2500 ? small : (amount + 100) / 0.985;
  return Math.min(2000, Math.ceil(total) - amount);
}

// Money received so far for a booking: paid when booking, the balance, and anything extra
export function amountReceived(b) {
  if (b.status === "Declined") return 0;
  const balance = b.balancePaid ? b.balancePaidAmount || b.dueAtSalon || 0 : 0;
  return (b.amountPaidOnline || b.depositPaid || 0) + balance + (b.extraPaid || 0);
}

// What the client still owes. Extra money paid early reduces the balance.
export function balanceLeft(b) {
  const balance = b.balancePaid ? b.balancePaidAmount || b.dueAtSalon || 0 : 0;
  return Math.max(0, (b.dueAtSalon || 0) - balance - (b.extraPaid || 0));
}

// Any way a customer writes a Nigerian number -> the 234... form WhatsApp links need
export function toWhatsAppNumber(phone) {
  return "234" + phone.replace(/\D/g, "").replace(/^(00)?234/, "").replace(/^0/, "");
}

// "02:00 PM" on a Lagos date -> two-hour calendar slot in UTC, e.g. "20270105T130000Z/20270105T150000Z"
export function toCalendarRange(date, time) {
  const [, hour, minute, half] = time.match(/^(\d{1,2}):(\d{2}) (AM|PM)$/);
  const hour24 = String((hour % 12) + (half === "PM" ? 12 : 0)).padStart(2, "0");
  const start = Date.parse(`${date}T${hour24}:${minute}:00+01:00`);
  const stamp = (ms) => new Date(ms).toISOString().replace(/[-:]|\.\d{3}/g, "");
  return `${stamp(start)}/${stamp(start + 2 * 3600_000)}`;
}

export function formatNaira(amount) {
  return "₦" + Number(amount || 0).toLocaleString("en-NG");
}
