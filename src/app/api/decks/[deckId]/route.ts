import { NextResponse } from "next/server";
import { getDeckDetails } from "@/lib/studysprint";
import { repository } from "@/server/repository";
import { errorResponse } from "@/server/http";

export const dynamic = "force-dynamic";

export async function GET(_request: Request, context: { params: Promise<{ deckId: string }> }) {
  try { return NextResponse.json(await getDeckDetails(repository, (await context.params).deckId)); }
  catch (error) { return errorResponse(error); }
}
