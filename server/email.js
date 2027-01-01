import { waitUntil } from "@vercel/functions";
import { amountReceived, balanceLeft, formatNaira } from "../shared/catalog.js";
import { rpc } from "./db.js";

const env = (name) => (process.env[name] || "").trim();

const ownerTemplate = () => env("EMAILJS_OWNER_TEMPLATE_ID") || env("EMAILJS_TEMPLATE_ID");

export const emailConfigured = () =>
  Boolean(env("EMAILJS_SERVICE_ID") && env("EMAILJS_PUBLIC_KEY") && env("EMAILJS_PRIVATE_KEY") && ownerTemplate());

async function send(templateId, params) {
  const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    signal: AbortSignal.timeout(5000),
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: env("EMAILJS_SERVICE_ID"),
      template_id: templateId,
      user_id: env("EMAILJS_PUBLIC_KEY"),
      accessToken: env("EMAILJS_PRIVATE_KEY"),
      template_params: params
    })
  });
  if (!res.ok) throw new Error(`EmailJS error ${res.status}: ${await res.text()}`);
}

const readableDate = (date) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    weekday: "short", month: "short", day: "numeric", year: "numeric", timeZone: "UTC"
  });

const bookingParams = (b) => ({
  booking_id: b.id,
  client_name: b.clientName,
  client_email: b.clientEmail,
  client_phone: b.clientPhone,
  phone: b.clientPhone,
  client_instagram: b.clientInstagram,
  service_name: b.serviceName,
  addons: b.addons.length ? b.addons.join(", ") : "None",
  booking_date: readableDate(b.date),
  booking_time: b.time,
  delivery_mode: b.deliveryMode,
  total_amount: formatNaira(b.finalTotal),
  amount_paid: formatNaira(b.amountPaidOnline),
  balance_due: formatNaira(b.dueAtSalon),
  payment_ref: b.paymentReference || "N/A",
  notes: b.notes,
  status: b.status
});

export async function sendOwnerEmail(ownerEmail, booking) {
  await send(ownerTemplate(), {
    ...bookingParams(booking),
    to_name: "The Damian Label Studio",
    to_email: ownerEmail,
    reply_to: booking.clientEmail || ownerEmail,
    subject: `New Booking #${booking.id} — ${booking.clientName}`
  });
}

// Uses the customer template, so the owner has nothing extra to set up in EmailJS
export async function sendThankYouEmail(booking, ownerEmail) {
  await send(env("EMAILJS_TEMPLATE_ID") || ownerTemplate(), {
    ...bookingParams(booking),
    amount_paid: formatNaira(amountReceived(booking)),
    balance_due: formatNaira(balanceLeft(booking)),
    status: "Payment received, booking confirmed. Thank you!",
    to_name: booking.clientName,
    to_email: booking.clientEmail,
    reply_to: ownerEmail,
    subject: `Thank you, ${booking.clientName}! Your booking #${booking.id} is confirmed`
  });
}

// A failed email must never fail the booking, so problems are only logged
async function sendBookingEmails(booking) {
  if (!emailConfigured()) return;
  try {
    const settings = await rpc("api_get_settings");
    if (!settings.email_enabled) return;

    const jobs = [];
    if (settings.owner_email) jobs.push(() => sendOwnerEmail(settings.owner_email, booking));
    if (env("EMAILJS_TEMPLATE_ID")) {
      jobs.push(() => send(env("EMAILJS_TEMPLATE_ID"), {
        ...bookingParams(booking),
        to_name: booking.clientName,
        to_email: booking.clientEmail,
        reply_to: settings.owner_email,
        subject: `Your Booking #${booking.id} — The Damian Label`
      }));
    }
    for (const [i, job] of jobs.entries()) {
      if (i > 0) await new Promise((r) => setTimeout(r, 1100)); // EmailJS allows 1 request per second
      await job().catch((err) => console.error("Booking email failed:", err));
    }
  } catch (err) {
    console.error("Booking emails failed:", err);
  }
}

// The customer sees their confirmation straight away; Vercel keeps running until the emails are sent
export const queueBookingEmails = (booking) => waitUntil(sendBookingEmails(booking));
