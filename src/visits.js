// Counts visitors for the owner portal. Only runs on the real website, and skips the
// owner's own devices (marked at portal login) and portal links.
import { callApi } from "./api.js";

const OWNER_KEY = "tdl_owner_device";
const VISITOR_KEY = "tdl_visitor";

const newId = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join("");
const storage = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch {} } // storage can be blocked
};

const SOURCES = ["tiktok", "instagram", "whatsapp", "facebook", "google"];

// The app or website that brought this visitor. Links with ?from=whatsapp always count correctly;
// otherwise it goes by the page they came from, or the app whose built-in browser they are using.
export function visitSource({ search, referrer, userAgent, host }) {
  const params = new URLSearchParams(search);
  const tag = (params.get("from") || params.get("utm_source") || "").toLowerCase();
  const named = { ig: "instagram", fb: "facebook", wa: "whatsapp" }[tag] || tag;
  if (SOURCES.includes(named)) return named;

  let site = "";
  try { site = new URL(referrer).hostname; } catch {} // empty when typed in or hidden by the app
  const clues = [
    ["tiktok", /(^|\.)tiktok\.com$|musically|trill/, /musical_ly|bytedance|tiktok|trill/i],
    ["instagram", /(^|\.)instagram\.com$|instagram\.android/, /instagram/i],
    ["whatsapp", /(^|\.)(whatsapp\.com|wa\.me|wl\.co)$|com\.whatsapp/, /whatsapp/i],
    ["facebook", /(^|\.)facebook\.com$|facebook\./, /FBAN|FBAV/],
    ["google", /(^|\.)google\.[a-z.]+$|googlequicksearchbox/, null]
  ];
  const found = clues.find(([, from]) => from.test(site)) || clues.find(([, , app]) => app?.test(userAgent));
  if (found) return found[0];
  // Moving between our own pages, or back from paying, is not a new source
  const ours = !site || site.replace(/^www\./, "") === host.replace(/^www\./, "") || /(^|\.)paystack\.(com|co)$/.test(site);
  return ours ? "direct" : "other";
}

export const markOwnerDevice = () => storage.set(OWNER_KEY, "1");

export function countVisits() {
  if (!/(^|\.)thedamianlabel\.com$/.test(location.hostname)) return;
  if (/owner|admin/i.test(location.search + location.hash)) return;
  const visitor = storage.get(VISITOR_KEY) || newId();
  storage.set(VISITOR_KEY, visitor);
  const source = visitSource({ search: location.search, referrer: document.referrer, userAgent: navigator.userAgent, host: location.hostname });

  const send = (open) => {
    if (storage.get(OWNER_KEY)) return;
    callApi("visit", { body: { visitor, open, source } }).catch(() => {}); // never bother the visitor
  };
  send(true);
  // Keeps "On the site now" correct
  setInterval(() => { if (document.visibilityState === "visible") send(false); }, 60_000);
}
