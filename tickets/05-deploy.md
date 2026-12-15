# 05: Deploy early and prepare the submission

**Status:** live and verified; GitHub app connection awaits browser sign-in
**Blocked by:** 01: Create and list decks only.
**Branch:** `ticket-5`
**Spec:** [StudySprint PRD](../docs/PRD.md)

## What to build

An instructor can open a public Vercel URL, use the app with real Supabase data,
and inspect the complete engineering process in GitHub.

## Acceptance criteria

- [x] The user's empty public GitHub repository is connected and `main` is pushed.
- [x] Supabase migration is applied and RLS status is verified.
- [x] Local and Vercel server environments contain the two required values.
- [x] No environment file or real key appears in any commit.
- [ ] Vercel imports the GitHub repository and automatically deploys `main`.
- [x] The first deployment works after ticket 1; later pushes redeploy.
- [x] Final live smoke test creates a deck, adds a card, reveals/rates it, and confirms persistence.
- [x] The repository contains at least six meaningful commits and ticket branches were used.
- [x] Actual screenshots show `npm test` passing and `git log --oneline`.
- [x] All five reflection questions are answered, including the user's genuine disagreement.
- [x] Submission links are recorded; the local tree is clean and synchronized.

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

Production is READY at https://studysprint-murex.vercel.app.
Both live browser projects passed in separate runs; 38 tests and local build checks pass.
Both SQL migrations and server environment variables are configured.
The user authorized Vercel access to only samreen32/studysprint.
The connection page requires a GitHub browser sign-in; the existing deployment is working.
