import { createHash } from "node:crypto";
import { SetupError, rpc } from "./db.js";

// An error whose message is safe to show to the visitor
export class PublicError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export const json = (body, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

// Wraps a handler so internal errors are logged on the server, never sent to the browser
export const handle = (fn) => async (request) => {
  try {
    return await fn(request);
  } catch (err) {
    if (err instanceof PublicError) return json({ error: err.message }, err.status);
    if (err instanceof SetupError) {
      console.error(err.message);
      return json({ error: "This feature is not connected yet. Please message us on WhatsApp." }, 503);
    }
    console.error(err);
    return json({ error: "Something went wrong. Please try again or message us on WhatsApp." }, 500);
  }
};

export async function readJson(request) {
  const text = await request.text();
  if (text.length > 20_000) throw new PublicError(413, "Request is too large.");
  try {
    const body = JSON.parse(text);
    if (body && typeof body === "object" && !Array.isArray(body)) return body;
  } catch {}
  throw new PublicError(400, "Invalid request.");
}

// Counts this visitor's use of a feature; false once they are over the limit
export function withinLimit(request, name, max, seconds) {
  const ip = request.headers.get("x-real-ip") || request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  // Stored hashed so the database holds no visitor IP addresses
  const key = createHash("sha256").update(`${process.env.SUPABASE_SECRET_KEY}:${name}:${ip}`).digest("hex");
  return rpc("api_rate_limit", { p_key: key, p_max: max, p_seconds: seconds });
}

export async function rateLimit(request, name, max, seconds) {
  if (!(await withinLimit(request, name, max, seconds))) throw new PublicError(429, "Too many attempts. Please wait a while and try again.");
}
