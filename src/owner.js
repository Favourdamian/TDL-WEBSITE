// Owner portal data access. Every request is checked by the database rules in
// supabase/migrations, so nothing here can be bypassed by editing the page.
import { fromRow, toRow } from "../shared/rows.js";

const URL = import.meta.env.VITE_SUPABASE_URL;
const KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
const SESSION_KEY = "tdl_owner_auth";
const PAGE_SIZE = 1000;

let clientPromise;
// Loaded only when the portal is used, so normal visitors never download it
function getClient() {
  if (!URL || !KEY) throw new Error("The owner portal is not connected to the database yet.");
  clientPromise ||= import("@supabase/supabase-js").then(({ createClient }) =>
    createClient(URL, KEY, {
      // sessionStorage: the login ends when the tab is closed
      auth: { storage: window.sessionStorage, storageKey: SESSION_KEY, detectSessionInUrl: false }
    })
  );
  return clientPromise;
}

const check = ({ data, error }) => {
  if (error) throw new Error(error.message);
  return data;
};

export async function hasOwnerSession() {
  if (!sessionStorage.getItem(SESSION_KEY)) return false;
  const db = await getClient();
  const { data } = await db.auth.getSession();
  return Boolean(data.session) && check(await db.rpc("is_admin")) === true;
}

// Downloads the portal code and connects while the owner is still typing, so logging in is quicker
export async function prepareSignIn() {
  await getClient();
  await fetch(`${URL}/auth/v1/settings`, { headers: { apikey: KEY } });
}

export async function signIn(email, password) {
  const db = await getClient();
  const { error } = await db.auth.signInWithPassword({ email, password });
  if (error) throw new Error(error.code === "invalid_credentials" ? "Incorrect email or password." : error.message);
  if (check(await db.rpc("is_admin")) !== true) {
    await db.auth.signOut({ scope: "local" });
    throw new Error("This account does not have owner access.");
  }
}

export async function signOut() {
  const db = await getClient();
  await db.auth.signOut({ scope: "local" });
}

// Confirms the current password first, so an unattended portal cannot be taken over.
// Also signs out every other device.
export async function changePassword(currentPassword, newPassword) {
  const db = await getClient();
  const { user } = check(await db.auth.getUser());
  const { error } = await db.auth.signInWithPassword({ email: user.email, password: currentPassword });
  if (error) throw new Error(error.code === "invalid_credentials" ? "Your current password is incorrect." : error.message);
  check(await db.auth.updateUser({ password: newPassword }));
  await db.auth.signOut({ scope: "others" });
}

export async function getAccessToken() {
  const db = await getClient();
  const { data } = await db.auth.getSession();
  if (!data.session) throw new Error("Please log in again.");
  return data.session.access_token;
}

export async function fetchBookings() {
  const db = await getClient();
  const rows = [];
  for (let from = 0; ; from += PAGE_SIZE) {
    const page = check(
      await db.from("bookings").select("*")
        .neq("status", "Awaiting Payment") // started on Paystack but not paid
        .order("created_at", { ascending: false }).order("id")
        .range(from, from + PAGE_SIZE - 1)
    );
    rows.push(...page);
    if (page.length < PAGE_SIZE) return rows.map(fromRow);
  }
}

export async function fetchVisitorChart(days) {
  const db = await getClient();
  return check(await db.rpc("owner_visitor_chart", { p_days: days }));
}

export async function fetchVisitorHabits(days) {
  const db = await getClient();
  return check(await db.rpc("owner_visitor_habits", { p_days: days }));
}

export async function updateBooking(id, changes) {
  const db = await getClient();
  const rows = check(await db.from("bookings").update(toRow(changes)).eq("id", id).select());
  if (!rows.length) throw new Error("That order could not be updated. Please log in again.");
  return fromRow(rows[0]);
}

export async function deleteBookings(ids) {
  const db = await getClient();
  for (let i = 0; i < ids.length; i += 100) {
    check(await db.from("bookings").delete().in("id", ids.slice(i, i + 100)));
  }
}

const BOOKING_FIELDS = [
  "id", "createdAt", "clientName", "clientEmail", "clientPhone", "clientInstagram", "deliveryMode",
  "serviceName", "servicePrice", "addons", "addonsTotal", "discountTotal", "finalTotal", "depositPaid",
  "dueAtSalon", "amountPaidOnline", "paymentOption", "paymentMethod", "paymentStatus", "paymentReference",
  "stylistName", "date", "time", "notes", "status", "verifiedAt", "declinedAt", "balancePaid",
  "balancePaidAmount", "balanceMethod", "balancePaidAt", "serviceCompleted", "completedAt"
];

// Moves orders saved in this browser by the old version of the site into the database
export async function importBookings(oldBookings) {
  const db = await getClient();
  for (const old of oldBookings) {
    const known = Object.fromEntries(BOOKING_FIELDS.filter((k) => old[k] != null).map((k) => [k, old[k]]));
    for (const [k, v] of Object.entries(known)) if (typeof v === "number") known[k] = Math.round(v);
    check(await db.from("bookings").upsert(toRow(known), { onConflict: "id", ignoreDuplicates: true }));
  }
}

export async function fetchSettings() {
  const db = await getClient();
  return fromRow(check(await db.from("studio_settings").select("*").eq("id", 1).single()));
}

export async function saveSettings(changes) {
  const db = await getClient();
  const rows = check(await db.from("studio_settings").update(toRow(changes)).eq("id", 1).select("id"));
  if (!rows.length) throw new Error("Settings could not be saved. Please log in again.");
}

// Calls onChange when any order changes, and onSignedOut when the login ends
export async function watchPortal({ onChange, onSignedOut }) {
  const db = await getClient();
  const channel = db.channel(`owner-bookings-${Date.now()}-${Math.random()}`)
    .on("postgres_changes", { event: "*", schema: "public", table: "bookings" }, onChange)
    .subscribe();
  const { data } = db.auth.onAuthStateChange((event) => {
    if (event === "SIGNED_OUT") onSignedOut();
  });
  return () => {
    data.subscription.unsubscribe();
    db.removeChannel(channel);
  };
}
