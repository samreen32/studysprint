# Domain glossary

| Term | Meaning |
| --- | --- |
| Deck | A named collection of flashcards. |
| Card | A plain-text question (front), answer (back), and box from 1 to 5. |
| Box | A card's confidence level. Lower boxes are reviewed first. |
| Got it | A correct self-assessment: advance one box, capped at 5. |
| Missed it | An incorrect self-assessment: reset to box 1. |
| Session | A snapshot of one deck's cards, each reviewed at most once. |
| Review revision | A number incremented on every saved rating; an atomic match rejects old session snapshots. |
| Reveal | Turn a question over to see its answer before rating it. |

This MVP prioritizes lower boxes. It does not implement calendar-based review intervals.
