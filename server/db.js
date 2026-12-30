// Thrown when the Supabase keys have not been added yet
export class SetupError extends Error {}

export class DbError extends Error {
  constructor(status, body) {
    super(`Database error ${status}: ${body?.message || "unknown"}`);
    this.code = body?.code;
  }
}

async function callFunction(name, args, headers) {
  const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  if (!url || !headers.apikey) throw new SetupError("Supabase keys are missing. Run: npm run check-setup");
  const res = await fetch(`${url}/rest/v1/rpc/${name}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(args)
  });
  const body = await res.json().catch(() => null);
  if (!res.ok) throw new DbError(res.status, body);
  return body;
}

// Runs a database function with full server access
export function rpc(name, args = {}) {
  const key = process.env.SUPABASE_SECRET_KEY;
  const headers = { apikey: key };
  // Older service_role keys are JWTs and must also be sent as a bearer token
  if (key?.startsWith("eyJ")) headers.Authorization = `Bearer ${key}`;
  return callFunction(name, args, headers);
}

// True only if the request carries a valid login belonging to the owner
export async function isOwnerRequest(request) {
  const authorization = request.headers.get("authorization");
  if (!authorization?.startsWith("Bearer ")) return false;
  try {
    return (await callFunction("is_admin", {}, { apikey: process.env.VITE_SUPABASE_PUBLISHABLE_KEY, Authorization: authorization })) === true;
  } catch (err) {
    if (err instanceof DbError) return false;
    throw err;
  }
}
