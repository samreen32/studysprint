# Implementation tickets

Read the [PRD](../docs/PRD.md) and [project rules](../CLAUDE.md) first.
Each ticket is one demonstrable slice, implemented on its own branch.

| # | Ticket | Blocked by | Branch | Status |
| --- | --- | --- | --- | --- |
| 1 | [Create and list decks](01-decks.md) | None | `ticket-1` | complete |
| 2 | [Add flashcards](02-cards.md) | 1 | `ticket-2` | complete |
| 3 | [Study with Leitner boxes](03-study.md) | 2 | `ticket-3` | complete |
| 4 | [Polish the complete experience](04-polish.md) | 3 | `ticket-4` | complete |
| 5 | [Deploy and prepare submission](05-deploy.md) | 1 only | `ticket-5` | live; GitHub sign-in needed for auto-deploy |

Deployment can start immediately after ticket 1. Later pushes to `main` should redeploy automatically.
The other tickets are not prerequisites for the first deployment.
