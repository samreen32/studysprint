import type { Metadata } from "next";
import { Header } from "@/components/header";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "StudySprint | Make it stick", template: "%s | StudySprint" },
  description: "A quieter way to learn. Create flashcard decks, practice recall, and make knowledge stick.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        <main id="main" className="shell">{children}</main>
        <footer className="shell site-footer">
          <span>Small steps. Lasting knowledge.</span>
          <span>Made for a little more focus.</span>
        </footer>
      </body>
    </html>
  );
}
