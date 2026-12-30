import { fromRow } from "../shared/rows.js";
import { rpc } from "../server/db.js";
import { PublicError, handle, json, rateLimit, readJson } from "../server/http.js";
import { paystackEnabled, settlePayment } from "../server/paystack.js";

// Called when a customer returns from the Paystack page
export const POST = handle(async (request) => {
  const { reference } = await readJson(request);
  if (typeof reference !== "string" || !/^TDL-PSTK-[0-9a-f-]{36}$/.test(reference)) throw new PublicError(400, "Invalid payment reference.");
  await rateLimit(request, "verify", 60, 3600);

  let row = await rpc("api_get_booking", { p_reference: reference });
  if (!row) throw new PublicError(404, "We could not find that booking.");

  let paymentState = "success";
  if (row.status === "Awaiting Payment") {
    if (!paystackEnabled()) throw new PublicError(503, "Online payment is unavailable right now.");
    paymentState = await settlePayment(reference);
    row = await rpc("api_get_booking", { p_reference: reference });
  }
  if (row.status === "Awaiting Payment") return json({ paid: false, paymentState });
  return json({ paid: true, booking: fromRow(row) });
});
