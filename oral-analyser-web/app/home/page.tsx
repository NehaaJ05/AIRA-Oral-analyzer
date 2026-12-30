"use client";

import ProtectedShell from "@/components/ProtectedShell";

const QUOTES = [
  "Every mouth checked today is a story caught early.",
  "A small habit of looking closely can spare a family a hard year.",
  "Noticing early is an act of care, not alarm.",
  "One screening today can quietly change a whole tomorrow.",
];

export default function HomePage() {
  const quote = QUOTES[new Date().getDate() % QUOTES.length];

  return (
    <ProtectedShell>
      {(worker) => (
        <div>
          <div
            className="card"
            style={{
              textAlign: "center",
              padding: "48px 24px",
              marginBottom: 20,
            }}
          >
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: "50%",
                background: "var(--color-header)",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 28,
                margin: "0 auto 16px",
              }}
            >
              🦷
            </div>
            <h1 style={{ color: "var(--color-header)", marginBottom: 8 }}>
              Welcome back, {worker.name.split(" ")[0]}
            </h1>
            <p style={{ color: "var(--color-muted)", fontStyle: "italic", maxWidth: 480, margin: "0 auto" }}>
              &ldquo;{quote}&rdquo;
            </p>
          </div>

          <div className="form-grid">
            <a href="/capture" className="card" style={{ textDecoration: "none", color: "inherit" }}>
              <h3 className="section-title">Start a screening</h3>
              <p style={{ color: "var(--color-muted)", fontSize: 14 }}>
                Enter patient details, capture an image, and note symptoms.
              </p>
            </a>
            <a href="/doctor" className="card" style={{ textDecoration: "none", color: "inherit" }}>
              <h3 className="section-title">Review patient history</h3>
              <p style={{ color: "var(--color-muted)", fontSize: 14 }}>
                See past screenings, trends over time, and the doctor&apos;s notes.
              </p>
            </a>
          </div>
        </div>
      )}
    </ProtectedShell>
  );
}
