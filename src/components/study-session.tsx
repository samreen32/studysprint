"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { Card, Deck } from "@/lib/types";
import { studyOrder } from "@/lib/leitner";
import { Icon } from "./icons";

export function StudySession({ deck, cards }: { deck: Deck; cards: Card[] }) {
  const [queue] = useState(() => studyOrder(cards));
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [stale, setStale] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const saving = useRef(false);
  const revealButton = useRef<HTMLButtonElement>(null);
  const card = queue[index];

  async function rate(correct: boolean) {
    if (!revealed || saving.current || !card || stale) return;
    saving.current = true; setPending(true); setError("");
    try {
      const response = await fetch(`/api/decks/${deck.id}/cards/${card.id}/review`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ correct, expectedBox: card.box, expectedRevision: card.revision }),
      });
      const data = await response.json();
      if (!response.ok) { setError(data.message); setStale(response.status === 409); return; }
      if (correct) setCorrectCount(count => count + 1);
      setIndex(current => current + 1); setRevealed(false);
      requestAnimationFrame(() => revealButton.current?.focus());
    } catch { setError("Your progress wasn’t saved. Check your connection, then try this card again."); }
    finally { setPending(false); saving.current = false; }
  }

  if (!card) return <section className="message-state session-complete" aria-live="polite">
    <span className="completion-mark"><Icon name="check" size={37} /></span>
    <p className="session-deck-name">{deck.name}</p>
    <h1>A little wiser already.</h1>
    <p>You reviewed {queue.length} {queue.length === 1 ? "card" : "cards"}. {correctCount} got it, {queue.length - correctCount} to practice again.<br />Your progress is saved. Come back when you’re ready.</p>
    <div className="completion-actions"><Link href={`/decks/${deck.id}`} className="button">Back to deck</Link>
      <button className="button secondary" onClick={() => window.location.reload()}><Icon name="turn" size={17} />Study again</button></div>
  </section>;

  return <section className="study-space">
    <div className="study-topline"><Link className="back-link" href={`/decks/${deck.id}`}><Icon name="back" size={16} />Back to deck</Link><span>One card at a time.</span></div>
    <div className="study-heading"><p>{deck.name}</p><h1>A little focus goes a long way.</h1></div>
    <div className="study-progress"><span>Card {index + 1} of {queue.length}</span><span>{index} reviewed</span></div>
    <progress value={index} max={queue.length} aria-label="Cards reviewed" />
    <div className={`flashcard${revealed ? " is-flipped" : ""}`} aria-live="polite">
      <div className="flip-inner">
        <article className="card-face" aria-hidden={revealed}>
          <div className="face-meta"><span>Question</span><span className="box-badge">Box {card.box}</span></div>
          <p className="study-question">{card.front}</p>
          <span className="face-hint">Take a moment. What comes to mind?</span>
        </article>
        <article className="card-face card-answer" aria-hidden={!revealed}>
          <div className="face-meta"><span>Answer</span><span className="box-badge">Box {card.box}</span></div>
          <p className="study-question">{card.back}</p>
          <span className="face-hint">No pressure. Learning takes practice.</span>
        </article>
      </div>
    </div>
    <div className="study-controls">
      {!revealed ? <><button className="button reveal-button" ref={revealButton} onClick={() => setRevealed(true)}><Icon name="turn" size={18} />Reveal answer</button><p>Try to recall the answer before you flip.</p></> : <>
        <p className="rating-prompt">How did that feel?</p>
        <div className="rating-buttons"><button className="button secondary" disabled={pending || stale} onClick={() => rate(false)}><Icon name="close" size={19} />Missed it</button>
          <button className="button" disabled={pending || stale} onClick={() => rate(true)}><Icon name="check" size={20} />Got it</button></div>
        <p>{pending ? "Saving your progress…" : "Got it moves up a box. Missed it returns to box 1."}</p>
      </>}
      <p className="form-error" role="alert">{error}</p>
      {stale && <button className="button secondary" onClick={() => window.location.reload()}>Reload session</button>}
    </div>
  </section>;
}
