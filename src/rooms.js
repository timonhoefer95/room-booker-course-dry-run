// The meeting rooms that can be booked. The list is fixed.

/**
 * @typedef {object} Room
 * @property {string} id - Short technical name, used in stored data.
 * @property {string} name - Name shown to people.
 * @property {number} seats - How many people fit in the room.
 */

/** @type {ReadonlyArray<Readonly<Room>>} */
export const ROOMS = Object.freeze([
  Object.freeze({ id: "atlas", name: "Atlas", seats: 6 }),
  Object.freeze({ id: "birch", name: "Birch", seats: 4 }),
  Object.freeze({ id: "comet", name: "Comet", seats: 10 }),
]);
