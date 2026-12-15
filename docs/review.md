# Code review and verification

Two independent reviewers applied the Standards and Spec axes of the Matt Pocock code-review recipe.
They reviewed the implementation from the ticket-document baseline, including the study slice.

## Standards

- Missing credentials incorrectly reached a generic retry boundary. Fixed by rendering explicit
  setup guidance before database reads on the home, deck, and study pages.
- A two-method test adapter claimed the full Repository interface. Fixed with an honest `Pick` contract.
- Follow-up review confirmed both findings resolved and no remaining standards findings.

## Spec

- Comparing only boxes allowed a stale review after a 1→2→1 cycle. Fixed with a nonnegative review
  revision, checked and incremented atomically in the database. A regression test first failed,
  then passed; a real Supabase HTTP check also confirmed rejection of the old revision.
- Missing settings lacked visible setup guidance. Fixed with explicit guards and four configuration tests.
- Follow-up review confirmed both findings resolved and no scope creep.

## Verification

- 39 Vitest tests cover validation, decks, cards, Leitner movement/order, reviews, and setup detection.
- The six assignment examples all pass. The box-5 test caught an initial box-6 result during TDD.
- TypeScript, ESLint, and the optimized Next.js build pass.
- Browser checks cover empty-field errors, create, save, reveal, rate, finite completion, and reload persistence.
- Desktop and exact 375px browser tests pass with no horizontal overflow.
- Missing-settings production checks render setup guidance on all three data routes.
- The migration's RLS and server-only connection were verified against the hosted Supabase project.

Run the browser suite against a running app with `BASE_URL=http://localhost:3000 npm run test:e2e`.
It creates decks prefixed `E2E`; these are disposable verification data, not production seed content.

## Follow-up order decision

Two tests first failed against alphabetical deck ordering, then passed after implementing
newest-first order with ID tie-breaking. The full suite now contains 39 passing tests.
Lint, production build, and typecheck also passed after this change.
