import { expect, it } from "vitest";
import { createDeck, getDecks } from "../src/lib/studysprint";
import type { Deck, DeckSummary, Repository } from "../src/lib/types";

function deckRepository() {
  const decks: DeckSummary[] = [];
  return {
    async createDeck(name: string): Promise<Deck> {
      const deck = { id: crypto.randomUUID(), name, created_at: new Date().toISOString(), card_count: 0 };
      decks.push(deck);
      return deck;
    },
    async listDecks() { return [...decks]; },
  } satisfies Pick<Repository, "createDeck" | "listDecks">;
}

it("a created deck is retrievable through the collection", async () => {
  const repo = deckRepository();
  const deck = await createDeck(repo, { name: "  Biology  " });
  expect(await getDecks(repo)).toEqual([{ ...deck, name: "Biology", card_count: 0 }]);
});

it("lists recently created decks first without changing their identity", async () => {
  const older = { id: "a", name: "algebra", created_at: "2026-12-14T09:00:00Z", card_count: 2 };
  const newer = { id: "b", name: "Zoology", created_at: "2026-12-15T09:00:00Z", card_count: 1 };
  const repo = { ...deckRepository(), async listDecks() { return [older, newer]; } };
  expect(await getDecks(repo)).toEqual([newer, older]);
});

it("uses deck IDs to make equal creation times deterministic", async () => {
  const first = { id: "a", name: "Zoology", created_at: "2026-12-15T09:00:00Z", card_count: 1 };
  const second = { ...first, id: "b", name: "algebra" };
  const repo = { ...deckRepository(), async listDecks() { return [second, first]; } };
  expect(await getDecks(repo)).toEqual([first, second]);
});

it("rejects a blank deck on the server without creating a record", async () => {
  const repo = deckRepository();
  await expect(createDeck(repo, { name: " " })).rejects.toMatchObject({ status: 422, errors: { name: "Deck name is required" } });
  expect(await getDecks(repo)).toEqual([]);
});

it("keeps two same-named decks as distinct records", async () => {
  const repo = deckRepository();
  const first = await createDeck(repo, { name: "Biology" });
  const second = await createDeck(repo, { name: "Biology" });
  expect(first.id).not.toBe(second.id);
  expect(await getDecks(repo)).toHaveLength(2);
});
