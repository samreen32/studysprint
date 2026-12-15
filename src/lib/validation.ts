import type { Validation } from "./types";

export function validateDeck(input: unknown): Validation<{ name: string }> {
  const value = input && typeof input === "object" ? (input as Record<string, unknown>).name : null;
  const name = typeof value === "string" ? value.trim() : "";
  if (!name) return { errors: { name: "Deck name is required" } };
  if ([...name].length > 80) return { errors: { name: "Deck name must be 80 characters or fewer" } };
  return { data: { name } };
}
