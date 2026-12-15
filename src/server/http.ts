import "server-only";
import { NextResponse } from "next/server";
import { AppError } from "@/lib/errors";

export async function jsonInput(request: Request): Promise<unknown> {
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    throw new AppError("Send a JSON request.", 415);
  }
  try { return await request.json(); }
  catch { throw new AppError("Send a valid JSON request.", 400); }
}

export function errorResponse(error: unknown) {
  if (error instanceof AppError) {
    return NextResponse.json({ message: error.message, errors: error.errors }, { status: error.status });
  }
  return NextResponse.json({ message: "Something went wrong. Please try again." }, { status: 500 });
}
