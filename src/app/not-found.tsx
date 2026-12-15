import Link from "next/link";
import { Icon } from "@/components/icons";

export default function NotFound() {
  return <section className="message-state">
    <span className="large-icon"><Icon name="cards" size={32} /></span>
    <h1>This deck isn’t here.</h1>
    <p>The link may be incomplete, or the deck may no longer be available.</p>
    <Link className="button" href="/">Back to your decks</Link>
  </section>;
}
