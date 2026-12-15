# Reflection

These answers describe the actual assisted build. Review them before submitting so they reflect
your own understanding. The assignment was implemented with Codex; no unperformed Claude slash-command
interview or invented personal product decision is claimed.

## 1. Which planning recommendation did you disagree with, and why?

The planning approach repeatedly paused for routine confirmations, and I asked for the assignment
to be completed using the presented MVP defaults. The recorded change concerned that workflow;
the product defaults were kept, with no separate recorded rejection of a `/grill-me` product choice.

## 2. What did you cut from scope, and why?

Login, editing/deleting, images, import/export, charts, streaks, reminders, and AI were excluded.
Keeping the app to decks, plain-text cards, and finite Leitner sessions made time for tests,
version control, and a working deployment.

## 3. Name one bug or mistake a test or git diff caught.

The box-5 test caught an initial implementation returning box 6 after a correct answer, so advancement
was capped at 5. Review also found an old-rating bug after a 1→2→1 cycle; a failing regression test
led to atomically checked review revisions.

## 4. How are CLAUDE.md rules different from a skill such as tdd?

CLAUDE.md records this project's continuing constraints, including its stack, validation limits,
and server-only secrets. A skill is a reusable procedure for doing a kind of work; TDD supplies
the red/green loop for testing observable behavior before implementation.

## 5. Why must .env.local never be committed, and where do production keys live?

The file contains the server's Supabase secret, which can bypass RLS and would remain recoverable
from Git history if committed. Locally it stays ignored; production values are stored in Vercel's
environment settings, with the server key stored as a Secret and never exposed to client components.
