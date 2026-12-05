"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "Georgia, serif", background: "#ffffff", color: "#1a1a1a" }}>
        <main id="main" style={{ maxWidth: 640, margin: "0 auto", padding: "3rem 1rem" }}>
          <p style={{ letterSpacing: "0.14em", textTransform: "uppercase", color: "#5c5c5c" }}>Sentence Rule</p>
          <h1>The page could not finish</h1>
          <hr style={{ width: 120, height: 2, background: "#c8102e", border: 0, margin: "1rem 0" }} />
          <p>The app failed before the desk could draw. Try again. This screen does not file a sentence.</p>
          <button
            type="button"
            onClick={() => reset()}
            style={{ borderRadius: 999, padding: "0.5rem 1rem", background: "#1a1a1a", color: "#ffffff", border: 0 }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
