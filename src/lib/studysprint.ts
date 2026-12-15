import type { Repository } from "./types";
import { validateCard, validateDeck } from "./validation";
import { AppError } from "./errors";

type DeckRepository = Pick<Repository, "listDecks" | "createDeck">;
type CardRepository = Pick<Repository, "getDeck" | "listCards" | "createCard">;

export function requireId(value: string) {
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value)) {
    throw new AppError("This link is not valid.", 400);
  }
}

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

export async function getDeckDetails(repo: CardRepository, deckId: string) {
  requireId(deckId);
  const deck = await repo.getDeck(deckId);
  if (!deck) throw new AppError("Deck not found.", 404);
  return { deck, cards: await repo.listCards(deckId) };
}

export async function createCard(repo: CardRepository, deckId: string, input: unknown) {
  requireId(deckId);
  const result = validateCard(input);
  if (result.errors) throw new AppError("Check your card.", 422, result.errors);
  if (!await repo.getDeck(deckId)) throw new AppError("Deck not found.", 404);
  return repo.createCard(deckId, result.data);
}
