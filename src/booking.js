// Business rules for Room Booker.
//
// Everything in this file is "pure": the functions only look at the values
// they are given and return a result. They never touch the page, the browser
// storage or the clock. That makes every rule easy to read and easy to test.
//
// The starter contains one small helper so that the test setup is proven to
// work. The booking rules are added during the course.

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
