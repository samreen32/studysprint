import { hasDatabaseConfig } from "@/lib/config";
import { SetupNotice } from "@/components/setup-notice";
import Link from "next/link";
import { loadDeck } from "@/server/page-data";
import { StudySession } from "@/components/study-session";
import { Icon } from "@/components/icons";

export const dynamic = "force-dynamic";

export default async function StudyPage({ params }: { params: Promise<{ deckId: string }> }) {
  if (!hasDatabaseConfig(process.env)) return <SetupNotice />;
  const { deck, cards } = await loadDeck((await params).deckId);
  if (!cards.length) return <section className="message-state">
    <span className="large-icon"><Icon name="cards" size={32} /></span><h1>A first card comes first.</h1>
    <p>Add a question and answer to {deck.name}, then come back for a little practice.</p>
    <Link className="button" href={`/decks/${deck.id}#add-card`}>Add your first card</Link>
  </section>;
  return <StudySession deck={deck} cards={cards} />;
}
