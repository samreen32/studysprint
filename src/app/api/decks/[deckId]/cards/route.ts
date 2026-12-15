import { NextResponse } from "next/server";
import { createCard } from "@/lib/studysprint";
import { repository } from "@/server/repository";
import { errorResponse, jsonInput } from "@/server/http";

export async function POST(request: Request, context: { params: Promise<{ deckId: string }> }) {
  try {
    return NextResponse.json(await createCard(repository, (await context.params).deckId, await jsonInput(request)), { status: 201 });
  } catch (error) { return errorResponse(error); }
}
