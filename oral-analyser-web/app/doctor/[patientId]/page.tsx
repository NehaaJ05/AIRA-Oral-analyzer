"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import ProtectedShell from "@/components/ProtectedShell";
import ResultBadge from "@/components/ResultBadge";
import { getPatient, getScreeningsForPatient, saveScreening } from "@/lib/storage";
import { Patient, Screening } from "@/lib/types";

export default function DoctorDetailPage() {
  const params = useParams<{ patientId: string }>();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [screenings, setScreenings] = useState<Screening[]>([]);

  async function refresh() {
    const p = await getPatient(params.patientId);
    setPatient(p ?? null);
    setScreenings(await getScreeningsForPatient(params.patientId));
  }

  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.patientId]);

  async function updateNotes(screening: Screening, notes: string) {
    const updated = { ...screening, doctorNotes: notes };
    await saveScreening(updated);
    setScreenings((prev) => prev.map((s) => (s.screeningId === screening.screeningId ? updated : s)));
  }

  if (!patient) {
    return (
      <ProtectedShell>
        {() => <p style={{ color: "var(--color-muted)" }}>Patient not found on this device.</p>}
      </ProtectedShell>
    );
  }

  return (
    <ProtectedShell>
      {() => (
        <div>
          <div className="card" style={{ marginBottom: 16 }}>
            <h2 className="section-title">{patient.name}</h2>
            <p style={{ color: "var(--color-muted)", fontSize: 14 }}>
              {patient.age} years &middot; {patient.patientId} &middot; {patient.phone || "no phone on file"}
            </p>
            <p style={{ fontSize: 13, color: "var(--color-muted)" }}>
              This report is a prototype screening aid, not a medical diagnosis. All AI outputs should be
              read alongside clinical judgement.
            </p>
          </div>

          <h3 style={{ color: "var(--color-header)" }}>Screening timeline</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 10 }}>
            {screenings.map((s) => (
              <div key={s.screeningId} className="card" style={{ display: "grid", gridTemplateColumns: "160px 1fr", gap: 16 }}>
                <img src={s.imageDataUrl} alt="Screening capture" style={{ width: "100%", borderRadius: 6, objectFit: "cover" }} />
                <div>
                  <p style={{ fontSize: 13, color: "var(--color-muted)", margin: 0 }}>
                    {new Date(s.timestamp).toLocaleString("en-IN")} &middot; {s.syncStatus}
                  </p>

                  {s.symptoms.length > 0 && (
                    <p style={{ fontSize: 14, marginTop: 6 }}>
                      <strong>Symptoms:</strong> {s.symptoms.join(", ")}
                    </p>
                  )}
                  {s.otherSymptoms && (
                    <p style={{ fontSize: 14 }}>
                      <strong>Other notes from worker:</strong> {s.otherSymptoms}
                    </p>
                  )}

                  <div style={{ marginTop: 8 }}>
                    {s.aiResult ? (
                      <ResultBadge result={s.aiResult} />
                    ) : (
                      <p style={{ fontSize: 13, color: "var(--color-muted)" }}>No AI score recorded for this image.</p>
                    )}
                  </div>

                  <div style={{ marginTop: 10 }}>
                    <label>Doctor notes</label>
                    <textarea
                      defaultValue={s.doctorNotes}
                      onBlur={(e) => updateNotes(s, e.target.value)}
                      placeholder="Add a review note for this screening..."
                    />
                  </div>
                </div>
              </div>
            ))}

            {screenings.length === 0 && (
              <p style={{ color: "var(--color-muted)" }}>No screenings recorded for this patient yet.</p>
            )}
          </div>
        </div>
      )}
    </ProtectedShell>
  );
}
