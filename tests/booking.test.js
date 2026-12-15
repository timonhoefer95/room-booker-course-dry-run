import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { toMinutes } from "../src/booking.js";

describe("toMinutes turns a time into minutes since midnight", () => {
  it("returns 570 for 09:30", () => {
    assert.equal(toMinutes("09:30"), 570);
  });

  it("returns 0 for midnight (00:00)", () => {
    assert.equal(toMinutes("00:00"), 0);
  });

  it("returns 1439 for the last minute of the day (23:59)", () => {
    assert.equal(toMinutes("23:59"), 1439);
  });

  it("handles full hours such as 08:00 and 18:00", () => {
    assert.equal(toMinutes("08:00"), 480);
    assert.equal(toMinutes("18:00"), 1080);
  });
});

describe("toMinutes rejects values that are not a valid HH:MM time", () => {
  it("rejects an hour that does not exist (25:00, 24:00)", () => {
    assert.throws(() => toMinutes("25:00"), RangeError);
    assert.throws(() => toMinutes("24:00"), RangeError);
  });

  it("rejects a minute that does not exist (12:60)", () => {
    assert.throws(() => toMinutes("12:60"), RangeError);
  });

  it("rejects times without leading zeros (9:3, 9:30)", () => {
    assert.throws(() => toMinutes("9:3"), RangeError);
    assert.throws(() => toMinutes("9:30"), RangeError);
  });

  it("rejects an empty text", () => {
    assert.throws(() => toMinutes(""), RangeError);
  });

  it("rejects text that is not a time (half past nine, 09:30 with extra spaces)", () => {
    assert.throws(() => toMinutes("half past nine"), RangeError);
    assert.throws(() => toMinutes(" 09:30 "), RangeError);
  });

  it("rejects values that are not text (a number, nothing at all)", () => {
    assert.throws(() => toMinutes(570), RangeError);
    assert.throws(() => toMinutes(null), RangeError);
    assert.throws(() => toMinutes(undefined), RangeError);
  });
});
