import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export const catalog = [
  {
    id: "womens-cut",
    title: { de: "Damenschnitt", en: "Women's haircut" },
    durationMin: 60,
    priceMin: 45,
    priceMax: 75,
    requiresPatchTest: false,
  },
  {
    id: "hair-color",
    title: { de: "Haarfarbe", en: "Hair color" },
    durationMin: 120,
    priceMin: 70,
    priceMax: 120,
    requiresPatchTest: true,
  },
  {
    id: "highlights",
    title: { de: "Highlights", en: "Highlights" },
    durationMin: 150,
    priceMin: 90,
    priceMax: 160,
    requiresPatchTest: true,
  },
  {
    id: "bleach",
    title: { de: "Blondierung", en: "Bleaching" },
    durationMin: 180,
    priceMin: 110,
    priceMax: 190,
    requiresPatchTest: true,
  },
  {
    id: "keratin",
    title: { de: "Keratin-Behandlung", en: "Keratin treatment" },
    durationMin: 150,
    priceMin: 180,
    priceMax: 280,
    requiresPatchTest: true,
  },
  {
    id: "blowout",
    title: { de: "Styling & Föhnen", en: "Blowout & styling" },
    durationMin: 45,
    priceMin: 35,
    priceMax: 55,
    requiresPatchTest: false,
  },
];

export const openSlots = [
  "2027-01-15T17:00:00+01:00",
  "2027-01-15T18:30:00+01:00",
  "2027-01-16T10:00:00+01:00",
  "2027-01-16T13:30:00+01:00",
];

const dataFile = path.join(process.cwd(), ".data", "monnemtermin.json");
const bookings = new Map();
const slotLocks = new Map();
let initialized = false;

async function ensureDataLoaded() {
  if (initialized) return;
  initialized = true;
  try {
    const raw = await readFile(dataFile, "utf8");
    const saved = JSON.parse(raw);
    for (const booking of saved.bookings ?? []) {
      bookings.set(booking.trackingCode, booking);
      if (booking.status !== "cancelled") slotLocks.set(booking.slotKey, booking.trackingCode);
    }
  } catch (error) {
    if (error?.code !== "ENOENT") throw error;
  }
}

async function persist() {
  await mkdir(path.dirname(dataFile), { recursive: true });
  await writeFile(
    dataFile,
    JSON.stringify({ catalog, bookings: [...bookings.values()] }, null, 2),
    "utf8"
  );
}

export async function getCatalog() {
  await ensureDataLoaded();
  return catalog;
}

export async function getOpenSlots() {
  await ensureDataLoaded();
  return openSlots.filter((slot) => !slotLocks.has(slot));
}

export async function createBooking(booking) {
  await ensureDataLoaded();
  if (slotLocks.has(booking.slotKey)) {
    return { ok: false, reason: "slot_locked" };
  }

  bookings.set(booking.trackingCode, booking);
  slotLocks.set(booking.slotKey, booking.trackingCode);
  await persist();
  return { ok: true, booking };
}

export async function getBookingByTrackingCode(trackingCode) {
  await ensureDataLoaded();
  return bookings.get(trackingCode) ?? null;
}

export async function updateBookingStatus(trackingCode, status) {
  await ensureDataLoaded();
  const booking = bookings.get(trackingCode);
  if (!booking) return null;
  const updated = { ...booking, status };
  bookings.set(trackingCode, updated);
  if (status === "cancelled") slotLocks.delete(updated.slotKey);
  await persist();
  return updated;
}

export async function listBookings() {
  await ensureDataLoaded();
  return [...bookings.values()];
}
