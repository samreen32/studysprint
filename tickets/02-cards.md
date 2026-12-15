# 02: Add flashcards to a deck

**Status:** planned
**Blocked by:** 01: Create and list decks.
**Branch:** `ticket-2`
**Spec:** [StudySprint PRD](../docs/PRD.md)

## What to build

A visitor opens a saved deck, adds a question and answer, and sees the new box-1 card after reload.

## Acceptance criteria

- [ ] Deck detail displays the correct name and saved cards.
- [ ] Front and back are required, trimmed plain text, at most 200 characters each.
- [ ] Empty front returns exactly `Front is required`.
- [ ] A 201-character back is rejected with a field-specific message.
- [ ] Validation also rejects requests sent directly to the server.
- [ ] Saved cards belong to the requested deck and start in box 1.
- [ ] Missing decks show a not-found state.
- [ ] Failed saves preserve input; a pending save prevents repeated submission.
- [ ] Tests/checks pass, and the branch is committed and merged.

## Plan

1. Drive card validation through red/green tests one behavior at a time.
2. Add validated deck-detail and create-card operations.
3. Build the card form, persisted list, empty state, and error handling.
4. Verify success, invalid input, reload persistence, and unknown deck behavior.

## Evidence

To be recorded after implementation and verification.
