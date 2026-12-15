import type { FieldErrors } from "./types";

export class AppError extends Error {
  constructor(message: string, public status = 500, public errors?: FieldErrors) {
    super(message);
    this.name = "AppError";
  }
}
