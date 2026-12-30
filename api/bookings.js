import { fromRow, toRow } from "../shared/rows.js";
import { buildBooking, newBookingId } from "../server/booking.js";
import { rpc } from "../server/db.js";
import { sendBookingEmails } from "../server/email.js";
import { PublicError, handle, json, rateLimit, readJson } from "../server/http.js";
import { paystackEnabled, startPayment } from "../server/paystack.js";

async function save(booking) {
  for (let attempt = 0; ; attempt++) {
    try {
      return fromRow(await rpc("api_create_booking", { p_booking: toRow(booking) }));
    } catch (err) {
      if (err.code === "TDL01") throw new PublicError(409, "That promo code was just used. Remove it or enter another one.");
      if (err.code !== "23505" || attempt === 4) throw err; // 23505 = that booking number is taken
      booking = { ...booking, id: newBookingId() };
    }
  }
}

export const POST = handle(async (request) => {
  const input = await readJson(request);
  // Generous because many customers can share one mobile network address
  await rateLimit(request, "booking", 20, 3600);

  const settings = await rpc("api_get_settings");
  const booking = await buildBooking(input, settings.availability);

  if (booking.paymentMethod === "paystack") {
    if (!paystackEnabled()) throw new PublicError(503, "Online payment is unavailable right now. Please choose bank transfer.");
    let paymentUrl;
    try {
      paymentUrl = await startPayment({ booking, callbackUrl: new URL("/", request.url).href });
    } catch (err) {
      console.error(err);
      throw new PublicError(502, "Could not reach Paystack. Please try again or choose bank transfer.");
    }
    await save(booking);
    return json({ paymentUrl }, 201);
  }

  const saved = await save(booking);
  await sendBookingEmails(saved);
  return json({ booking: saved }, 201);
});
