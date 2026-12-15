import { NextResponse } from "next/server";
import { createDeck, getDecks } from "@/lib/studysprint";
import { repository } from "@/server/repository";
import { errorResponse, jsonInput } from "@/server/http";

export const dynamic = "force-dynamic";

export async function GET() {
  try { return NextResponse.json(await getDecks(repository)); }
  catch (error) { return errorResponse(error); }
}

export async function POST(request: Request) {
  try { return NextResponse.json(await createDeck(repository, await jsonInput(request)), { status: 201 }); }
  catch (error) { return errorResponse(error); }
}
