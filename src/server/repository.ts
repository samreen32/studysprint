import "server-only";
import { database } from "./database";
import { AppError } from "@/lib/errors";
import type { Deck, Repository } from "@/lib/types";

export const repository: Pick<Repository, "listDecks" | "createDeck"> = {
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
};
