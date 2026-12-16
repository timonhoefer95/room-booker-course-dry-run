// Browser persistence for room bookings.

const STORAGE_KEY = "room-booker-bookings";

export function loadBookings(storage = globalThis.localStorage) {
  if (!storage) {
    throw new Error("Browser storage is not available.");
  }
  const savedBookings = storage.getItem(STORAGE_KEY);
  return savedBookings === null ? [] : JSON.parse(savedBookings);
}

export function saveBookings(bookings, storage = globalThis.localStorage) {
  if (!storage) {
    throw new Error("Browser storage is not available.");
  }
  storage.setItem(STORAGE_KEY, JSON.stringify(bookings));
}
