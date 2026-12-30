"use client";

import ProtectedShell from "@/components/ProtectedShell";
import { NEARBY_HOSPITALS } from "@/lib/hospitals";

const CENTER = { x: 260, y: 260 };
const MAX_RADIUS = 210;

const AVAILABILITY_COLOR: Record<string, string> = {
  "Open now": "var(--color-status-green)",
  "Limited today": "var(--color-status-amber)",
  "Referral only": "var(--color-status-red)",
};

export default function HospitalsPage() {
  const maxDistance = Math.max(...NEARBY_HOSPITALS.map((h) => h.distanceKm));

  const points = NEARBY_HOSPITALS.map((h, i) => {
    const angle = (i / NEARBY_HOSPITALS.length) * Math.PI * 2 - Math.PI / 2;
    const radius = 60 + (h.distanceKm / maxDistance) * (MAX_RADIUS - 60);
    const x = CENTER.x + radius * Math.cos(angle);
    const y = CENTER.y + radius * Math.sin(angle);
    return { ...h, x, y };
  });

  return (
    <ProtectedShell>
      {() => (
        <div className="card">
          <h2 className="section-title">Nearest facilities</h2>
          <p style={{ color: "var(--color-muted)", fontSize: 13, marginBottom: 16 }}>
            Distances are approximate and centred on your current location. Line length reflects
            relative distance, not driving time.
          </p>

          <svg viewBox="0 0 520 520" style={{ width: "100%", maxWidth: 520, display: "block", margin: "0 auto" }}>
            {points.map((p) => (
              <line key={p.name} x1={CENTER.x} y1={CENTER.y} x2={p.x} y2={p.y} stroke="#d7c8c4" strokeWidth={2} />
            ))}

            <circle cx={CENTER.x} cy={CENTER.y} r={14} fill="var(--color-header)" />
            <text x={CENTER.x} y={CENTER.y + 32} textAnchor="middle" fontSize={13} fill="var(--color-header)" fontWeight={700}>
              You are here
            </text>

            {points.map((p) => (
              <g key={p.name}>
                <circle cx={p.x} cy={p.y} r={9} fill={AVAILABILITY_COLOR[p.availability]} />
                <text x={p.x} y={p.y - 14} textAnchor="middle" fontSize={11} fontWeight={700} fill="var(--color-text)">
                  {p.distanceKm} km
                </text>
              </g>
            ))}
          </svg>

          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 20 }}>
            {NEARBY_HOSPITALS.map((h) => (
              <div
                key={h.name}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "10px 14px",
                  border: "1px solid #e2d6d3",
                  borderRadius: 8,
                }}
              >
                <span>
                  <strong>{h.name}</strong>{" "}
                  <span style={{ color: "var(--color-muted)", fontSize: 13 }}>
                    {h.type} &middot; {h.distanceKm} km
                  </span>
                </span>
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: AVAILABILITY_COLOR[h.availability],
                  }}
                >
                  {h.availability}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </ProtectedShell>
  );
}
