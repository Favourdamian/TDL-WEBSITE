import { rpc } from "../server/db.js";
import { handle, json } from "../server/http.js";
import { paystackEnabled } from "../server/paystack.js";

// What every visitor may see: opening days, bank transfer details, payment options
export const GET = handle(async () => {
  const s = await rpc("api_get_settings");
  return json({ availability: s.availability, bankDetails: s.bank_details, paystackEnabled: paystackEnabled() });
});
