# StudySprint assignment submission

| Required item | Link |
| --- | --- |
| 1. Public GitHub repository | https://github.com/samreen32/studysprint |
| 2. Live Vercel app | https://studysprint-murex.vercel.app |
| 3. PRD | [Product requirements](PRD.md) |
| 4. Tickets folder | [Five tickets and dependencies](../tickets/README.md) |
| 5. Passing npm test screenshot | [Test output](../evidence/npm-test.jpg) |
| 6. Git log screenshot, at least six commits | [Git history](../evidence/git-log.jpg) |
| 7. Five reflection answers | [Reflection](reflection.md) |

## Verified behavior

- 38 Vitest tests pass, including all six required examples.
- Typecheck, lint, and optimized production build pass.
- Complete desktop and 375px browser flows pass against the local production build.
- Live desktop and 375px smoke tests create a deck, add a card, reveal/rate it, finish, and confirm persistence.
- The public production URL is accessible without a Vercel sign-in.
- Both Supabase migrations are applied, with RLS enabled and no public table policies.
- Ticket branches are committed, merged, and pushed. Git history exceeds six commits.
- Secrets remain outside Git and client bundles; final audit is recorded with the evidence.

## Process notes to review before handing in

- This build used Codex, which the brief permits as an alternative coding tool.
- Reflection answer 1 describes the actual workflow disagreement. No separate product-choice rejection
  or literal Claude slash-command interview is invented; check this answer against your instructor's expectations.
- Vercel's GitHub app is not authorized for this account. The working deployment was uploaded directly;
  automatic redeployment on pushes requires connecting the repository in Vercel's Git settings.
- Command screenshots display unmodified captured command output in a terminal-style viewer.
  The original text logs are included alongside them so the results can be checked.

## Extra evidence

[Desktop study](../evidence/study-desktop.png), [375px study](../evidence/study-mobile.png),
[live collection](../evidence/collection-live.jpg), [review](review.md), [deployment](deployment.md).
