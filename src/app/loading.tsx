export default function Loading() {
  return <section className="message-state" aria-busy="true" aria-live="polite">
    <span className="loading-mark" /><p>Getting your cards ready…</p>
  </section>;
}
