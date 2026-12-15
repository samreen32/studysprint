import { hasDatabaseConfig } from "@/lib/config";
import { SetupNotice } from "@/components/setup-notice";
import Link from "next/link";
import { loadDeck } from "@/server/page-data";
import { AddCard } from "@/components/add-card";
import { Icon } from "@/components/icons";

export const dynamic = "force-dynamic";

export default async function DeckPage({ params }: { params: Promise<{ deckId: string }> }) {
  if (!hasDatabaseConfig(process.env)) return <SetupNotice />;
  const { deck, cards } = await loadDeck((await params).deckId);
  return <>
    <Link href="/" className="back-link"><Icon name="back" size={16} />Your decks</Link>
    <section className="deck-heading"><div><h1>{deck.name}</h1><p>{cards.length} {cards.length === 1 ? "card" : "cards"} to make your own. A little progress starts here.</p></div>
      {cards.length > 0 && <Link className="button" href={`/decks/${deck.id}/study`}><Icon name="cards" size={19} />Study this deck</Link>}
    </section>
    <div className="deck-workspace">
      <section aria-labelledby="cards-title">
        <div className="section-heading"><h2 id="cards-title">In this deck <span className="count-label">{cards.length}</span></h2><span>Question, meet answer.</span></div>
        {cards.length ? <div className="card-list">{cards.map((card, index) => <article className="saved-card" key={card.id}>
          <div className="saved-card-top"><span>Card {index + 1}</span><span className="box-badge">Box {card.box}</span></div>
          <h3>{card.front}</h3><p>{card.back}</p>
        </article>)}</div> : <div className="empty-cards">
          <Icon name="cards" size={34} /><h2>A blank deck, a fresh start.</h2><p>Add your first question and answer. Your next study session starts with a single card.</p>
        </div>}
      </section>
      <AddCard deckId={deck.id} />
    </div>
  </>;
}
