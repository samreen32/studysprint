# Skills and process evidence

## Coding environment

The assignment permits Claude Code or another coding tool. This implementation is being built
with Codex. Claude Code is also available locally. Actual recipe use is recorded below;
this document does not claim that a Claude slash command ran when it did not.

## Recipes

- Matt Pocock's `grill-me` / `grilling`: used to identify scope choices and request a real user disagreement.
- `setup-matt-pocock-skills`: local markdown tracker and a single domain glossary.
- `to-spec`: PRD with user stories, data model, exact study rules, acceptance criteria, and exclusions.
- `to-tickets`: five individually verifiable tickets with dependencies.
- `tdd`: behavioral tests at agreed boundaries, one red/green slice at a time.
- Anthropic's `frontend-design`: off-white interface, one accent, readable card, mobile support.

Sources: [Matt Pocock skills](https://github.com/mattpocock/skills),
[Anthropic frontend-design](https://github.com/anthropics/claude-code/tree/main/plugins/frontend-design).

## Current record

- Node, npm, Git, and Claude Code versions checked locally.
- GitHub CLI authentication checked without revealing credentials.
- Upstream Matt Pocock recipes read from a checkout of the public repository.
- `mattpocock-skills@claude-plugins-official` 1.3.1 installed and enabled in project scope.
- `frontend-design@claude-plugins-official` 1.1.1 installed and enabled in project scope.
- `.claude/settings.json` records both project plugin selections.
- Test boundaries and ticket plan presented; the user instructed completion with the proposed defaults.
- Scope questions presented; the user asked to stop pausing and complete the assignment.
- Actual red/green cycles observed for deck/card validation, Leitner movement/order, and review concurrency.
- Standards and Spec reviews completed by independent reviewers; findings fixed and re-reviewed.
- See docs/review.md and docs/reflection.md for evidence and the limits of the recorded interview.

The assignment's per-step prompts are source instructions. The user's current request authorizes
completion of the assignment; no unperformed interaction or personal reflection is fabricated.

## Follow-up completion, 15 December 2026

The actual `/mattpocock-skills:grill-me` CLI attempt returned HTTP 401 because the saved
Claude OAuth token had expired. Reauthentication is required for a literal Claude slash-command
session. Plugin installation and the Codex recipe workflow are verified separately.

The user then delegated the product choice and requested a concise PDF. The assistant chose
newest-first over alphabetical deck order, observed two failing order tests, implemented the change,
and reran the full suite: 39 tests passed. Real integrated-terminal screenshots replace the earlier
terminal-style viewer images as the primary submission evidence.
