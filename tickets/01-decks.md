# 01: Create and list decks

**Status:** complete
**Blocked by:** None (can start immediately).
**Branch:** `ticket-1`
**Spec:** [StudySprint PRD](../docs/PRD.md)

## What to build

A visitor can open StudySprint, create a named deck, see it in the collection,
and reload to find it still saved in Supabase.

## Acceptance criteria

- [x] Next.js App Router, TypeScript, Tailwind, npm, and Vitest are configured.
- [x] Server-only Supabase access and the versioned SQL migration are available.
- [x] Both tables have RLS enabled with no public access policies.
- [x] A valid name creates one deck and refreshes the collection.
- [x] Blank and over-80-character names show field errors without saving.
- [x] Persisted decks show their card counts in the agreed order.
- [x] Empty collection, database failure, and missing-configuration states are clear.
- [x] Validation/operation tests, lint, and production build pass.
- [x] The slice is committed on its ticket branch and merged to `main`.

## Plan

1. Scaffold only the approved stack and configure repeatable checks.
2. Write a failing deck-validation test, implement it, then cover the next behavior.
3. Add a database repository and application operations behind a small public interface.
4. Connect the create form and collection to same-origin server endpoints.
5. Verify locally; record hosted verification separately if credentials are pending.

## Evidence

Seven validation/application tests pass. Typecheck, lint, and production build pass.
Browser check: empty-name error, create Biology fundamentals, reload and confirm persistence.
Supabase migration applied; both tables have RLS and zero public policies.
Hosted deployment is tracked by ticket 5.
