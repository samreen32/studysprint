import { expect, it } from "vitest";
import { createCard, createDeck, getDeckDetails, reviewCard } from "../src/lib/studysprint";
import { memoryRepository } from "./memory-repository";

async function fixture() {
  const repo = memoryRepository();
  const deck = await createDeck(repo, { name: "Biology" });
  const card = await createCard(repo, deck.id, { front: "Question", back: "Answer" });
  return { repo, deck, card };
}

it("persists a correct review before returning its new box", async () => {
  const { repo, deck, card } = await fixture();
  expect((await reviewCard(repo, deck.id, card.id, { correct: true, expectedBox: 1, expectedRevision: 0 })).box).toBe(2);
  expect((await getDeckDetails(repo, deck.id)).cards[0].box).toBe(2);
});

it("rejects a stale review without overwriting a newer box", async () => {
  const { repo, deck, card } = await fixture();
  await reviewCard(repo, deck.id, card.id, { correct: true, expectedBox: 1, expectedRevision: 0 });
  await expect(reviewCard(repo, deck.id, card.id, { correct: false, expectedBox: 1, expectedRevision: 0 })).rejects.toMatchObject({ status: 409 });
  expect((await getDeckDetails(repo, deck.id)).cards[0].box).toBe(2);
});

it.each([null, {}, { correct: "yes", expectedBox: 1 }, { correct: true, expectedBox: 0 }])("rejects an invalid review payload %j", async input => {
  const { repo, deck, card } = await fixture();
  await expect(reviewCard(repo, deck.id, card.id, input)).rejects.toMatchObject({ status: 422 });
});

it("rejects an old snapshot even after newer reviews return the card to its original box", async () => {
  const { repo, deck, card } = await fixture();
  await reviewCard(repo, deck.id, card.id, { correct: true, expectedBox: 1, expectedRevision: 0 });
  await reviewCard(repo, deck.id, card.id, { correct: false, expectedBox: 2, expectedRevision: 1 });
  await expect(reviewCard(repo, deck.id, card.id, { correct: true, expectedBox: 1, expectedRevision: 0 })).rejects.toMatchObject({ status: 409 });
  expect((await getDeckDetails(repo, deck.id)).cards[0].box).toBe(1);
});
