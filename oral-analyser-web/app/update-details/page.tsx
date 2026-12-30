"use client";

import ProtectedShell from "@/components/ProtectedShell";

export default function UpdateDetailsPage() {
  return (
    <ProtectedShell>
      {() => (
        <div className="card" style={{ textAlign: "center", padding: 40 }}>
          <h2 className="section-title">Update details</h2>
          <p style={{ color: "var(--color-muted)" }}>
            On hold for now. Screenings already save offline on this device —
            this page will let you edit a record and push corrections once
            sync with the AIRA backend is built.
          </p>
        </div>
      )}
    </ProtectedShell>
  );
}
