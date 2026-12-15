# 01: Create and list decks

**Status:** planned
**Blocked by:** None (can start immediately).
**Branch:** `ticket-1`
**Spec:** [StudySprint PRD](../docs/PRD.md)

## What to build

A visitor can open StudySprint, create a named deck, see it in the collection,
and reload to find it still saved in Supabase.

## Acceptance criteria

- [ ] Next.js App Router, TypeScript, Tailwind, npm, and Vitest are configured.
- [ ] Server-only Supabase access and the versioned SQL migration are available.
- [ ] Both tables have RLS enabled with no public access policies.
- [ ] A valid name creates one deck and refreshes the collection.
- [ ] Blank and over-80-character names show field errors without saving.
- [ ] Persisted decks show their card counts in the agreed order.
- [ ] Empty collection, database failure, and missing-configuration states are clear.
- [ ] Validation/operation tests, lint, and production build pass.
- [ ] The slice is committed on its ticket branch and merged to `main`.

## Plan

1. Scaffold only the approved stack and configure repeatable checks.
2. Write a failing deck-validation test, implement it, then cover the next behavior.
3. Add a database repository and application operations behind a small public interface.
4. Connect the create form and collection to same-origin server endpoints.
5. Verify locally; record hosted verification separately if credentials are pending.

## Evidence

To be recorded after implementation and verification.
