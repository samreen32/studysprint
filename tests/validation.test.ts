import { describe, expect, it } from "vitest";
import { validateDeck } from "../src/lib/validation";

describe("deck validation", () => {
  it("rejects an empty deck name with a useful field error", () => {
    expect(validateDeck({ name: "   " })).toEqual({ errors: { name: "Deck name is required" } });
  });
  it("accepts and trims a valid deck name", () => {
    expect(validateDeck({ name: "  Biology  " })).toEqual({ data: { name: "Biology" } });
  });
  it("rejects a deck name over 80 characters", () => {
    expect(validateDeck({ name: "a".repeat(81) })).toEqual({ errors: { name: "Deck name must be 80 characters or fewer" } });
  });
});
