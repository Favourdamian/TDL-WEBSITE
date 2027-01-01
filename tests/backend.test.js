import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { after, before, beforeEach, test } from "node:test";
import { drawSlice, newPromoCode } from "../server/wheel.js";
import { amountReceived, balanceLeft, paystackFee, toCalendarRange, toWhatsAppNumber } from "../shared/catalog.js";
import { visitSource } from "../src/visits.js";
import { OWNER, PUBLISHABLE, SECRET, STRANGER, startFakeSupabase, tokenFor } from "./fake-supabase.js";

const realFetch = globalThis.fetch;
let supabase, emails, paystack, api, emailGate;
const background = [];
// Stands in for Vercel, which finishes background work after replying
globalThis[Symbol.for("@vercel/request-context")] = { get: () => ({ waitUntil: (p) => background.push(p) }) };

before(async () => {
  supabase = await startFakeSupabase();
  Object.assign(process.env, {
    VITE_SUPABASE_URL: supabase.url,
    VITE_SUPABASE_PUBLISHABLE_KEY: PUBLISHABLE,
    SUPABASE_SECRET_KEY: SECRET,
    EMAILJS_SERVICE_ID: "s", EMAILJS_TEMPLATE_ID: "t", EMAILJS_PUBLIC_KEY: "p", EMAILJS_PRIVATE_KEY: "private"
  });
  // Paystack and EmailJS are simulated; nothing leaves this computer
  globalThis.fetch = async (url, init) => {
    const target = String(url);
    if (target.startsWith("https://api.emailjs.com")) {
      await emailGate;
      emails.push(JSON.parse(init.body));
      return new Response("OK");
    }
    if (target.endsWith("/transaction/initialize")) {
      const body = JSON.parse(init.body);
      paystack[body.reference] = { status: "abandoned", currency: "NGN", reference: body.reference, amount: body.amount, metadata: body.metadata, callback: body.callback_url };
      return Response.json({ status: true, data: { authorization_url: `https://checkout.paystack.com/${body.reference}` } });
    }
    if (target.includes("/transaction/verify/")) return Response.json({ status: true, data: paystack[target.split("/").pop()] });
    assert.ok(target.startsWith(supabase.url), `unexpected request to ${target}`);
    return realFetch(url, init);
  };
  api = {
    bookings: (await import("../api/bookings.js")).POST,
    settings: (await import("../api/settings.js")).GET,
    verify: (await import("../api/verify-payment.js")).POST,
    webhook: (await import("../api/paystack-webhook.js")).POST,
    spin: (await import("../api/spin.js")).POST,
    promo: (await import("../api/promo.js")).POST,
    visit: (await import("../api/visit.js")).POST,
    sheet: (await import("../api/sheet-export.js")).GET,
    testEmail: (await import("../api/test-email.js")).POST,
    thankClient: (await import("../api/thank-client.js")).POST
  };
});
after(async () => {
  globalThis.fetch = realFetch;
  await supabase.close();
});
beforeEach(async () => {
  emails = [];
  paystack = {};
  process.env.PAYSTACK_SECRET_KEY = "sk_test_x";
  await supabase.db.exec("delete from public.bookings; delete from public.promo_codes; insert into public.promo_codes (code, type, value, name, single_use) values ('TDL10', 'percent', 10, 'Ten', false); delete from public.rate_limits; update public.studio_settings set owner_email = ''");
});

const post = async (handler, body, headers = {}) => {
  const res = await handler(new Request("https://tdl.test/api/x", {
    method: "POST", headers, body: typeof body === "string" ? body : JSON.stringify(body)
  }));
  if (!emailGate) await Promise.all(background.splice(0));
  return { status: res.status, body: await res.json() };
};

const openDay = (() => {
  const d = new Date(Date.now() + 3 * 86400_000);
  if (d.getUTCDay() === 0) d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
})();

const order = (changes = {}) => ({
  name: "Amaka", email: "amaka@test.dev", phone: "08030000000", deliveryMode: "Drop-off",
  serviceId: "nail-acrylic-short", addons: [{ id: "design-chrome", qty: 10 }], promoCode: "TDL10",
  paymentOption: "deposit", paymentMethod: "bank_transfer", date: openDay, time: "11:00 AM", ...changes
});

const startPaystackOrder = async (changes) => {
  const { body } = await post(api.bookings, order({ paymentMethod: "paystack", ...changes }));
  return body.paymentUrl.split("/").pop();
};
const rows = async () => (await supabase.db.query("select * from public.bookings")).rows;
const denied = (promise) => assert.rejects(promise, { code: "42501" });

test("bank transfer order is saved with prices worked out by the server", async () => {
  const { status, body } = await post(api.bookings, order({ finalTotal: 1, price: 1, depositPaid: 1, status: "Confirmed", id: "HACK" }));
  assert.equal(status, 201);
  // 8,000 + 10 x 250 = 10,500, less 10% = 9,450
  assert.equal(body.booking.finalTotal, 9450);
  assert.equal(body.booking.depositPaid, 5000);
  assert.equal(body.booking.dueAtSalon, 4450);
  assert.equal(body.booking.status, "Pending Verification");
  assert.match(body.booking.id, /^TDL-\d{6}$/);
  assert.equal((await rows()).length, 1);
});

test("the customer does not wait for emails", async () => {
  let release;
  emailGate = new Promise((r) => { release = r; });
  const { status } = await post(api.bookings, order());
  assert.equal(status, 201);
  assert.equal(emails.length, 0);
  release();
  await Promise.all(background.splice(0));
  emailGate = undefined;
  assert.equal(emails.length, 1);
});

test("bad orders are rejected and never saved", async () => {
  const bad = [
    { serviceId: "free" }, { addons: [{ id: "design-chrome", qty: -10 }] }, { addons: [{ id: "design-chrome", qty: 1.5 }] },
    { promoCode: "FAKE" }, { promoCode: "constructor" }, { paymentOption: "none" }, { paymentMethod: "cash" },
    { name: "" }, { name: { a: 1 } }, { email: "nope" }, { phone: "1" }, { notes: "x".repeat(1001) },
    { date: "2020-01-01" }, { date: "2999-01-01" }, { date: "2027-02-31" }, { date: "junk" }, { time: "03:00 AM" }
  ];
  for (const changes of bad) assert.equal((await post(api.bookings, order(changes))).status, 400, JSON.stringify(changes));
  assert.equal((await post(api.bookings, "not json")).status, 400);
  assert.equal((await rows()).length, 0);
});

test("closed days, blocked dates and paused bookings are enforced", async () => {
  const set = (changes) => supabase.db.query("update public.studio_settings set availability = availability || $1::jsonb", [JSON.stringify(changes)]);
  for (const changes of [{ blockedDates: [openDay] }, { workingDays: [] }, { acceptingOrders: false }]) {
    await set(changes);
    assert.equal((await post(api.bookings, order())).status, 409);
    await set({ blockedDates: [], workingDays: [1, 2, 3, 4, 5, 6], acceptingOrders: true });
  }
  assert.equal((await post(api.bookings, order())).status, 201);
});

test("Paystack order counts only after Paystack confirms it, and only once", async () => {
  const reference = await startPaystackOrder();
  assert.equal(paystack[reference].amount, 517800); // the ₦5,000 deposit plus Paystack's charge
  assert.equal(paystack[reference].callback, "https://tdl.test/");
  assert.deepEqual((await post(api.verify, { reference })).body, { paid: false, paymentState: "abandoned" });
  assert.equal((await rows())[0].status, "Awaiting Payment");
  assert.equal((await rows())[0].amount_paid_online, 0);

  paystack[reference].status = "success";
  const [a, b] = await Promise.all([post(api.verify, { reference }), post(api.verify, { reference })]);
  assert.equal(a.body.paid && b.body.paid, true);
  assert.equal(a.body.booking.amountPaidOnline, 5000);
  assert.equal(emails.length, 1);
});

test("the Paystack charge leaves the studio with the full amount", () => {
  const kept = (paid) => Math.min(2000, paid * 0.015 + (paid >= 2500 ? 100 : 0));
  for (let amount = 100; amount <= 300000; amount += 50) {
    const paid = amount + paystackFee(amount);
    assert.ok(paid - kept(paid) >= amount, `short at ${amount}`);
    assert.ok(paid - kept(paid) < amount + 2, `too much at ${amount}`);
  }
  assert.equal(paystackFee(0), 0);
});

test("a Paystack payment started before the charge was added still counts", async () => {
  const reference = await startPaystackOrder();
  Object.assign(paystack[reference], { status: "success", amount: 500000, metadata: "" });
  assert.equal((await post(api.verify, { reference })).body.booking.amountPaidOnline, 5000);
});

test("an underpaid or wrong-currency payment is not accepted", async () => {
  for (const change of [{ amount: 100 }, { currency: "USD" }]) {
    const reference = await startPaystackOrder();
    Object.assign(paystack[reference], { status: "success" }, change);
    assert.equal((await post(api.verify, { reference })).body.paid, false);
  }
  assert.ok((await rows()).every((r) => r.status === "Awaiting Payment"));
});

test("webhook needs a genuine Paystack signature", async () => {
  const reference = await startPaystackOrder();
  paystack[reference].status = "success";
  const raw = JSON.stringify({ event: "charge.success", data: { reference } });
  const sign = (key) => createHmac("sha512", key).update(raw).digest("hex");
  assert.equal((await post(api.webhook, raw)).status, 401);
  assert.equal((await post(api.webhook, raw, { "x-paystack-signature": sign("wrong") })).status, 401);
  assert.equal((await rows())[0].status, "Awaiting Payment");
  assert.equal((await post(api.webhook, raw, { "x-paystack-signature": sign("sk_test_x") })).status, 200);
  assert.equal((await rows())[0].status, "Pending Verification");
});

test("without a Paystack key, online payment is refused instead of faked", async () => {
  delete process.env.PAYSTACK_SECRET_KEY;
  assert.equal((await post(api.bookings, order({ paymentMethod: "paystack" }))).status, 503);
  assert.equal((await rows()).length, 0);
});

test("too many orders from one address are blocked", async () => {
  const headers = { "x-real-ip": "1.2.3.4" };
  for (let i = 0; i < 20; i++) assert.equal((await post(api.bookings, order(), headers)).status, 201);
  assert.equal((await post(api.bookings, order(), headers)).status, 429);
  assert.equal((await post(api.bookings, order(), { "x-real-ip": "5.6.7.8" })).status, 201);
});

test("public settings do not reveal the owner's email or any key", async () => {
  await supabase.db.exec("update public.studio_settings set owner_email = 'private@test.dev'");
  const res = await api.settings(new Request("https://tdl.test/api/settings"));
  assert.deepEqual(Object.keys(await res.json()).sort(), ["availability", "bankDetails", "paystackEnabled"]);
});

test("only the owner can send a test email", async () => {
  await supabase.db.exec("update public.studio_settings set owner_email = 'private@test.dev'");
  for (const authorization of [undefined, "Bearer junk", `Bearer ${tokenFor(STRANGER)}`]) {
    assert.equal((await post(api.testEmail, {}, authorization ? { authorization } : {})).status, 401);
  }
  assert.equal(emails.length, 0);
  assert.equal((await post(api.testEmail, {}, { authorization: `Bearer ${tokenFor(OWNER)}` })).status, 200);
  assert.equal(emails[0].template_params.to_email, "private@test.dev");
});

test("the customer is thanked by email only after the owner confirms", async () => {
  const { body } = await post(api.bookings, order());
  const { id, paymentReference: reference } = body.booking;
  emails = [];
  const asOwner = { authorization: `Bearer ${tokenFor(OWNER)}` };
  for (const headers of [{}, { authorization: `Bearer ${tokenFor(STRANGER)}` }]) {
    assert.equal((await post(api.thankClient, { reference }, headers)).status, 401);
  }
  assert.equal((await post(api.thankClient, { reference }, asOwner)).status, 409); // not confirmed yet
  assert.equal((await post(api.thankClient, { reference: "nope" }, asOwner)).status, 404);
  assert.equal((await post(api.thankClient, {}, asOwner)).status, 400);
  assert.equal(emails.length, 0);

  await supabase.db.query("update public.bookings set status = 'Confirmed' where id = $1", [id]);
  assert.deepEqual((await post(api.thankClient, { reference }, asOwner)).body, { sent: true });
  assert.equal(emails.length, 1);
  assert.equal(emails[0].template_params.to_email, "amaka@test.dev");
  assert.match(emails[0].template_params.subject, /^Thank you, Amaka!/);
  assert.equal(emails[0].template_params.amount_paid, "₦5,000");

  await supabase.db.exec("update public.studio_settings set email_enabled = false");
  assert.deepEqual((await post(api.thankClient, { reference }, asOwner)).body, { sent: false });
  await supabase.db.exec("update public.studio_settings set email_enabled = true");
  assert.equal(emails.length, 1);
});

test("the Google Sheet export needs its own key and leaves out unpaid Paystack orders", async () => {
  const get = (key) => api.sheet(new Request("https://tdl.test/api/sheet-export", { headers: key ? { authorization: `Bearer ${key}` } : {} }));
  const { body } = await post(api.bookings, order({ phone: "08030000000" }));
  await startPaystackOrder();

  delete process.env.GOOGLE_SHEET_KEY;
  assert.equal((await get()).status, 401);
  assert.equal((await get("undefined")).status, 401);
  process.env.GOOGLE_SHEET_KEY = "k".repeat(40);
  assert.equal((await get()).status, 401);
  assert.equal((await get("wrong")).status, 401);

  const res = await get("k".repeat(40));
  assert.equal(res.status, 200);
  const { headers, rows: exported } = await res.json();
  assert.equal(exported.length, 1);
  assert.equal(exported[0].length, headers.length);
  assert.equal(exported[0][0], body.booking.id);
  assert.equal(exported[0][headers.indexOf("Phone")], "08030000000");
  assert.equal(exported[0][headers.indexOf("Total (NGN)")], 9450);
  assert.equal(exported[0][headers.indexOf("Extra Paid (NGN)")], 0);
  assert.equal(exported[0][headers.indexOf("Total Received (NGN)")], 5000);
  await denied(supabase.run("authenticated", STRANGER.id, "select public.api_export_bookings()"));
  await denied(supabase.run("anon", null, "select public.api_export_bookings()"));
});

test("visitors cannot touch the database directly", async () => {
  await post(api.bookings, order());
  for (const table of ["promo_codes", "bookings", "studio_settings", "admins", "rate_limits"]) {
    await denied(supabase.run("anon", null, `select * from public.${table}`));
    await denied(supabase.run("anon", null, `delete from public.${table}`));
  }
  await denied(supabase.run("anon", null, "select public.api_get_settings()"));
  await denied(supabase.run("anon", null, "select public.api_mark_paid('x', 1)"));
});

test("a logged-in non-owner sees nothing and cannot promote themselves", async () => {
  await post(api.bookings, order());
  const as = (sql) => supabase.run("authenticated", STRANGER.id, sql);
  assert.equal((await as("select * from public.bookings")).length, 0);
  assert.equal((await as("select * from public.studio_settings")).length, 0);
  assert.equal((await as("update public.bookings set status = 'Confirmed' returning id")).length, 0);
  await as("delete from public.bookings");
  assert.equal((await rows()).length, 1);
  await denied(as("insert into public.bookings (id, client_name, service_name, date, time) values ('x', 'x', 'x', now(), 'x')"));
  await denied(as(`insert into public.admins (user_id) values ('${STRANGER.id}')`));
  await denied(as("select public.api_get_booking('x')"));
});

test("the owner can manage orders but not rewrite prices", async () => {
  await post(api.bookings, order());
  const as = (sql) => supabase.run("authenticated", OWNER.id, sql);
  assert.equal((await as("select * from public.bookings")).length, 1);
  assert.equal((await as("update public.bookings set status = 'Confirmed' returning id")).length, 1);
  await denied(as("update public.bookings set final_total = 1"));
  await denied(as("select * from public.admins"));
});

test("extra money from a client is added to the total and reduces the balance", async () => {
  const { body } = await post(api.bookings, order());
  const { id, paymentReference: reference } = body.booking; // 9,450 in all, 5,000 paid
  const as = (sql) => supabase.run("authenticated", OWNER.id, sql);
  await as("update public.bookings set status = 'Confirmed', extra_paid = 2000, extra_method = 'Transfer'");
  await denied(supabase.run("anon", null, "update public.bookings set extra_paid = 1"));
  await assert.rejects(as("update public.bookings set extra_paid = -1"), /check constraint/);

  emails = [];
  await post(api.thankClient, { reference }, { authorization: `Bearer ${tokenFor(OWNER)}` });
  assert.equal(emails[0].template_params.amount_paid, "₦7,000");
  assert.equal(emails[0].template_params.balance_due, "₦2,450");

  const b = { id, status: "Confirmed", finalTotal: 9450, amountPaidOnline: 5000, dueAtSalon: 4450 };
  const check = (extra, received, left) => assert.deepEqual([amountReceived({ ...b, ...extra }), balanceLeft({ ...b, ...extra })], [received, left]);
  check({}, 5000, 4450); // also how it reads before the new columns exist
  check({ extraPaid: 2000 }, 7000, 2450);
  check({ extraPaid: 2000, balancePaid: true, balancePaidAmount: 2450 }, 9450, 0);
  check({ extraPaid: 1000, balancePaid: true, balancePaidAmount: 4450 }, 10450, 0);
  check({ extraPaid: 6000 }, 11000, 0);
  check({ extraPaid: 0, balancePaid: true, balancePaidAmount: 2450 }, 7450, 2000); // extra removed afterwards
  check({ extraPaid: 2000, status: "Declined" }, 0, 2450);
});

test("phone numbers and appointment times are converted correctly", () => {
  for (const phone of ["+234 810 002 4096", "2348100024096", "0810 002 4096", "8100024096", "+234 0810 002 4096", "002348100024096"]) {
    assert.equal(toWhatsAppNumber(phone), "2348100024096", phone);
  }
  assert.equal(toCalendarRange("2027-01-05", "09:30 AM"), "20270105T083000Z/20270105T103000Z");
  assert.equal(toCalendarRange("2027-01-05", "12:30 PM"), "20270105T113000Z/20270105T133000Z");
  assert.equal(toCalendarRange("2027-01-05", "05:00 PM"), "20270105T160000Z/20270105T180000Z");
});

const addCode = (code, extra = "") =>
  supabase.db.exec(`insert into public.promo_codes (code, type, value, name) values ('${code}', 'fixed', 1000, 'Prize'); ${extra}`);

test("wheel odds: about 0.3% of spins win a discount", () => {
  const total = 200000;
  const counts = {};
  for (let roll = 0; roll < total; roll++) {
    const { id } = drawSlice(roll);
    counts[id] = (counts[id] || 0) + 1;
  }
  assert.deepEqual(counts, { close1: 66000, tryagain: 66000, almost: 40000, tip: 25400, perk: 2000, slay1k: 500, slay2k: 99, jackpot15: 1 });
  assert.match(newPromoCode(), /^SPIN-[A-HJKMNP-Z2-9]{10}$/);
});

test("spins are chosen by the server and limited per address", async () => {
  const headers = { "x-real-ip": "9.9.9.9" };
  for (let i = 0; i < 30; i++) {
    const { status, body } = await post(api.spin, { prizeId: "jackpot15" }, headers);
    assert.equal(status, 200);
    assert.equal(Boolean(body.promo), ["slay1k", "slay2k", "jackpot15"].includes(body.prizeId));
  }
  assert.equal((await post(api.spin, {}, headers)).status, 429);
});

test("a wheel code works for exactly one booking, even with simultaneous attempts", async () => {
  await addCode("SPIN-A");
  assert.equal((await post(api.promo, { code: " spin-a " })).body.promo.value, 1000);
  const results = await Promise.all([1, 2, 3].map(() => post(api.bookings, order({ promoCode: "SPIN-A" }))));
  assert.equal(results.filter((r) => r.status === 201).length, 1);
  assert.equal(results.find((r) => r.status === 201).body.booking.discountTotal, 1000);
  assert.equal((await post(api.promo, { code: "SPIN-A" })).status, 400);
});

test("the database itself refuses a code that is already used", async () => {
  await addCode("SPIN-B");
  await post(api.bookings, order({ promoCode: "SPIN-B" }));
  const copy = { ...(await rows())[0], id: "TDL-COPY", payment_reference: "other", date: openDay };
  await assert.rejects(supabase.run("service_role", null, "select public.api_create_booking($1)", [JSON.stringify(copy)]), { code: "TDL01" });
});

test("a declined or abandoned booking gives the code back, an expired code does not work", async () => {
  await addCode("SPIN-C");
  await startPaystackOrder({ promoCode: "SPIN-C" });
  assert.equal((await post(api.promo, { code: "SPIN-C" })).status, 400);
  await supabase.db.exec("update public.bookings set created_at = now() - interval '31 minutes'");
  assert.equal((await post(api.promo, { code: "SPIN-C" })).status, 200);
  await post(api.bookings, order({ promoCode: "SPIN-C" }));
  assert.equal((await post(api.promo, { code: "SPIN-C" })).status, 400);
  await supabase.db.exec("update public.bookings set status = 'Declined'");
  assert.equal((await post(api.promo, { code: "SPIN-C" })).status, 200);
  await addCode("SPIN-D", "update public.promo_codes set expires_at = now() - interval '1 minute' where code = 'SPIN-D'");
  assert.equal((await post(api.promo, { code: "SPIN-D" })).status, 400);
});

test("before the database is connected, visitors get a clear message", async () => {
  const key = process.env.SUPABASE_SECRET_KEY;
  delete process.env.SUPABASE_SECRET_KEY;
  try {
    const { status, body } = await post(api.spin, {});
    assert.equal(status, 503);
    assert.match(body.error, /not connected yet/);
  } finally {
    process.env.SUPABASE_SECRET_KEY = key;
  }
});

test("visits remember the app they came from and the hours", async () => {
  const habits = (role = "authenticated", uid = OWNER.id) =>
    supabase.run(role, uid, "select public.owner_visitor_habits(7) as s").then((r) => r[0].s);
  const visit = (letter, source, open = true) => post(api.visit, { visitor: letter.repeat(32), open, source });
  assert.deepEqual((await habits()).sources, []);
  await visit("a", "direct");
  await visit("a", "tiktok"); // a real source replaces "direct"...
  await visit("a", "instagram"); // ...and the first one is kept
  await visit("b", "tiktok");
  await visit("c", "<script>");
  await visit("d"); // a page opened before the update
  // Visits from before this was counted are left out
  await supabase.db.exec("insert into public.visits (day, visitor, opens) values (current_date - 2, 'old', 1)");

  const { sources, hours, since } = await habits();
  assert.deepEqual(sources, [{ source: "direct", visitors: 2 }, { source: "tiktok", visitors: 2 }]);
  const hour = new Date(Date.now() + 3600_000).getUTCHours();
  assert.equal(hours.length, 24);
  assert.equal(hours[hour], 4);
  assert.ok(since);
  for (const [role, uid] of [["anon", null], ["authenticated", STRANGER.id]]) {
    await assert.rejects(habits(role, uid), { code: "42501" });
    await assert.rejects(supabase.run(role, uid, "select public.api_track_visit('x', true, 'tiktok')"), { code: "42501" });
  }
  await supabase.db.exec("delete from public.visits");
});

test("the app a visitor came from is recognised", () => {
  const from = (referrer, userAgent = "Chrome", search = "") => visitSource({ search, referrer, userAgent, host: "www.thedamianlabel.com" });
  assert.equal(from("https://www.tiktok.com/"), "tiktok");
  assert.equal(from("", "iPhone musical_ly_2023 BytedanceWebview"), "tiktok");
  assert.equal(from("https://l.instagram.com/?u=x"), "instagram");
  assert.equal(from("", "iPhone Instagram 300.0"), "instagram");
  assert.equal(from("android-app://com.whatsapp/"), "whatsapp");
  assert.equal(from("", "Chrome", "?from=whatsapp"), "whatsapp");
  assert.equal(from("", "Chrome", "?utm_source=ig&utm_medium=social"), "instagram");
  assert.equal(from("https://l.facebook.com/"), "facebook");
  assert.equal(from("https://www.google.com.ng/"), "google");
  assert.equal(from("https://blog.example.com/"), "other");
  for (const own of ["", "https://thedamianlabel.com/privacy.html", "https://checkout.paystack.com/abc"]) assert.equal(from(own), "direct");
});

test("the owner's music switch reaches every visitor", async () => {
  const off = async () => (await (await api.settings(new Request("https://tdl.test/api/settings"))).json()).availability.musicOff === true;
  const save = (sql) => supabase.run("authenticated", OWNER.id, sql);
  assert.equal(await off(), false);
  await save("update public.studio_settings set availability = availability || '{\"musicOff\":true}'");
  assert.equal(await off(), true);
  assert.equal((await post(api.bookings, order())).status, 201); // bookings still work
  await save("update public.studio_settings set availability = availability - 'musicOff'");
  assert.equal(await off(), false);
});

test("the visitor graph has every day, real totals and a fair comparison", async () => {
  const chart = (days, role = "authenticated", uid = OWNER.id) =>
    supabase.run(role, uid, `select public.owner_visitor_chart(${days}) as s`).then((r) => r[0].s);
  const visit = (ago, letter, opens) => supabase.db.exec(`insert into public.visits (day, visitor, opens, last_seen)
    values ((now() at time zone 'Africa/Lagos')::date - ${ago}, '${letter.repeat(32)}', ${opens}, now() - interval '${ago} days' - interval '1 hour')`);
  const pick = ({ visitors, fresh, opens, booked }) => [visitors, fresh, opens, booked];

  const empty = await chart(7);
  assert.deepEqual([empty.since, empty.days, empty.total], [null, [], null]);

  await visit(3, "a", 1);
  await visit(1, "a", 2);
  await visit(1, "b", 1);
  await visit(0, "b", 5);
  await post(api.bookings, order({ promoCode: "" }));

  // Counting began 3 days ago: earlier days are left out and there is nothing to compare with
  const week = await chart(7);
  assert.deepEqual(week.days.map(pick), [[1, 1, 1, 0], [0, 0, 0, 0], [2, 1, 3, 0], [1, 0, 5, 1]]);
  assert.deepEqual(pick(week.total), [2, 2, 9, 1]); // two people, though three were counted by day
  assert.equal(week.before, null);
  assert.equal(week.now, 0);
  assert.equal(week.since, week.days[0].day);

  const two = await chart(2);
  assert.deepEqual(pick(two.total), [2, 1, 8, 1]);
  assert.deepEqual(pick(two.before), [1, 1, 1, 0]);

  for (const [role, uid] of [["anon", null], ["authenticated", STRANGER.id]]) {
    await assert.rejects(chart(7, role, uid), { code: "42501" });
  }
  await supabase.db.exec("delete from public.visits");
});

test("visitors are counted once a day, and only the owner sees the numbers", async () => {
  const [a, b] = ["a".repeat(32), "b".repeat(32)];
  const stats = () => supabase.run("authenticated", OWNER.id, "select public.owner_visitor_stats() as s").then((r) => r[0].s);
  await post(api.visit, { visitor: a, open: true });
  await post(api.visit, { visitor: a, open: false }); // still on the page
  await post(api.visit, { visitor: a, open: true }); // came back
  await post(api.visit, { visitor: b, open: true });
  await post(api.visit, { visitor: "c".repeat(32), open: true }, { "user-agent": "Googlebot/2.1" });
  assert.equal((await post(api.visit, { visitor: "<script>", open: true })).status, 400);

  // Someone who came 10 days ago and again today is one person in the 30-day number
  await supabase.db.exec(`insert into public.visits (day, visitor, opens, last_seen) values ((now() at time zone 'Africa/Lagos')::date - 10, '${a}', 4, now() - interval '10 days')`);
  // The same phone written two ways is one person
  await post(api.bookings, order({ promoCode: "" }));
  await post(api.bookings, order({ promoCode: "", phone: "+2348030000000", time: "02:00 PM" }));

  const { now, periods } = await stats();
  assert.equal((await rows()).length, 2);
  assert.equal(now, 2);
  assert.deepEqual(periods, [
    { label: "Today", visitors: 2, opens: 3, booked: 1 },
    { label: "Last 7 days", visitors: 2, opens: 3, booked: 1 },
    { label: "Last 30 days", visitors: 2, opens: 7, booked: 1 },
    { label: "All time", visitors: 2, opens: 7, booked: 1 }
  ]);
  for (const [role, uid] of [["anon", null], ["authenticated", STRANGER.id]]) {
    await assert.rejects(supabase.run(role, uid, "select public.owner_visitor_stats()"), { code: "42501" });
    await assert.rejects(supabase.run(role, uid, "select public.api_track_visit('x', true)"), { code: "42501" });
    await assert.rejects(supabase.run(role, uid, "select * from public.visits"), { code: "42501" });
  }
});
