# Scope and decision log

## Assignment-fixed decisions

- No login or AI; no paid services; Next.js, TypeScript, Tailwind, Supabase, Vitest, Vercel, npm.
- Decks can be created and listed; cards can be added; study uses boxes 1–5.
- Correct advances one box capped at 5; wrong resets to 1; lower boxes appear first.
- The PRD and tickets live in the repository as markdown files.
- Public database access is locked with RLS; all data access goes through the application server.

## Proposed defaults presented to the user

- Alphabetical deck order. Default retained following the user's instruction to proceed.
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

## Genuine disagreement

The user pushed back on the repeated approval pauses by asking again to complete the assignment.
Proceed with the bounded MVP and published plan. No separate product-choice disagreement was supplied;
do not invent one or claim a literal Claude slash-command interview occurred.
