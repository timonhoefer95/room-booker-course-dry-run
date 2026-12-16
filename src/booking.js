// Business rules for Room Booker.
//
// Everything in this file is "pure": the functions only look at the values
// they are given and return a result. They never touch the page, the browser
// storage or the clock. That makes every rule easy to read and easy to test.
//
const TIME_PATTERN = /^([01]\d|2[0-3]):([0-5]\d)$/;

/**
 * Converts a 24-hour time into the number of minutes since midnight.
 *
 * Example: toMinutes("09:30") returns 570.
 *
 * @param {string} time - A time written as "HH:MM", for example "09:30".
 * @returns {number} Minutes since midnight (0 to 1439).
 * @throws {RangeError} When the value is not a valid "HH:MM" time.
 */
export function toMinutes(time) {
  const match = typeof time === "string" ? TIME_PATTERN.exec(time) : null;
  if (!match) {
    const received = typeof time === "string" ? `"${time}"` : typeof time;
    throw new RangeError(`Expected a time like "09:30" (24-hour HH:MM), but got ${received}.`);
  }
  return Number(match[1]) * 60 + Number(match[2]);
}

/**
 * Returns the first validation message for a booking, or an empty string.
 *
 * @param {{roomId: string, title: string, name: string, start: string, end: string}} booking
 * @returns {string}
 */
export function validateBooking(booking) {
  if (!booking.roomId) {
    return "Please choose a room.";
  }
  if (
    typeof booking.title !== "string"
    || booking.title.trim().length === 0
    || booking.title.length > 60
  ) {
    return "Please enter a meeting title (1–60 characters).";
  }
  if (typeof booking.name !== "string" || booking.name.trim().length === 0) {
    return "Please enter your name.";
  }
  if (
    !TIME_PATTERN.test(booking.start)
    || !TIME_PATTERN.test(booking.end)
  ) {
    return "Please enter a start and end time.";
  }
  if (toMinutes(booking.end) <= toMinutes(booking.start)) {
    return "The end time must be after the start time.";
  }
  return "";
}

/**
 * Returns a copy of bookings ordered by their start time.
 *
 * @param {Array<{start: string}>} bookings
 * @returns {Array<{start: string}>}
 */
export function sortBookings(bookings) {
  return [...bookings].sort((first, second) => toMinutes(first.start) - toMinutes(second.start));
}
