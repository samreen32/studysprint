import { describe, expect, it } from "vitest";
import { validateDeck, validateCard } from "../src/lib/validation";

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

describe("card validation", () => {
  it("rejects an empty front with the required message", () => {
    expect(validateCard({ front: " ", back: "Mitochondria" })).toEqual({ errors: { front: "Front is required" } });
  });
  it("rejects a 201-character back", () => {
    expect(validateCard({ front: "Question", back: "a".repeat(201) })).toEqual({ errors: { back: "Back must be 200 characters or fewer" } });
  });
  it("rejects an empty back", () => {
    expect(validateCard({ front: "Q", back: "  " })).toEqual({ errors: { back: "Back is required" } });
  });
  it("accepts exactly 200 characters and trims both fields", () => {
    expect(validateCard({ front: "  Question  ", back: "a".repeat(200) })).toEqual({ data: { front: "Question", back: "a".repeat(200) } });
  });
  it("counts Unicode characters consistently with Postgres", () => {
    expect(validateCard({ front: "🧠".repeat(200), back: "Answer" }).data?.front).toHaveLength(400);
  });
  it.each([null, [], 123, { front: true, back: {} }])("rejects malformed card input %j", input => {
    expect(validateCard(input)).toEqual({ errors: { front: "Front is required", back: "Back is required" } });
  });
});
