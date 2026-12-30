import { findPromo } from "../server/booking.js";
import { handle, json, rateLimit, readJson } from "../server/http.js";

// Checks a promo code typed at checkout
export const POST = handle(async (request) => {
  const { code } = await readJson(request);
  await rateLimit(request, "promo", 40, 3600);
  return json({ promo: await findPromo(code) });
});
