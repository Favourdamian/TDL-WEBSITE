import { createHash, timingSafeEqual } from "node:crypto";
import { amountReceived } from "../shared/catalog.js";
import { fromRow } from "../shared/rows.js";
import { rpc } from "../server/db.js";
import { PublicError, handle, json } from "../server/http.js";

const hash = (value) => createHash("sha256").update(value).digest();

function isSheetRequest(request) {
  const key = (process.env.GOOGLE_SHEET_KEY || "").trim();
  if (key.length < 32) return false; // not set up, or too easy to guess
  return timingSafeEqual(hash(request.headers.get("authorization") || ""), hash(`Bearer ${key}`));
}

const lagosTime = (iso) => new Date(Date.parse(iso) + 3600_000).toISOString().slice(0, 16).replace("T", " ");

// The booking number must stay first: the sheet uses it to match rows.
// Add new columns at the end so existing sheets stay lined up.
const COLUMNS = [
  ["Booking No.", (b) => b.id],
  ["Booked On", (b) => lagosTime(b.createdAt)],
  ["Name", (b) => b.clientName],
  ["Phone", (b) => b.clientPhone],
  ["Email", (b) => b.clientEmail],
  ["Instagram", (b) => b.clientInstagram],
  ["Service", (b) => b.serviceName],
  ["Add-ons", (b) => b.addons.join(", ")],
  ["Appointment Date", (b) => b.date],
  ["Time", (b) => b.time],
  ["Drop-off / Delivery", (b) => b.deliveryMode],
  ["Total (NGN)", (b) => b.finalTotal],
  ["Discount (NGN)", (b) => b.discountTotal],
  ["Promo Code", (b) => b.promoCode || ""],
  ["To Pay Upfront (NGN)", (b) => b.depositPaid],
  ["Balance (NGN)", (b) => b.dueAtSalon],
  ["Balance Paid", (b) => (b.balancePaid ? "Yes" : "No")],
  ["Payment Method", (b) => (b.paymentMethod === "paystack" ? "Paystack" : "Bank transfer")],
  ["Payment Status", (b) => b.paymentStatus],
  ["Order Status", (b) => b.status],
  ["Service Completed", (b) => (b.serviceCompleted ? "Yes" : "No")],
  ["Notes", (b) => b.notes],
  ["Extra Paid (NGN)", (b) => b.extraPaid || 0],
  ["Total Received (NGN)", amountReceived]
];

// Read by the owner's Google Sheet (google-sheet/Code.gs)
export const GET = handle(async (request) => {
  if (!isSheetRequest(request)) throw new PublicError(401, "Wrong sheet key.");
  const bookings = (await rpc("api_export_bookings")).map(fromRow);
  return json({
    headers: COLUMNS.map(([title]) => title),
    rows: bookings.map((b) => COLUMNS.map(([, value]) => value(b)))
  });
});
