export function hasDatabaseConfig(env: Record<string, string | undefined>): boolean {
  return Boolean(env.SUPABASE_URL?.trim() && env.SUPABASE_SECRET_KEY?.trim());
}
