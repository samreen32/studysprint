# 03: Study a deck with Leitner boxes

**Status:** complete
**Blocked by:** 02: Add flashcards.
**Branch:** `ticket-3`
**Spec:** [StudySprint PRD](../docs/PRD.md)

## What to build

A student reveals each answer, self-assesses recall, and finishes a finite study session.
Box changes persist in Supabase before the session advances.

## Acceptance criteria

- [x] Box 2 + `Got it` becomes box 3; box 5 stays in box 5.
- [x] Box 4 + `Missed it` becomes box 1.
- [x] Cards in boxes 3, 1, 2 are presented in the order 1, 2, 3.
- [x] Ties use creation time then ID; the original card collection is not mutated.
- [x] Each initial card appears once; completed cards are not immediately reinserted.
- [x] The answer is hidden initially; ratings are available after reveal.
- [x] A save failure keeps the same card visible and allows retry.
- [x] Stale box changes are rejected rather than overwriting a newer review.
- [x] Empty sessions offer an add-card action; finished sessions offer return/restart.
- [x] The four mandatory Leitner tests and the full check suite pass.
- [x] The branch is committed and merged.

## Plan

1. Add each Leitner behavior with its own failing test and minimal implementation.
2. Add a server review operation that derives the new box from the persisted card.
3. Build reveal, rate, pending/error, progress, and completion states.
4. Exercise the full session and reload to verify box persistence.

## Evidence

The required Leitner examples passed through observed red/green cycles.
A browser session completed one correct and one missed card; the next session put the missed card first.
The review found a 1→2→1 stale-snapshot edge case; an atomic revision column and regression test fix it.
A real Supabase HTTP check confirms stale revision rejection. Unit suite: 38 tests passing.
Typecheck and lint pass; final production build is repeated after the polish ticket.
