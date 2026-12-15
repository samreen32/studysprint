import type { Repository } from "./types";
import { validateDeck } from "./validation";
import { AppError } from "./errors";

type DeckRepository = Pick<Repository, "listDecks" | "createDeck">;

export async function createDeck(repo: DeckRepository, input: unknown) {
  const result = validateDeck(input);
  if (result.errors) throw new AppError("Check the deck name.", 422, result.errors);
  return repo.createDeck(result.data.name);
}

export async function getDecks(repo: DeckRepository) {
  return (await repo.listDecks()).sort((a, b) =>
    a.name.localeCompare(b.name, "en", { sensitivity: "base" }) ||
    a.created_at.localeCompare(b.created_at) || a.id.localeCompare(b.id));
}
