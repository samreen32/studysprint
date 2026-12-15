# 05: Deploy early and prepare the submission

**Status:** planned
**Blocked by:** 01: Create and list decks only.
**Branch:** `ticket-5`
**Spec:** [StudySprint PRD](../docs/PRD.md)

## What to build

An instructor can open a public Vercel URL, use the app with real Supabase data,
and inspect the complete engineering process in GitHub.

## Acceptance criteria

- [ ] The user's empty public GitHub repository is connected and `main` is pushed.
- [ ] Supabase migration is applied and RLS status is verified.
- [ ] Local and Vercel server environments contain the two required values.
- [ ] No environment file or real key appears in any commit.
- [ ] Vercel imports the GitHub repository and automatically deploys `main`.
- [ ] The first deployment works after ticket 1; later pushes redeploy.
- [ ] Final live smoke test creates a deck, adds a card, reveals/rates it, and confirms persistence.
- [ ] The repository contains at least six meaningful commits and ticket branches were used.
- [ ] Actual screenshots show `npm test` passing and `git log --oneline`.
- [ ] All five reflection questions are answered, including the user's genuine disagreement.
- [ ] Submission links are recorded; the local tree is clean and synchronized.

## Plan

1. Prepare exact account/setup instructions and a safe local environment file.
2. Apply migration through the connected project or the user's SQL editor.
3. Push the initial working slice and import it into Vercel with server-only environment variables.
4. Finish remaining feature pushes, then exercise the public production site.
5. Capture evidence and finalize the reflection and submission checklist.

## External dependencies

User-created GitHub repo URL, access to the intended Supabase project, and access to the intended
Vercel project. Secret values go into ignored local files or provider settings, never chat.

## Evidence

To be recorded after real deployment and verification. Do not treat a local build as a live deployment.
