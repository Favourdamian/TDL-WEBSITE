import { isOwnerRequest, rpc } from "../server/db.js";
import { emailConfigured, sendOwnerEmail } from "../server/email.js";
import { PublicError, handle, json } from "../server/http.js";

export const POST = handle(async (request) => {
  if (!(await isOwnerRequest(request))) throw new PublicError(401, "Please log in again.");
  if (!emailConfigured()) throw new PublicError(503, "Email is not set up on the server yet. Add the EMAILJS_ settings in Vercel.");

  const { owner_email: ownerEmail } = await rpc("api_get_settings");
  if (!ownerEmail) throw new PublicError(400, "Save your owner email first.");
  try {
    await sendOwnerEmail(ownerEmail, {
      id: "TDL-TEST",
      clientName: "Test Client",
      clientEmail: ownerEmail,
      clientPhone: "+234 810 002 4096",
      clientInstagram: "@the_damian_label",
      serviceName: "Test Booking Notification",
      addons: [],
      date: new Date().toISOString().slice(0, 10),
      time: "12:00 PM",
      deliveryMode: "In-Studio Session",
      finalTotal: 15000,
      amountPaidOnline: 5000,
      dueAtSalon: 10000,
      paymentReference: "TEST-REF",
      notes: "This is a test booking notification from your Owner Portal.",
      status: "Test Alert"
    });
  } catch (err) {
    console.error(err);
    throw new PublicError(502, "EmailJS rejected the test email. Check the keys, the template, and that API access is allowed in EmailJS security settings.");
  }
  return json({ sentTo: ownerEmail });
});
