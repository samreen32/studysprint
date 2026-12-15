"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "./icons";

export function CreateDeck({ tile = false }: { tile?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const name = new FormData(form).get("name");
    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/decks", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name }),
      });
      const data = await response.json();
      if (!response.ok) { setError(data.errors?.name ?? data.message); return; }
      form.reset();
      dialog.current?.close();
      router.refresh();
    } catch { setError("We couldn’t save your deck. Check your connection and try again."); }
    finally { setPending(false); }
  }

  return <>
    <button className={tile ? "deck-tile new-tile" : "button"} onClick={() => { setError(""); dialog.current?.showModal(); }}>
      <Icon name="plus" size={tile ? 26 : 18} /> {tile ? "Create another deck" : "Create a deck"}
    </button>
    <dialog ref={dialog} className="modal" aria-labelledby={tile ? "new-deck-tile-title" : "new-deck-title"}
      onCancel={event => { if (pending) event.preventDefault(); }}>
      <button className="modal-close" aria-label="Close new deck" disabled={pending} onClick={() => dialog.current?.close()}><Icon name="close" /></button>
      <h2 id={tile ? "new-deck-tile-title" : "new-deck-title"}>A fresh place to learn.</h2>
      <p>Give your deck a name. You can add your cards next.</p>
      <form onSubmit={submit} noValidate>
        <div className="form-field">
          <label htmlFor={tile ? "deck-name-tile" : "deck-name"}>Deck name</label>
          <input id={tile ? "deck-name-tile" : "deck-name"} name="name" placeholder="e.g. Biology fundamentals"
            autoFocus autoComplete="off" aria-invalid={!!error} aria-describedby={error ? (tile ? "deck-error-tile" : "deck-error") : undefined} />
          <p className="field-meta">Up to 80 characters. Keep it simple.</p>
          <p className="field-error" id={tile ? "deck-error-tile" : "deck-error"} role="alert">{error}</p>
        </div>
        <div className="form-actions">
          <button type="button" className="button subtle" disabled={pending} onClick={() => dialog.current?.close()}>Cancel</button>
          <button className="button" disabled={pending}>{pending ? "Creating…" : "Create deck"}<Icon name="plus" size={17} /></button>
        </div>
      </form>
    </dialog>
  </>;
}
