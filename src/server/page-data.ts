import "server-only";
import { notFound } from "next/navigation";
import { getDeckDetails } from "@/lib/studysprint";
import { AppError } from "@/lib/errors";
import { repository } from "./repository";

export async function loadDeck(deckId: string) {
  try { return await getDeckDetails(repository, deckId); }
  catch (error) {
    if (error instanceof AppError && [400, 404].includes(error.status)) notFound();
    throw error;
  }
}
