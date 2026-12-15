# 03: Study a deck with Leitner boxes

**Status:** planned
**Blocked by:** 02: Add flashcards.
**Branch:** `ticket-3`
**Spec:** [StudySprint PRD](../docs/PRD.md)

## What to build

A student reveals each answer, self-assesses recall, and finishes a finite study session.
Box changes persist in Supabase before the session advances.

## Acceptance criteria

- [ ] Box 2 + `Got it` becomes box 3; box 5 stays in box 5.
- [ ] Box 4 + `Missed it` becomes box 1.
- [ ] Cards in boxes 3, 1, 2 are presented in the order 1, 2, 3.
- [ ] Ties use creation time then ID; the original card collection is not mutated.
- [ ] Each initial card appears once; completed cards are not immediately reinserted.
- [ ] The answer is hidden initially; ratings are available after reveal.
- [ ] A save failure keeps the same card visible and allows retry.
- [ ] Stale box changes are rejected rather than overwriting a newer review.
- [ ] Empty sessions offer an add-card action; finished sessions offer return/restart.
- [ ] The four mandatory Leitner tests and the full check suite pass.
- [ ] The branch is committed and merged.

## Plan

1. Add each Leitner behavior with its own failing test and minimal implementation.
2. Add a server review operation that derives the new box from the persisted card.
3. Build reveal, rate, pending/error, progress, and completion states.
4. Exercise the full session and reload to verify box persistence.

## Evidence

To be recorded after implementation and verification.
