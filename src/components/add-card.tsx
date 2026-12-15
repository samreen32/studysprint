"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "./icons";
import type { FieldErrors } from "@/lib/types";

export function AddCard({ deckId }: { deckId: string }) {
  const router = useRouter();
  const frontField = useRef<HTMLTextAreaElement>(null);
  const [front, setFront] = useState("");
  const [back, setBack] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState("");
  const [notice, setNotice] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setPending(true); setErrors({}); setMessage(""); setNotice("");
    try {
      const response = await fetch(`/api/decks/${deckId}/cards`, {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ front, back }),
      });
      const data = await response.json();
      if (!response.ok) { setErrors(data.errors ?? {}); setMessage(data.errors ? "" : data.message); return; }
      setFront(""); setBack(""); setNotice("Card added. A little more knowledge, saved.");
      frontField.current?.focus(); router.refresh();
    } catch { setMessage("We couldn’t save your card. Check your connection and try again."); }
    finally { setPending(false); }
  }

  return <aside className="add-card-panel" id="add-card" aria-labelledby="add-card-title">
    <span className="deck-symbol"><Icon name="plus" size={22} /></span>
    <h2 id="add-card-title">Add a little knowledge.</h2>
    <p>One clear question. One memorable answer.</p>
    <form onSubmit={submit} noValidate>
      <div className="form-field">
        <label htmlFor="card-front">Front <span>The question</span></label>
        <textarea id="card-front" name="front" ref={frontField} value={front} onChange={event => setFront(event.target.value)}
          placeholder="What do you want to remember?" required aria-invalid={!!errors.front} aria-describedby="front-help front-error" />
        <div className="field-meta" id="front-help"><span>Keep it focused.</span><span>{[...front].length}/200</span></div>
        <p className="field-error" id="front-error" role="alert">{errors.front}</p>
      </div>
      <div className="form-field">
        <label htmlFor="card-back">Back <span>The answer</span></label>
        <textarea id="card-back" name="back" value={back} onChange={event => setBack(event.target.value)}
          placeholder="The answer, in your own words." required aria-invalid={!!errors.back} aria-describedby="back-help back-error" />
        <div className="field-meta" id="back-help"><span>Plain and simple works best.</span><span>{[...back].length}/200</span></div>
        <p className="field-error" id="back-error" role="alert">{errors.back}</p>
      </div>
      <p role="alert" className="form-error">{message}</p>
      <p role="status" className="success-message">{notice}</p>
      <button className="button full-width" disabled={pending}><Icon name="plus" size={18} />{pending ? "Saving…" : "Save card"}</button>
    </form>
    <p className="form-note">New cards start in box 1. Practice helps them grow.</p>
  </aside>;
}
