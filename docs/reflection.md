# Reflection

Drafted from the completed work for the student to review. The follow-up design choice was
explicitly delegated to the assistant; it was not a personal answer supplied during the original interview.

## 1. Which /grill-me recommendation did you disagree with, and why?

Newest-first deck order replaced the proposed alphabetical order. This makes a recently added
study topic easier to find when returning to the collection.

## 2. What did you cut from scope, and why?

Login, editing/deleting, images, import/export, charts, streaks, reminders, and AI were excluded.
A smaller scope left time to test the study flow and deploy a working app.

## 3. Name one bug or mistake that a test or git diff caught.

The box-5 test caught a correct answer incorrectly moving a card to box 6. Capping advancement
at 5 fixed the mistake and kept the Leitner rules consistent.

## 4. What is the difference between CLAUDE.md rules and a skill like tdd?

CLAUDE.md holds ongoing project rules, such as the stack, validation limits, and server-only secrets.
A skill is a reusable method; TDD guides the cycle of a failing test, a small implementation, and a passing test.

## 5. Why must .env.local never be committed, and where do production keys live?

It contains the Supabase server secret, and committing it would expose the key through Git history.
The local file is ignored, while production values are stored in Vercel environment settings.
