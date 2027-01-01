import { rpc } from "../server/db.js";
import { PublicError, handle, json, rateLimit, readJson } from "../server/http.js";

const BOTS = /bot|crawl|spider|slurp|preview|headless|lighthouse|facebookexternalhit/i;

const SOURCES = ["tiktok", "instagram", "whatsapp", "facebook", "google", "other", "direct"];

// Counts a visit for the owner portal. Sent by src/visits.js
export const POST = handle(async (request) => {
  const { visitor, open, source } = await readJson(request);
  if (!/^[0-9a-f]{32}$/.test(visitor)) throw new PublicError(400, "Invalid request.");
  if (BOTS.test(request.headers.get("user-agent") || "")) return json({ ok: true });
  // High, because many customers can share one mobile network address
  await rateLimit(request, "visit", 5000, 86400);
  await rpc("api_track_visit", { p_visitor: visitor, p_open: open === true, p_source: SOURCES.includes(source) ? source : "direct" });
  return json({ ok: true });
});
