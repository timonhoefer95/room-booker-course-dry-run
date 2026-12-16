import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { loadBookings, saveBookings } from "../src/storage.js";

function createStorage() {
  const values = new Map();
  return {
    getItem(key) {
      return values.has(key) ? values.get(key) : null;
    },
    setItem(key, value) {
      values.set(key, value);
    },
  };
}

describe("booking storage", () => {
  it("loads an empty list when no bookings have been saved", () => {
    assert.deepEqual(loadBookings(createStorage()), []);
  });

  it("saves and reloads bookings", () => {
    const storage = createStorage();
    const bookings = [{ roomId: "atlas", start: "10:00", end: "11:00" }];

    saveBookings(bookings, storage);

    assert.deepEqual(loadBookings(storage), bookings);
  });
});
