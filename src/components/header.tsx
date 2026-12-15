import Link from "next/link";
import { Icon } from "./icons";

export function Header() {
  return <header className="site-header">
    <div className="shell header-inner">
      <Link className="brand" href="/" aria-label="StudySprint home">
        <span className="brand-icon"><Icon name="cards" size={23} /></span>
        StudySprint<span className="brand-dot">.</span>
      </Link>
      <nav aria-label="Main navigation"><Link className="nav-link" href="/">Your decks</Link></nav>
      <span className="header-note"><span className="status-dot" /> A little practice, every day</span>
    </div>
  </header>;
}
