# StudySprint assignment submission

[Download the submission PDF](StudySprint_Final_Submission.pdf). The name field is fillable.

| Required item | Link |
| --- | --- |
| 1. Public GitHub repository | https://github.com/samreen32/studysprint |
| 2. Live Vercel app | https://studysprint-murex.vercel.app |
| 3. PRD | [Product requirements](PRD.md) |
| 4. Tickets folder | [Five tickets and dependencies](../tickets/README.md) |
| 5. Passing npm test screenshot | [Test output](../evidence/terminal-npm-test.jpg) |
| 6. Git log screenshot, at least six commits | [Git history](../evidence/terminal-git-log.jpg) |
| 7. Five reflection answers | [Reflection](reflection.md) |

## Verified behavior

- 39 Vitest tests pass, including all six required examples.
- Typecheck, lint, and optimized production build pass.
- Complete desktop and 375px browser flows pass against the local production build.
- Live desktop and 375px smoke tests create a deck, add a card, reveal/rate it, finish, and confirm persistence.
- The public production URL is accessible without a Vercel sign-in.
- Both Supabase migrations are applied, with RLS enabled and no public table policies.
- Ticket branches are committed, merged, and pushed. Git history exceeds six commits.
- Secrets remain outside Git and client bundles; final audit is recorded with the evidence.

## Process notes to review before handing in

- This build used Codex, which the brief permits as an alternative coding tool.
- The user delegated the follow-up product decision and reflection draft. Newest-first deck order
  replaces the proposed alphabetical order; the decision and timing are recorded in `decisions.md`.
- A literal Claude command attempt was blocked by an expired Claude login. Installed recipes were
  applied with Codex; no successful Claude slash-command session is claimed.
- Vercel's GitHub app still needs repository access to enable automatic deployment on pushes.
  The public app was deployed directly through the connected Vercel account.
- The submission screenshots are real VS Code integrated-terminal captures of actual commands.
- [Original first commit verification](../evidence/terminal-first-commit-current-verification.jpg)
  was captured on 15 December 2026 by inspecting `b8fc91a`, whose reachable history contains one
  commit. It is not a screenshot captured at the moment that commit was originally created.

## Extra evidence

[Desktop study](../evidence/study-desktop.png), [375px study](../evidence/study-mobile.png),
[live collection](../evidence/collection-live.jpg), [review](review.md), [deployment](deployment.md).
