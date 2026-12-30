import { rpc } from "../server/db.js";
import { handle, json, rateLimit, withinLimit } from "../server/http.js";
import { LOSING_SLICE, WHEEL_CODE_DAYS, drawSlice, newPromoCode } from "../server/wheel.js";

const DAY = 86400;

// Picks the wheel result. A win creates a code that works for one booking.
export const POST = handle(async (request) => {
  // Each browser gets 2 spins a day; this wider limit stops scripts while still allowing
  // for many customers sharing one mobile network address
  await rateLimit(request, "spin", 30, DAY);

  let slice = drawSlice();
  if (slice.promo && !(await withinLimit(request, "spin-win", 1, DAY))) slice = LOSING_SLICE;
  if (!slice.promo) return json({ prizeId: slice.id, promo: null });

  const promo = { code: newPromoCode(), ...slice.promo };
  await rpc("api_create_promo", {
    p_code: promo.code, p_type: promo.type, p_value: promo.value, p_name: promo.name, p_days: WHEEL_CODE_DAYS
  });
  return json({ prizeId: slice.id, promo: { ...promo, validDays: WHEEL_CODE_DAYS } });
});
