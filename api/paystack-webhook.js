import { handle, json } from "../server/http.js";
import { isPaystackSignature, settlePayment } from "../server/paystack.js";

// Paystack calls this after a payment, so the order is recorded even if the customer
// closes the page before returning to the website
export const POST = handle(async (request) => {
  const raw = await request.text();
  if (!isPaystackSignature(raw, request.headers.get("x-paystack-signature"))) return json({ error: "Invalid signature" }, 401);

  const event = JSON.parse(raw);
  const reference = event.data?.reference;
  if (event.event === "charge.success" && typeof reference === "string" && reference.startsWith("TDL-PSTK-")) {
    await settlePayment(reference);
  }
  return json({ received: true });
});
