import { describe, expect, it } from "vitest";
import { nextBox, studyOrder } from "../src/lib/leitner";

describe("Leitner box movement", () => {
  it("moves box 2 to box 3 after a correct answer", () => {
    expect(nextBox(2, true)).toBe(3);
  });
  it("keeps a correct answer in box 5 at box 5", () => {
    expect(nextBox(5, true)).toBe(5);
  });
  it("resets a wrong answer from box 4 to box 1", () => {
    expect(nextBox(4, false)).toBe(1);
  });
});

describe("study ordering", () => {
  it("shows boxes 3, 1, 2 in the order 1, 2, 3", () => {
    const cards = [{ id: "c", box: 3, created_at: "2026-01-01" }, { id: "a", box: 1, created_at: "2026-01-01" }, { id: "b", box: 2, created_at: "2026-01-01" }];
    expect(studyOrder(cards).map(card => card.id)).toEqual(["a", "b", "c"]);
  });
  it("breaks box ties by age then ID without mutating the collection", () => {
    const cards = [{ id: "z", box: 1, created_at: "2026-01-02" }, { id: "b", box: 1, created_at: "2026-01-01" }, { id: "a", box: 1, created_at: "2026-01-01" }];
    expect(studyOrder(cards).map(card => card.id)).toEqual(["a", "b", "z"]);
    expect(cards.map(card => card.id)).toEqual(["z", "b", "a"]);
  });
  it("returns an empty session for an empty deck", () => {
    expect(studyOrder([])).toEqual([]);
  });
});
