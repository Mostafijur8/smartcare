"use client";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <main className="error-page"><div><span className="error-code">SMARTCARE · SOMETHING WENT WRONG</span><h1>We couldn’t load this page.</h1><p>Please try again. If the problem continues, return to the homepage.</p><button className="button button-dark" type="button" onClick={() => reset()}>Try again <span aria-hidden="true">↻</span></button></div></main>;
}
