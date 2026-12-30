"use client";

import { ORAL_SYMPTOMS } from "@/lib/symptoms";

export default function SymptomSelector({
  selected,
  onChange,
}: {
  selected: string[];
  onChange: (next: string[]) => void;
}) {
  function toggle(symptom: string) {
    if (selected.includes(symptom)) {
      onChange(selected.filter((s) => s !== symptom));
    } else {
      onChange([...selected, symptom]);
    }
  }

  return (
    <div className="chip-grid">
      {ORAL_SYMPTOMS.map((symptom) => (
        <button
          type="button"
          key={symptom}
          className={`chip ${selected.includes(symptom) ? "selected" : ""}`}
          onClick={() => toggle(symptom)}
        >
          {symptom}
        </button>
      ))}
    </div>
  );
}
