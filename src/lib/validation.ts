import type { CardInput, FieldErrors, Validation } from "./types";

export function validateDeck(input: unknown): Validation<{ name: string }> {
  const value = input && typeof input === "object" ? (input as Record<string, unknown>).name : null;
  const name = typeof value === "string" ? value.trim() : "";
  if (!name) return { errors: { name: "Deck name is required" } };
  if ([...name].length > 80) return { errors: { name: "Deck name must be 80 characters or fewer" } };
  return { data: { name } };
}

export function validateCard(input: unknown): Validation<CardInput> {
  const value = input && typeof input === "object" ? input as Record<string, unknown> : {};
  const front = typeof value.front === "string" ? value.front.trim() : "";
  const back = typeof value.back === "string" ? value.back.trim() : "";
  const errors: FieldErrors = {};
  for (const [field, text, label] of [["front", front, "Front"], ["back", back, "Back"]]) {
    if (!text) errors[field] = `${label} is required`;
    else if ([...text].length > 200) errors[field] = `${label} must be 200 characters or fewer`;
  }
  return Object.keys(errors).length ? { errors } : { data: { front, back } };
}
