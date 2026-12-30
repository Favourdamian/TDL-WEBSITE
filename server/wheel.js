import { randomInt } from "node:crypto";

export const WHEEL_CODE_DAYS = 14;

// Chance of each slice, out of the total (182,851): about 1.5% of spins win a discount.
// The ids match WHEEL_PRIZES in src/App.jsx, which only holds the colours and wording.
const SLICES = [
  { id: "close1", weight: 50000 },
  { id: "tryagain", weight: 45000 },
  { id: "almost", weight: 45050 },
  { id: "tip", weight: 25000 },
  { id: "perk", weight: 15000 },
  { id: "slay1k", weight: 2000, promo: { type: "fixed", value: 1000, name: "₦1,000 Lucky Spin Prize" } },
  { id: "slay2k", weight: 800, promo: { type: "fixed", value: 2000, name: "₦2,000 Rare Wheel Prize" } },
  { id: "jackpot15", weight: 1, promo: { type: "percent", value: 15, name: "15% Jackpot Winner" } }
];

const TOTAL = SLICES.reduce((sum, s) => sum + s.weight, 0);

export const LOSING_SLICE = SLICES[0];

export function drawSlice(roll = randomInt(TOTAL)) {
  for (const slice of SLICES) {
    if (roll < slice.weight) return slice;
    roll -= slice.weight;
  }
  return LOSING_SLICE;
}

// No 0/O or 1/I/L, so codes are easy to retype
const LETTERS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
export const newPromoCode = () => "SPIN-" + Array.from({ length: 10 }, () => LETTERS[randomInt(LETTERS.length)]).join("");
