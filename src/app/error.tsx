"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return <section className="message-state" role="alert">
    <h1>Let’s try that again.</h1>
    <p>We couldn’t load your study material. Check your connection and try again.</p>
    <button className="button" onClick={reset}>Try again</button>
  </section>;
}
