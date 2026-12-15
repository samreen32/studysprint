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

it("lists decks alphabetically without changing their identity", async () => {
  const repo = deckRepository();
  await createDeck(repo, { name: "Zoology" });
  await createDeck(repo, { name: "algebra" });
  expect((await getDecks(repo)).map(deck => deck.name)).toEqual(["algebra", "Zoology"]);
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
