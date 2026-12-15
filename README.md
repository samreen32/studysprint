# StudySprint

A small flashcard app with decks, plain-text cards, and five Leitner boxes.
Built for the Build and Ship StudySprint assignment.

## Current progress

The assignment has been reviewed. Project rules, the PRD, five tickets, skill configuration,
the initial SQL migration, and the setup guide are prepared.
Application implementation and verification have not started while the proposed test boundaries
and package plan await confirmation. Hosted deployment also needs the user's service setup.

## Start here

- [PRD](docs/PRD.md): user stories, exact behavior, data model, acceptance criteria, scope.
- [Tickets](tickets/README.md): five vertical slices and their dependencies.
- [Account setup](docs/SETUP.md): GitHub, Supabase, Vercel, and environment instructions.
- [Requirement checklist](docs/requirements.md): every grading and submission requirement.
- [Decision log](docs/decisions.md): fixed requirements, proposed defaults, pending user input.
- [Skills record](docs/skills.md): real installation and recipe evidence.
- [Project rules](CLAUDE.md): implementation and security conventions.
- [SQL migration](supabase/migrations/20261215064203_initial_schema.sql): initial tables and RLS.

## User inputs still needed

1. Empty public GitHub repository URL (`studysprint`, with no generated files).
2. Intended Supabase project URL/dashboard link and a connected integration or dashboard session.
3. Vercel account connection or dashboard access for importing the GitHub repository.
4. Confirmation of the proposed ticket, test-boundary, and dependency plan.
5. A genuine disagreement with one scope recommendation and a short reason.

Put real Supabase values only in the ignored local `.env.local` and Vercel environment settings.
Never send passwords, personal access tokens, or the server secret key in chat.

## Product scope

Create/list decks, add cards, reveal answers, and self-assess recall.
Correct moves up one box (maximum 5); incorrect resets to box 1.
Review lower boxes first, each initial card once per session.
No login, AI, editing/deleting, charts, imports, scheduled reminders, or paid APIs.

## Submission status

This is a preparation checkpoint, not a completed app or live deployment.
Passing-test screenshots, a six-commit final history screenshot, public URLs, and final reflection
will be added after implementation and real verification.
