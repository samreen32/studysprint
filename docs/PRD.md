# StudySprint product requirements

**Status:** implementation authorized following the published plan and defaults.
**Platform:** responsive web app. **Stack:** Next.js App Router, TypeScript, Tailwind,
Supabase Postgres, Vitest, npm, Vercel. **Cost:** no paid API dependencies.

## Problem and users

Students need a small place to turn facts into questions and practice recalling their answers.
StudySprint lets a student create a deck, add plain-text flashcards, and review them in confidence
order. A simple five-box Leitner model prioritizes difficult cards without the setup or distractions
of a larger study platform. This assignment uses one shared public collection, with no accounts.

## Solution and user stories

1. As a student, I can create a named deck so I can group a topic.
2. As a student, I can see my saved decks and their card counts so I can choose what to study.
3. As a student, I can open a deck and add a question and answer so I can build my material.
4. As a student, I can see clear validation messages so I can correct a failed submission.
5. As a student, I can start a session for a deck so I can practice its cards.
6. As a student, I see a question before its answer so I can attempt recall.
7. As a student, I can reveal the answer and choose `Got it` or `Missed it`.
8. As a student, I review cards in lower boxes first so difficult material receives priority.
9. As a student, I can finish a finite session and return to the deck.
10. As a student on a phone, I can use every form and study control without horizontal scrolling.
11. As a student, I retain my decks, cards, and box changes after reloading.
12. As a visitor, I see an honest empty, missing-deck, or service-error state.

## Acceptance criteria

### Decks

- The home page lists persisted decks and the number of cards in each deck.
- Saving a trimmed 1–80-character name creates one deck and displays it in the list.
- A blank or whitespace-only name returns `Deck name is required` and creates no record.
- A name longer than 80 characters returns `Deck name must be 80 characters or fewer`.
- Duplicate names are allowed; deck identity is its UUID.
- Decks are ordered by creation time descending, then ID ascending for equal timestamps.
- Follow-up decision on 15 December 2026: newest-first replaces the proposed alphabetical order
  so recently added study topics are easier to find. The user delegated this choice to the assistant.
- The empty state explains how to create a first deck.

### Cards

- Opening a deck displays its name and cards, with a form for adding a card.
- Front and back are plain text, trimmed, and each must contain 1–200 Unicode characters.
- Empty front returns exactly `Front is required`; empty back returns `Back is required`.
- Oversized input identifies the field, e.g. `Back must be 200 characters or fewer`.
- A valid card is saved under its deck in box 1 and appears after reload.
- Validation runs on the server, including requests that bypass the browser form.
- The form preserves the user's text on failure and prevents duplicate submits while saving.

### Exact Leitner and session rules

- Boxes are integers 1–5; new cards start in box 1.
- `Got it` moves box N to min(N + 1, 5).
- `Missed it` moves any box to box 1.
- At session start, take a snapshot of the deck's cards and sort ascending by box.
- Break box ties by creation time ascending, then ID ascending. Never mutate the source list.
- Show each snapshot card once. Do not reinsert reviewed cards during that session.
- Cards added after the session starts join the next session.
- Show the front first. Rating controls are available only after revealing the back.
- Persist a rating before advancing. On save failure, stay on the card and offer retry.
- A stale rating must not silently overwrite a newer box change.
- Finishing all snapshot cards shows a completion state with a return-to-deck action.
- A zero-card deck cannot start a session; show an add-card action instead.
- This MVP has priority ordering, not scheduled due dates or elapsed-time intervals.

### Experience and failure states

- Warm off-white background, one strong accent, readable typography, and a large central study card.
- All actions work by keyboard; fields have labels; errors use accessible live regions.
- Buttons have visible pending/disabled states and focus indicators.
- The layout works at a 375px viewport and supports reduced motion.
- Unknown deck IDs produce a not-found page; malformed mutation IDs are rejected.
- Database failures show a useful generic message without printing credentials or raw provider errors.
- Missing environment configuration shows a clear setup state, with no fake persisted records.

## Data model

| Table | Column | Type and constraints |
| --- | --- | --- |
| decks | id | UUID primary key, generated |
| decks | name | text, required, trimmed length 1–80 |
| decks | created_at | timestamptz, required, defaults to now |
| cards | id | UUID primary key, generated |
| cards | deck_id | UUID, required foreign key to decks, cascade on delete |
| cards | front | text, required, trimmed length 1–200 |
| cards | back | text, required, trimmed length 1–200 |
| cards | box | integer, required, default 1, range 1–5 |
| cards | revision | integer, required, default 0, incremented per review for optimistic concurrency |
| cards | created_at | timestamptz, required, defaults to now |

Index cards by deck, box, creation time, and ID. Enable RLS on both tables with no public policies.
Only server code uses `SUPABASE_SECRET_KEY`; the browser calls same-origin application endpoints.
Use database constraints in addition to server validation. This public, no-login MVP is shared;
it does not promise private per-user data or production abuse protection.

## Implementation and test decisions

- Use server-rendered routes for persisted reads, client components for forms and session interaction,
  and server-only database access for all writes.
- Public mutation endpoints validate payloads and return structured field errors.
- Keep three test boundaries: pure validation, pure Leitner behavior, and application operations.
- Unit tests assert observable results from the specification, not private helpers or call counts.
- Use an isolated repository adapter for operation tests; actual Supabase and live deployment
  smoke checks remain separate and must be labelled honestly.
- Browser checks cover create deck, add card, reveal, rate, complete, reload, and narrow layout.
- Six mandatory examples: 2→3 correct; 5→5 correct; 4→1 wrong; lowest box first;
  empty front rejected; 201-character back rejected.
- Run `npm test`, typecheck, lint, and production build before submission.

## Out of scope

Login, accounts, private collections, a sharing feature, deck/card editing or deletion,
images, rich text, import/export, statistics pages, charts, streaks, reminders, scheduled reviews,
AI functionality, paid services, and keys other than Supabase.

## Delivery and success

Five tickets: create/list decks; add cards; study; polish; deploy. Deploy depends only on the deck
ticket so it can happen early. Use a real ticket branch and meaningful commit for each slice.
Deliver at least six commits, a public GitHub repository, a working Vercel URL, this PRD,
the tickets folder, real terminal screenshots of passing tests and history, and five reflection answers.
Do not mark account-dependent steps complete until the real services have been exercised.
