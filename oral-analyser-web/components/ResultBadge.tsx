"use client";

import { AiResult } from "@/lib/types";

const MESSAGES: Record<AiResult["visualBand"], string> = {
  GREEN:
    "No strong visual concern noted from this image. Continue routine checkups.",
  AMBER:
    "Some features in this image are worth a closer look. A dental or medical review is recommended when possible.",
  RED: "This image shows features worth having checked soon. Please encourage a visit to a doctor or dentist for a proper evaluation.",
};

export default function ResultBadge({ result }: { result: AiResult }) {
  const cls =
    result.visualBand === "RED"
      ? "badge-red"
      : result.visualBand === "AMBER"
      ? "badge-amber"
      : "badge-green";

  return (
    <div>
      <span className={`badge ${cls}`}>{result.visualBand}</span>
      <p style={{ marginTop: 8, fontSize: 14, color: "var(--color-text)" }}>
        {MESSAGES[result.visualBand]}
      </p>
      <p style={{ fontSize: 12, color: "var(--color-muted)", marginTop: 4 }}>
        Screening aid only — not a diagnosis. Model {result.modelVersion}, confidence {result.visualScore.toFixed(2)}.
      </p>
    </div>
  );
}
