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

export const markOwnerDevice = () => storage.set(OWNER_KEY, "1");

export function countVisits() {
  if (!/(^|\.)thedamianlabel\.com$/.test(location.hostname)) return;
  if (/owner|admin/i.test(location.search + location.hash)) return;
  const visitor = storage.get(VISITOR_KEY) || newId();
  storage.set(VISITOR_KEY, visitor);

  const send = (open) => {
    if (storage.get(OWNER_KEY)) return;
    callApi("visit", { body: { visitor, open } }).catch(() => {}); // never bother the visitor
  };
  send(true);
  // Keeps "On the site now" correct
  setInterval(() => { if (document.visibilityState === "visible") send(false); }, 60_000);
}
