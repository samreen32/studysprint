# 02: Add flashcards to a deck

**Status:** complete
**Blocked by:** 01: Create and list decks.
**Branch:** `ticket-2`
**Spec:** [StudySprint PRD](../docs/PRD.md)

## What to build

A visitor opens a saved deck, adds a question and answer, and sees the new box-1 card after reload.

## Acceptance criteria

- [x] Deck detail displays the correct name and saved cards.
- [x] Front and back are required, trimmed plain text, at most 200 characters each.
- [x] Empty front returns exactly `Front is required`.
- [x] A 201-character back is rejected with a field-specific message.
- [x] Validation also rejects requests sent directly to the server.
- [x] Saved cards belong to the requested deck and start in box 1.
- [x] Missing decks show a not-found state.
- [x] Failed saves preserve input; a pending save prevents repeated submission.
- [x] Tests/checks pass, and the branch is committed and merged.

## Plan

1. Drive card validation through red/green tests one behavior at a time.
2. Add validated deck-detail and create-card operations.
3. Build the card form, persisted list, empty state, and error handling.
4. Verify success, invalid input, reload persistence, and unknown deck behavior.

## Evidence

Validation and application tests pass; production build, typecheck, and lint pass.
Real HTTP requests reject empty fronts and 201-character backs with status 422.
Browser check saved two biology cards and confirmed both remained after reload.
