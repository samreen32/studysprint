# Scope and decision log

## Assignment-fixed decisions

- No login or AI; no paid services; Next.js, TypeScript, Tailwind, Supabase, Vitest, Vercel, npm.
- Decks can be created and listed; cards can be added; study uses boxes 1–5.
- Correct advances one box capped at 5; wrong resets to 1; lower boxes appear first.
- The PRD and tickets live in the repository as markdown files.
- Public database access is locked with RLS; all data access goes through the application server.

## Proposed defaults presented to the user

- Alphabetical deck order was the initial proposal; a later delegated decision changes it to newest-first.
- One shared public collection because the assignment explicitly excludes login.
- A finite session reviews each initial card once. Review again to practice it another time.
- Within a box, use oldest-created first and ID as the final tie-breaker.
- Plain text, trimmed validation, duplicates allowed, no editing or deleting.
- Do not add chart pages, reminders, imports, or scheduled review intervals.

## Proposed test and delivery plan

- Pure validation functions catch blank and oversized fields; they do not prove database connectivity.
- Pure Leitner functions catch movement/order/session rules; they do not prove browser behavior.
- Application operation tests catch invalid requests and save/review behavior; isolated adapters
  do not prove hosted database permissions or live environment configuration.
- Browser and live smoke checks close those gaps.
- Ticket dependencies: 1→2→3→4; deployment is blocked only by 1.
- The user asked to complete the assignment after the full plan and package list were presented.
  Proceed with that plan and its defaults; do not repeat routine approval pauses.

## Follow-up decision, 15 December 2026

The user explicitly asked the assistant to choose the recommendation to reject and draft concise
reflection answers. The assistant chose newest-first deck order over the earlier alphabetical
recommendation because recently added topics are easier to find. This is a delegated design decision,
not a claim that the student personally supplied a disagreement during the original planning stage.

Two behavioral tests failed against alphabetical ordering, then passed after sorting by creation time
descending and ID ascending. All other study and validation rules remain as specified.
