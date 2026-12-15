# StudySprint

A calm flashcard app with decks, plain-text cards, and five Leitner boxes.

**Live app:** https://studysprint-murex.vercel.app  
**Repository:** https://github.com/samreen32/studysprint

## What works

- Create and list decks with persisted card counts.
- Add cards with server validation: required front/back, each up to 200 characters.
- Reveal answers, choose Got it or Missed it, and finish a finite session.
- Correct advances one box, capped at 5; incorrect resets to 1.
- Lower boxes appear first, with deterministic ordering inside each box.
- Save progress before advancing; reject stale review revisions.
- Use the app on desktop or a 375px phone screen.

The assignment MVP uses one shared public collection with no login. It has no AI, paid APIs,
editing/deleting, imports, charts, streaks, reminders, or calendar-based review scheduling.

## Assignment submission

See [the submission checklist](docs/SUBMISSION.md) for all seven required items.

- [Final submission PDF](docs/StudySprint_Final_Submission.pdf)
- [PRD](docs/PRD.md)
- [Five tickets](tickets/README.md)
- [Five reflection answers](docs/reflection.md)
- [Passing-test screenshot](evidence/terminal-npm-test.jpg)
- [Git-history screenshot](evidence/terminal-git-log.jpg)
- [Review and verification record](docs/review.md)
- [Deployment record](docs/deployment.md)

## Run locally

Use Node 24.15 or later within the Node 24 release line and npm.

```sh
npm ci
```

Put SUPABASE_URL and SUPABASE_SECRET_KEY into an ignored .env.local file. Apply both SQL migrations
in supabase/migrations/ in filename order for a fresh database. Both are already applied to the
connected project. Read [the setup guide](docs/SETUP.md) for exact instructions.

```sh
npm run dev
```

Open http://localhost:3000. Never put the server secret into a client component, a NEXT_PUBLIC_
variable, Git, chat, or a screenshot.

## Verify

```sh
npm test
npm run lint
npm run build
npm run typecheck
```

39 Vitest tests cover the mandatory six cases plus server operations, boundaries, and concurrency.
The production build includes TypeScript checks. Stop the dev server before a production build;
restart it before further local browser checks.

With a running app, the two browser projects verify the complete workflow at desktop and 375px:

```sh
BASE_URL=http://localhost:3000 npm run test:e2e
```

These tests use installed Google Chrome and create disposable decks prefixed E2E. Screenshots are
written to evidence/. Unit and build checks run on GitHub Actions without production credentials.

## Deployment

Next.js App Router, TypeScript, Tailwind, Supabase Postgres, Vitest, and Vercel. All database calls
use server-only modules; both tables have RLS and no public policies. Review revisions are checked
and incremented atomically.

The app is deployed directly through the connected Vercel account. Vercel's GitHub app still needs
account authorization before automatic redeployment on Git pushes can be enabled. Connect the
existing samreen32/studysprint repository in the existing Vercel project's Git settings.

## Process evidence

The assignment skills are installed in project scope. Their recipes were used with Codex; no
unperformed Claude slash-command session is claimed. See [skills](docs/skills.md),
[decisions](docs/decisions.md), and [project rules](CLAUDE.md).
