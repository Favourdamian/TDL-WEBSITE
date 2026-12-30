import { randomInt, randomUUID } from "node:crypto";
import { ADDONS, SERVICES, TIME_SLOTS, calculateTotals, formatNaira } from "../shared/catalog.js";
import { rpc } from "./db.js";
import { PublicError } from "./http.js";

export const newBookingId = () => `TDL-${randomInt(100000, 1000000)}`;

function text(value, label, max, required = false) {
  const clean = typeof value === "string" ? value.trim() : "";
  if (required && !clean) throw new PublicError(400, `Please enter your ${label}.`);
  if (clean.length > max) throw new PublicError(400, `Your ${label} is too long.`);
  return clean;
}

// Lagos is UTC+1 all year
const lagosDate = (offsetDays = 0) =>
  new Date(Date.now() + 3600_000 + offsetDays * 86400_000).toISOString().slice(0, 10);

function checkSlot(date, time, availability) {
  if (availability.acceptingOrders === false) {
    throw new PublicError(409, "Online bookings are paused right now. Please message us on WhatsApp.");
  }
  const day = new Date(`${date}T00:00:00Z`);
  const isRealDate = /^\d{4}-\d{2}-\d{2}$/.test(date) && !Number.isNaN(day.getTime()) && day.toISOString().startsWith(date);
  if (!isRealDate || date < lagosDate() || date > lagosDate(180)) {
    throw new PublicError(400, "Please choose a valid appointment date.");
  }
  if (!availability.workingDays.includes(day.getUTCDay()) || availability.blockedDates.includes(date)) {
    throw new PublicError(409, "The studio is not available on that date. Please pick another day.");
  }
  if (!TIME_SLOTS.includes(time)) throw new PublicError(400, "Please choose a valid appointment time.");
}

// Looks up a promo code; fails if it is wrong, expired or already used
export async function findPromo(input) {
  const code = text(input, "promo code", 30, true).toUpperCase();
  const promo = await rpc("api_get_promo", { p_code: code });
  if (!promo) throw new PublicError(400, "That promo code is not valid, has expired, or has already been used.");
  return promo;
}

// Turns what the browser sent into a trustworthy booking. Prices sent by the browser are ignored.
export async function buildBooking(input, availability) {
  const service = SERVICES.find((s) => s.id === input.serviceId);
  if (!service) throw new PublicError(400, "Please choose a service.");

  const requested = Array.isArray(input.addons) ? input.addons : [];
  const addons = ADDONS.flatMap((addon) => {
    const match = requested.find((a) => a?.id === addon.id);
    if (!match) return [];
    if (!Number.isInteger(match.qty) || match.qty < 1 || match.qty > 10) throw new PublicError(400, "Invalid design quantity.");
    return [{ ...addon, qty: match.qty }];
  });

  const { paymentOption, paymentMethod } = input;
  if (!["deposit", "full"].includes(paymentOption) || !["paystack", "bank_transfer"].includes(paymentMethod)) {
    throw new PublicError(400, "Please choose how you want to pay.");
  }

  const clientName = text(input.name, "name", 100, true);
  const clientPhone = text(input.phone, "phone number", 30, true);
  const clientEmail = text(input.email, "email", 200, true);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clientEmail)) throw new PublicError(400, "Please enter a valid email address.");
  if (clientPhone.replace(/\D/g, "").length < 7) throw new PublicError(400, "Please enter a valid phone number.");
  checkSlot(String(input.date), input.time, availability);

  const promo = input.promoCode ? await findPromo(input.promoCode) : null;
  const totals = calculateTotals({ service, addons, promo, paymentOption });
  const online = paymentMethod === "paystack";
  return {
    id: newBookingId(),
    clientName,
    clientEmail,
    clientPhone,
    clientInstagram: text(input.instagram, "Instagram handle", 60) || "None",
    deliveryMode: text(input.deliveryMode, "delivery preference", 100),
    serviceName: service.name,
    servicePrice: service.price,
    addons: addons.map((a) => `${a.name} × ${a.qty} (${formatNaira(a.price * a.qty)})`),
    addonsTotal: totals.addonsPrice,
    discountTotal: totals.discount,
    promoCode: promo?.code ?? null,
    finalTotal: totals.finalTotal,
    depositPaid: totals.amountToPayNow,
    dueAtSalon: totals.finalTotal - totals.amountToPayNow,
    amountPaidOnline: online ? 0 : totals.amountToPayNow,
    paymentOption,
    paymentMethod,
    // Hard to guess on purpose: it is what lets a customer see their receipt after paying
    paymentReference: `TDL-${online ? "PSTK" : "TXF"}-${randomUUID()}`,
    paymentStatus: online ? "Awaiting Paystack Payment" : "Direct Bank Transfer (Awaiting Studio Credit Alert)",
    status: online ? "Awaiting Payment" : "Pending Verification",
    date: input.date,
    time: input.time,
    notes: text(input.notes, "notes", 1000) || "None"
  };
}
