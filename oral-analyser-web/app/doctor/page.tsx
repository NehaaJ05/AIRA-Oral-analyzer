"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ProtectedShell from "@/components/ProtectedShell";
import { getAllPatients, getAllScreenings } from "@/lib/storage";
import { Patient, Screening } from "@/lib/types";

export default function DoctorListPage() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [screenings, setScreenings] = useState<Screening[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      setPatients(await getAllPatients());
      setScreenings(await getAllScreenings());
      setLoaded(true);
    })();
  }, []);

  function latestFor(patientId: string): Screening | undefined {
    return screenings
      .filter((s) => s.patientId === patientId)
      .sort((a, b) => b.timestamp.localeCompare(a.timestamp))[0];
  }

  return (
    <ProtectedShell>
      {() => (
        <div className="card">
          <h2 className="section-title">Patients</h2>

          {loaded && patients.length === 0 && (
            <p style={{ color: "var(--color-muted)" }}>
              No screenings saved on this device yet.
            </p>
          )}

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {patients
              .slice()
              .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
              .map((p) => {
                const latest = latestFor(p.patientId);
                const band = latest?.aiResult?.visualBand;
                const cls =
                  band === "RED" ? "badge-red" : band === "AMBER" ? "badge-amber" : band === "GREEN" ? "badge-green" : undefined;
                return (
                  <Link
                    key={p.patientId}
                    href={`/doctor/${p.patientId}`}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "12px 14px",
                      border: "1px solid #e2d6d3",
                      borderRadius: 8,
                      textDecoration: "none",
                      color: "inherit",
                    }}
                  >
                    <span>
                      <strong>{p.name}</strong>{" "}
                      <span style={{ color: "var(--color-muted)", fontSize: 13 }}>
                        {p.age}y &middot; {p.patientId}
                      </span>
                    </span>
                    {band && <span className={`badge ${cls}`}>{band}</span>}
                  </Link>
                );
              })}
          </div>
        </div>
      )}
    </ProtectedShell>
  );
}
