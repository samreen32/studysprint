import { NextResponse } from "next/server";
import { reviewCard } from "@/lib/studysprint";
import { repository } from "@/server/repository";
import { errorResponse, jsonInput } from "@/server/http";

export async function POST(request: Request, context: { params: Promise<{ deckId: string; cardId: string }> }) {
  try {
    const { deckId, cardId } = await context.params;
    return NextResponse.json(await reviewCard(repository, deckId, cardId, await jsonInput(request)));
  } catch (error) { return errorResponse(error); }
}
