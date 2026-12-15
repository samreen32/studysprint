import { expect, it } from "vitest";
import { createDeck, createCard, getDeckDetails } from "../src/lib/studysprint";
import { memoryRepository } from "./memory-repository";

it("adds a trimmed box-1 card that is retrievable from its deck", async () => {
  const repo = memoryRepository();
  const deck = await createDeck(repo, { name: "Biology" });
  const card = await createCard(repo, deck.id, { front: "  Powerhouse of the cell?  ", back: " Mitochondria " });
  const details = await getDeckDetails(repo, deck.id);
  expect(details.cards).toEqual([{ ...card, front: "Powerhouse of the cell?", back: "Mitochondria", box: 1 }]);
});

it("does not save an invalid card submitted directly to the server operation", async () => {
  const repo = memoryRepository();
  const deck = await createDeck(repo, { name: "Biology" });
  await expect(createCard(repo, deck.id, { front: "", back: "Answer" })).rejects.toMatchObject({ status: 422 });
  expect((await getDeckDetails(repo, deck.id)).cards).toEqual([]);
});

it("returns not found when a card is added to a missing deck", async () => {
  await expect(createCard(memoryRepository(), crypto.randomUUID(), { front: "Q", back: "A" })).rejects.toMatchObject({ status: 404 });
});

it("rejects malformed deck identifiers", async () => {
  await expect(getDeckDetails(memoryRepository(), "not-an-id")).rejects.toMatchObject({ status: 400 });
});

it("keeps cards in their own deck", async () => {
  const repo = memoryRepository();
  const first = await createDeck(repo, { name: "First" });
  const second = await createDeck(repo, { name: "Second" });
  await createCard(repo, first.id, { front: "Question", back: "Answer" });
  expect((await getDeckDetails(repo, second.id)).cards).toEqual([]);
});
