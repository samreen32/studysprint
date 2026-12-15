import type { Card, Deck, Repository } from "../src/lib/types";

// Isolated database boundary for application tests, not a production fallback.
export function memoryRepository(): Repository {
  const decks: Deck[] = [];
  const cards: Card[] = [];
  let tick = 0;
  const timestamp = () => new Date(Date.UTC(2026, 11, 15) + tick++).toISOString();
  return {
    async listDecks() { return decks.map(deck => ({ ...deck, card_count: cards.filter(card => card.deck_id === deck.id).length })); },
    async createDeck(name) {
      const deck = { id: crypto.randomUUID(), name, created_at: timestamp() };
      decks.push(deck);
      return { ...deck };
    },
    async getDeck(id) { return decks.find(deck => deck.id === id) ?? null; },
    async listCards(deckId) { return cards.filter(card => card.deck_id === deckId).map(card => ({ ...card })); },
    async createCard(deckId, input) {
      const card = { ...input, id: crypto.randomUUID(), deck_id: deckId, box: 1, revision: 0, created_at: timestamp() };
      cards.push(card);
      return { ...card };
    },
    async getCard(deckId, cardId) { return cards.find(card => card.id === cardId && card.deck_id === deckId) ?? null; },
    async updateBox(deckId, cardId, expectedRevision, box) {
      const card = cards.find(card => card.id === cardId && card.deck_id === deckId && card.revision === expectedRevision);
      if (!card) return null;
      card.box = box;
      card.revision += 1;
      return { ...card };
    },
  };
}
