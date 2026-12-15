# StudySprint

A flashcard app: decks of cards, study mode with Leitner boxes.
The PRD and local markdown tickets are in this repository.

## Stack

Next.js (App Router, TypeScript), Tailwind, Supabase Postgres, Vitest.
Deploy to Vercel. Package manager: npm. No AI or paid APIs.

## Commands

`npm run dev` | `npm test` | `npm run lint` | `npm run build`

## Rules

- Stop the local dev server before a production build; restart it before further browser checks.
- Work on one ticket branch at a time. State the plan before coding.
- The user's current authorization governs approvals. Ask about material scope changes.
- Write a failing test before each logic change; keep the tests meaningful.
- Never delete or weaken a test to make it pass.
- Read secrets only from `process.env`. Never print or commit environment files.
- `SUPABASE_SECRET_KEY` is server-only. Never use a `NEXT_PUBLIC_` prefix for it.
- Validate all mutations on the server. Card front and back are required, at most 200 characters.
- Deck names are required, at most 80 characters. Trim text before validation and storage.
- Explain new dependencies and keep them within the approved package plan.
- Keep application files around 200 lines or fewer. Prefer readable code over abstraction.
- Missing credentials must produce an honest setup state, never fake persisted data.
- Complete a session after each initial card has been reviewed once; do not reinsert reviewed cards.

## Agent skills

### Issue tracker

Local markdown: `docs/PRD.md` and one file per ticket in `tickets/`.
See `docs/agents/issue-tracker.md`.

### Domain docs

Single context: `GLOSSARY.md`; durable decisions in `docs/decisions.md`.
See `docs/agents/domain.md`.

### Workflow

Follow the planning, TDD, and frontend design recipes described in `docs/skills.md`.
Keep a truthful record of skill installation and use; do not invent slash-command sessions.
