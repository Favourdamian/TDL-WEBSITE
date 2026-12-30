// Checks the backend setup using the keys in .env. Run with: npm run check-setup
// Read-only: it changes nothing, sends no email, takes no payment and never prints a key.
import { existsSync } from "node:fs";
import { emailConfigured } from "../server/email.js";

if (existsSync(".env")) process.loadEnvFile(".env");
const env = (name) => (process.env[name] || "").trim();
const url = env("VITE_SUPABASE_URL").replace(/\/$/, "");
const secret = env("SUPABASE_SECRET_KEY");
const publishable = env("VITE_SUPABASE_PUBLISHABLE_KEY");
let problems = 0;

const pass = (text) => console.log(`  OK       ${text}`);
const skip = (text) => console.log(`  OPTIONAL ${text}`);
const fail = (text) => { problems++; console.log(`  FIX      ${text}`); };

async function request(target, options = {}) {
  try {
    const res = await fetch(target, options);
    return { status: res.status, body: await res.json().catch(() => null) };
  } catch {
    return { status: 0, body: null };
  }
}

// Older Supabase keys are JWTs and are also sent as a bearer token
const keyHeaders = (key) => ({ apikey: key, ...(key.startsWith("eyJ") && { Authorization: `Bearer ${key}` }) });
const callFunction = (name, key) => request(`${url}/rest/v1/rpc/${name}`, {
  method: "POST", headers: { "Content-Type": "application/json", ...keyHeaders(key) }, body: "{}"
});

console.log("\nChecking The Damian Label backend...\n");
if (!existsSync(".env")) fail("No .env file. Copy .env.example to .env and fill it in.");

console.log("Supabase");
if (!/^https:\/\/[\w-]+\.supabase\.co$/.test(url) || url.includes("YOUR-PROJECT")) fail("VITE_SUPABASE_URL should look like https://abcd1234.supabase.co");
else if (!secret || secret.endsWith("_xxx") || !publishable || publishable.endsWith("_xxx")) fail("Add SUPABASE_SECRET_KEY and VITE_SUPABASE_PUBLISHABLE_KEY.");
else if (publishable.startsWith("sb_secret_")) fail("VITE_SUPABASE_PUBLISHABLE_KEY holds a SECRET key. Swap it, then replace that secret key in Supabase.");
else {
  const settings = await callFunction("api_get_settings", secret);
  if (settings.status === 0) fail("Could not reach Supabase. Check the URL and your internet connection.");
  else if (settings.status === 404) fail("The database tables are missing. Run the SQL file from step 1 of the README.");
  else if (settings.status !== 200) fail(`Supabase refused SUPABASE_SECRET_KEY (error ${settings.status}). Copy it again.`);
  else {
    pass("Connected, and the tables exist");
    const owners = await callFunction("api_count_owners", secret);
    if (owners.body > 0) pass("Owner login is linked");
    else fail("No owner yet. Do step 2 of the README.");
    if (settings.body.owner_email) pass("Owner alert email is saved");
    else skip("Save your alert email in the portal, under Sound & Alerts");
  }
  const login = await request(`${url}/auth/v1/settings`, { headers: { apikey: publishable } });
  if (login.status !== 200) fail(`Supabase refused VITE_SUPABASE_PUBLISHABLE_KEY (error ${login.status}). Copy it again.`);
  else {
    pass("Publishable key works");
    if (login.body.disable_signup) pass("Public sign-ups are off");
    else fail("Turn off new user sign-ups in the Supabase Authentication settings.");
  }
  const visitor = await request(`${url}/rest/v1/bookings?select=id&limit=1`, { headers: keyHeaders(publishable) });
  if (visitor.status === 200) fail("Visitors can read the bookings table! Do not go live. Run the SQL file again on a new project.");
  else if (visitor.status === 401 || visitor.status === 403) pass("Visitors are blocked from the bookings table");
}

console.log("\nPaystack");
const paystack = env("PAYSTACK_SECRET_KEY");
if (!paystack || paystack.endsWith("_xxx")) skip("No key, so customers can only pay by bank transfer");
else if (!paystack.startsWith("sk_")) fail("PAYSTACK_SECRET_KEY must start with sk_test_ or sk_live_ (not pk_).");
else {
  const res = await request("https://api.paystack.co/transaction?perPage=1", { headers: { Authorization: `Bearer ${paystack}` } });
  if (res.status === 200) pass(`Key works (${paystack.startsWith("sk_live_") ? "LIVE: real money" : "test mode"})`);
  else fail(`Paystack refused the key (error ${res.status}). Copy it again.`);
}

console.log("\nEmailJS");
if (emailConfigured()) pass("Keys are filled in. Use Send Test Email in the owner portal to test them");
else skip("Not filled in, so no booking emails will be sent");

console.log(problems ? `\n${problems} thing(s) to fix.\n` : "\nAll good. Add the same values in Vercel and deploy.\n");
process.exitCode = problems ? 1 : 0;
