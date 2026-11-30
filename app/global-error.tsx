"use client";

export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          fontFamily: "system-ui, sans-serif",
          background: "#f4f3f9",
          color: "#1c1830"
        }}
      >
        <div style={{ textAlign: "center", padding: "2rem" }}>
          <h1 style={{ fontSize: "1.25rem", margin: "0 0 0.5rem" }}>Merchant Snapshot hit an error</h1>
          <p style={{ color: "#6b6680", margin: "0 0 1.25rem" }}>Please try again.</p>
          <button
            type="button"
            onClick={reset}
            style={{
              height: 38,
              padding: "0 1rem",
              border: "none",
              borderRadius: 10,
              background: "#6246ea",
              color: "#fff",
              fontWeight: 600,
              cursor: "pointer"
            }}
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
