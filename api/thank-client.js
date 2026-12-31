import { fromRow } from "../shared/rows.js";
import { isOwnerRequest, rpc } from "../server/db.js";
import { emailConfigured, sendThankYouEmail } from "../server/email.js";
import { PublicError, handle, json, readJson } from "../server/http.js";

// Thanks the customer once the owner has confirmed their payment in the portal
export const POST = handle(async (request) => {
  if (!(await isOwnerRequest(request))) throw new PublicError(401, "Please log in again.");
  const { reference } = await readJson(request);
  if (typeof reference !== "string" || !reference) throw new PublicError(400, "This order has no payment reference.");

  const row = await rpc("api_get_booking", { p_reference: reference });
  if (!row) throw new PublicError(404, "We could not find that booking.");
  const booking = fromRow(row);
  if (booking.status !== "Confirmed") throw new PublicError(409, "This booking is not confirmed yet.");

  const settings = await rpc("api_get_settings");
  if (!emailConfigured() || !settings.email_enabled || !booking.clientEmail) return json({ sent: false });
  try {
    await sendThankYouEmail(booking, settings.owner_email);
  } catch (err) {
    console.error("Thank-you email failed:", err);
    throw new PublicError(502, "The thank-you email could not be sent.");
  }
  return json({ sent: true });
});
