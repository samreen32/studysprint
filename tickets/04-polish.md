# 04: Polish the complete study experience

**Status:** complete
**Blocked by:** 03: Study with Leitner boxes.
**Branch:** `ticket-4`
**Spec:** [StudySprint PRD](../docs/PRD.md)

## What to build

A calm, readable interface makes creating and studying flashcards comfortable on a phone or desktop.
This ticket improves the existing flow without adding product scope.

## Acceptance criteria

- [x] Warm off-white background, one strong accent, consistent spacing and typography.
- [x] A large centered question/answer card visibly flips on reveal.
- [x] Clear `Got it` and `Missed it` controls with keyboard focus and pending states.
- [x] All form fields have labels and errors are announced accessibly.
- [x] The app fits a 375px viewport without horizontal overflow.
- [x] Reduced-motion preferences are respected.
- [x] Empty, loading, completion, not-found, and service-error states are intentional.
- [x] Browser verification and the full automated checks pass.
- [x] The branch is committed and merged.

## Plan and components

1. Apply the frontend-design recipe to the existing header, collection, deck form, card form,
   flashcard, review controls, and completion view.
2. Keep one primary action per state, readable text, and adequate touch targets.
3. Verify desktop and mobile layouts, keyboard navigation, and error states in the browser.
4. Capture final interface evidence without exposing credentials.

## Evidence

Frontend-design direction implemented across collection, deck form, flashcards, and completion states.
Full browser workflow passes at desktop and exactly 375px with no overflow.
See evidence/study-desktop.png, evidence/study-mobile.png and docs/review.md.
38 unit/application tests, typecheck, lint and optimized build pass.
