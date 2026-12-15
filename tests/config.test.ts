import { expect, it } from "vitest";
import { hasDatabaseConfig } from "../src/lib/config";

it.each([{}, { SUPABASE_URL: "https://project.supabase.co" }, { SUPABASE_SECRET_KEY: "test-placeholder" }])("detects incomplete server configuration", input => {
  expect(hasDatabaseConfig(input)).toBe(false);
});
it("accepts a complete server configuration without exposing its values", () => {
  expect(hasDatabaseConfig({ SUPABASE_URL: "https://project.supabase.co", SUPABASE_SECRET_KEY: "test-placeholder" })).toBe(true);
});
