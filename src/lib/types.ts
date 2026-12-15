export type Deck = { id: string; name: string; created_at: string };
export type DeckSummary = Deck & { card_count: number };
export type Card = {
  id: string; deck_id: string; front: string; back: string; box: number; revision: number; created_at: string;
};
export type FieldErrors = Record<string, string>;
export type Validation<T> = { data: T; errors?: never } | { data?: never; errors: FieldErrors };
export type CardInput = { front: string; back: string };

export interface Repository {
  listDecks(): Promise<DeckSummary[]>;
  createDeck(name: string): Promise<Deck>;
  getDeck(id: string): Promise<Deck | null>;
  listCards(deckId: string): Promise<Card[]>;
  createCard(deckId: string, input: CardInput): Promise<Card>;
  getCard(deckId: string, cardId: string): Promise<Card | null>;
  updateBox(deckId: string, cardId: string, expectedRevision: number, box: number): Promise<Card | null>;
}
