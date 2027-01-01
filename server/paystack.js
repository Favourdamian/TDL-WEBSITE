import { createHmac, timingSafeEqual } from "node:crypto";
import { paystackFee } from "../shared/catalog.js";
import { fromRow } from "../shared/rows.js";
import { rpc } from "./db.js";
import { queueBookingEmails } from "./email.js";

const API = "https://api.paystack.co/transaction";

export const paystackEnabled = () => Boolean(process.env.PAYSTACK_SECRET_KEY);

async function call(path, body) {
  const res = await fetch(API + path, {
    method: body ? "POST" : "GET",
    headers: {
      Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
      ...(body && { "Content-Type": "application/json" })
    },
    ...(body && { body: JSON.stringify(body) })
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.status) throw new Error(`Paystack error ${res.status}: ${data?.message || "unknown"}`);
  return data.data;
}

// Returns the Paystack checkout page to send the customer to
export async function startPayment({ booking, callbackUrl }) {
  const data = await call("/initialize", {
    email: booking.clientEmail,
    amount: (booking.depositPaid + paystackFee(booking.depositPaid)) * 100, // kobo
    currency: "NGN",
    reference: booking.paymentReference,
    callback_url: callbackUrl,
    metadata: {
      booking_amount: booking.depositPaid, // what counts towards the booking, without the fee
      custom_fields: [
        { display_name: "Customer Name", variable_name: "customer_name", value: booking.clientName },
        { display_name: "Service", variable_name: "service", value: booking.serviceName },
        { display_name: "Phone", variable_name: "phone", value: booking.clientPhone }
      ]
    }
  });
  return data.authorization_url;
}

// Asks Paystack whether the money arrived, and if so marks the booking as paid.
// Safe to call repeatedly for the same reference.
export async function settlePayment(reference) {
  const tx = await call(`/verify/${encodeURIComponent(reference)}`);
  if (tx.status === "success" && tx.currency === "NGN" && tx.reference === reference) {
    const paid = Math.floor(tx.amount / 100);
    const row = await rpc("api_mark_paid", { p_reference: reference, p_amount: Math.min(paid, Number(tx.metadata?.booking_amount) || paid) });
    if (row) queueBookingEmails(fromRow(row));
  } else if (tx.status === "success") {
    console.error(`Paystack payment ${reference} succeeded but did not match the order; check it by hand`);
  }
  return tx.status;
}

export function isPaystackSignature(rawBody, signature) {
  if (!paystackEnabled() || !signature) return false;
  const expected = Buffer.from(createHmac("sha512", process.env.PAYSTACK_SECRET_KEY).update(rawBody).digest("hex"));
  const given = Buffer.from(signature);
  return expected.length === given.length && timingSafeEqual(expected, given);
}
