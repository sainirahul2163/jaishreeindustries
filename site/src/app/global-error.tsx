"use client";

import { contact } from "@/lib/site";

/**
 * Last-resort boundary: catches failures in the root layout itself, where
 * the normal error.tsx cannot render because the layout never mounted.
 * It must therefore supply its own <html> and <body>, and cannot rely on
 * the site's CSS having loaded.
 *
 * The phone number still comes from lib/site — a plain value import costs
 * nothing here and keeps this page out of the "number changed everywhere
 * except one file" trap.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en-IN">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a0a0a",
          color: "#fff",
          fontFamily: "system-ui, sans-serif",
          padding: "2rem",
        }}
      >
        <div style={{ maxWidth: "32rem" }}>
          <p
            style={{
              color: "#e8521a",
              fontSize: "0.75rem",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              margin: 0,
            }}
          >
            Jai Shree Industries
          </p>
          <h1 style={{ fontSize: "2rem", margin: "1rem 0 0", lineHeight: 1.15 }}>
            Something went badly wrong
          </h1>
          <p style={{ color: "#a0a0a0", lineHeight: 1.7, marginTop: "1rem" }}>
            The site failed to load. Please try again, or reach us on{" "}
            <a
              href={`tel:${contact.phonePrimary}`}
              style={{ color: "#e8521a" }}
            >
              {contact.phonePrimaryDisplay}
            </a>
            .
          </p>
          {error.digest && (
            <p style={{ color: "#8a8a8a", fontSize: "0.75rem", marginTop: "1rem" }}>
              Reference: {error.digest}
            </p>
          )}
          <button
            type="button"
            onClick={reset}
            style={{
              marginTop: "2rem",
              background: "#e8521a",
              color: "#fff",
              border: 0,
              borderRadius: "999px",
              padding: "0.85rem 1.75rem",
              fontSize: "0.9rem",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
