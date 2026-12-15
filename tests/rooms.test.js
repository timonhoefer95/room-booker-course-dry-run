import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { ROOMS } from "../src/rooms.js";

describe("the room list", () => {
  it("contains exactly three rooms", () => {
    assert.equal(ROOMS.length, 3);
  });

  it("gives every room its own id", () => {
    const ids = ROOMS.map((room) => room.id);
    assert.equal(new Set(ids).size, ids.length);
  });

  it("lists Atlas (6 seats), Birch (4 seats) and Comet (10 seats)", () => {
    assert.deepEqual(
      ROOMS.map((room) => ({ ...room })),
      [
        { id: "atlas", name: "Atlas", seats: 6 },
        { id: "birch", name: "Birch", seats: 4 },
        { id: "comet", name: "Comet", seats: 10 },
      ],
    );
  });
});
