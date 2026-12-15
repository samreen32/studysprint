import "server-only";
import { database } from "./database";
import { AppError } from "@/lib/errors";
import type { Card, Deck, Repository } from "@/lib/types";

export const repository: Pick<Repository, "listDecks" | "createDeck" | "getDeck" | "listCards" | "createCard"> = {
  async listDecks() {
    const { data, error } = await database().from("decks")
      .select("id,name,created_at,cards(count)")
      .returns<(Deck & { cards: { count: number }[] })[]>();
    if (error) throw new AppError("We couldn’t load your decks. Please try again.", 503);
    return data.map(({ cards, ...deck }) => ({ ...deck, card_count: cards[0]?.count ?? 0 }));
  },
  async createDeck(name) {
    const { data, error } = await database().from("decks").insert({ name })
      .select("id,name,created_at").single<Deck>();
    if (error) throw new AppError("We couldn’t save your deck. Please try again.", 503);
    return data;
  },
  async getDeck(id) {
    const { data, error } = await database().from("decks").select("id,name,created_at").eq("id", id).maybeSingle<Deck>();
    if (error) throw new AppError("We couldn’t load this deck. Please try again.", 503);
    return data;
  },
  async listCards(deckId) {
    const { data, error } = await database().from("cards").select("id,deck_id,front,back,box,created_at")
      .eq("deck_id", deckId).order("created_at").order("id").returns<Card[]>();
    if (error) throw new AppError("We couldn’t load these cards. Please try again.", 503);
    return data;
  },
  async createCard(deckId, input) {
    const { data, error } = await database().from("cards").insert({ ...input, deck_id: deckId, box: 1 })
      .select("id,deck_id,front,back,box,created_at").single<Card>();
    if (error) throw new AppError("We couldn’t save your card. Please try again.", 503);
    return data;
  },
};
