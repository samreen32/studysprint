import { hasDatabaseConfig } from "@/lib/config";
import { SetupNotice } from "@/components/setup-notice";
import { CreateDeck } from "@/components/create-deck";
import { PaperScene } from "@/components/paper-scene";
import { Icon } from "@/components/icons";
import { getDecks } from "@/lib/studysprint";
import { repository } from "@/server/repository";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function Home() {
  if (!hasDatabaseConfig(process.env)) return <SetupNotice />;
  const decks = await getDecks(repository);
  return <>
    <section className="hero">
      <div><h1>A little practice.<br />A lot more clarity.</h1>
        <p>Turn what you’re learning into what you know. Make a deck, take a breath, and start with one card.</p>
        <CreateDeck />
      </div>
      <PaperScene />
    </section>
    <section aria-labelledby="collection-title">
      <div className="section-heading"><h2 id="collection-title">Your decks <span className="count-label">{decks.length} {decks.length === 1 ? "deck" : "decks"}</span></h2><span>A space for everything you’re learning</span></div>
      {decks.length ? <div className="deck-grid">
        {decks.map(deck => <Link className="deck-tile" key={deck.id} href={`/decks/${deck.id}`}>
          <span className="deck-symbol"><Icon name="cards" size={24} /></span>
          <h3>{deck.name}</h3><p>{deck.card_count} {deck.card_count === 1 ? "card" : "cards"}</p>
          <div className="tile-bottom"><span>{deck.card_count ? "Open deck" : "Add your first card"}</span><Icon name="arrow" size={17} /></div>
        </Link>)}<CreateDeck tile />
      </div> : <div className="empty-collection">
        <div><h3>Big ideas start with a small deck.</h3><p>Your collection is ready for its first topic. Create a deck above, then fill it with questions worth remembering.</p></div>
        <div className="how-list">{[
          ["Make a deck", "Choose a topic you want to get better at."],
          ["Add your cards", "A question on the front. An answer on the back."],
          ["Find your rhythm", "Practice recall, then tell us how it went."],
        ].map(([title, body], index) => <div className="how-step" key={title}><span className="step-number">{index + 1}</span><div><strong>{title}</strong><p>{body}</p></div></div>)}</div>
      </div>}
      <p className="tip"><Icon name="turn" size={15} /> The cards you find tricky come first. The ones you know move up a box.</p>
    </section>
  </>;
}
