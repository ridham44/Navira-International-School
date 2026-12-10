"use client";

import * as Sentry from "@sentry/nextjs";
import { useEffect } from "react";

/** Last-resort error boundary (replaces the root layout when it fails). */
export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <html lang="en-IN">
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif", background: "#F8FAFD", color: "#071B3A" }}>
        <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 24, textAlign: "center" }}>
          <div>
            <h1 style={{ fontSize: 40, margin: 0 }}>Something went wrong.</h1>
            <p style={{ color: "#5B6B84", maxWidth: 420, margin: "16px auto 32px" }}>
              Navira International School&apos;s website hit an unexpected problem. Please try again.
            </p>
            <button
              type="button"
              onClick={reset}
              style={{ background: "#071B3A", color: "#F8FAFD", border: 0, borderRadius: 999, padding: "14px 28px", fontSize: 16, cursor: "pointer" }}
            >
              Try again
            </button>
          </div>
        </main>
      </body>
    </html>
  );
}
