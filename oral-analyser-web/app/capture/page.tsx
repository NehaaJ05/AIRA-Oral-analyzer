"use client";

import { useState } from "react";
import ProtectedShell from "@/components/ProtectedShell";
import CameraCapture from "@/components/CameraCapture";
import SymptomSelector from "@/components/SymptomSelector";
import ResultBadge from "@/components/ResultBadge";
import { scoreImage } from "@/lib/inference";
import {
  generateUniquePatientId,
  generateScreeningId,
  savePatient,
  saveScreening,
} from "@/lib/storage";
import { AiResult, Screening } from "@/lib/types";

const AGE_OPTIONS = Array.from({ length: 120 }, (_, i) => i + 1);

export default function CapturePage() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [phone, setPhone] = useState("");
  const [altPhone, setAltPhone] = useState("");
  const [symptoms, setSymptoms] = useState<string[]>([]);
  const [otherSymptoms, setOtherSymptoms] = useState("");

  const [captured, setCaptured] = useState<{
    dataUrl: string;
    canvas: HTMLCanvasElement;
    quality: { sharpnessScore: number; acceptable: boolean };
  } | null>(null);
  const [aiResult, setAiResult] = useState<AiResult | null>(null);
  const [scoring, setScoring] = useState(false);
  const [scoreError, setScoreError] = useState("");
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved">("idle");
  const [savedPatientId, setSavedPatientId] = useState("");

  async function handleCapture(result: {
    dataUrl: string;
    canvas: HTMLCanvasElement;
    quality: { sharpnessScore: number; acceptable: boolean };
  }) {
    setCaptured(result);
    setAiResult(null);
    setScoreError("");
    setSaveStatus("idle");

    setScoring(true);
    try {
      const score = await scoreImage(result.canvas);
      setAiResult(score);
    } catch (err) {
      setScoreError(
        "On-device model couldn't run in this browser. The image is still saved for manual review."
      );
    } finally {
      setScoring(false);
    }
  }

  function retake() {
    setCaptured(null);
    setAiResult(null);
    setScoreError("");
    setSaveStatus("idle");
  }

  async function handleSave() {
    if (!captured || !name || !age) return;
    setSaveStatus("saving");

    const patientId = await generateUniquePatientId();
    await savePatient({
      patientId,
      name,
      age: Number(age),
      phone,
      alternatePhone: altPhone,
      createdAt: new Date().toISOString(),
      createdBy: "current-worker", // ProtectedShell has the real ashaId if you want to thread it through
    });

    const screening: Screening = {
      screeningId: generateScreeningId(),
      patientId,
      timestamp: new Date().toISOString(),
      imageDataUrl: captured.dataUrl,
      imageQuality: captured.quality,
      symptoms,
      otherSymptoms,
      aiResult,
      syncStatus: "PENDING",
      doctorNotes: "",
    };
    await saveScreening(screening);

    setSavedPatientId(patientId);
    setSaveStatus("saved");
  }

  const now = new Date();
  const dateStr = now.toLocaleDateString("en-IN");
  const timeStr = now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });

  return (
    <ProtectedShell>
      {() => (
        <div className="form-grid" style={{ alignItems: "start" }}>
          {/* LEFT: camera */}
          <div className="card">
            <h2 className="section-title">Camera preview</h2>

            {!captured && <CameraCapture onCapture={handleCapture} />}

            {captured && (
              <div>
                <img
                  src={captured.dataUrl}
                  alt="Captured"
                  style={{ width: "100%", borderRadius: 7, display: "block" }}
                />
                <div style={{ marginTop: 10, display: "flex", justifyContent: "center", gap: 10 }}>
                  <button className="btn btn-secondary" onClick={retake}>
                    Retake
                  </button>
                </div>

                <div style={{ marginTop: 14, fontSize: 13 }}>
                  <strong>Image quality:</strong>{" "}
                  {captured.quality.acceptable ? (
                    <span style={{ color: "var(--color-status-green)" }}>Sharp enough to use</span>
                  ) : (
                    <span style={{ color: "var(--color-status-red)" }}>
                      Looks blurry — a retake is recommended
                    </span>
                  )}
                </div>

                <div style={{ marginTop: 14 }}>
                  {scoring && <p style={{ fontSize: 13, color: "var(--color-muted)" }}>Running on-device screening model...</p>}
                  {aiResult && <ResultBadge result={aiResult} />}
                  {scoreError && <p style={{ fontSize: 13, color: "var(--color-status-amber)" }}>{scoreError}</p>}
                </div>
              </div>
            )}
          </div>

          {/* RIGHT: patient info */}
          <div className="card">
            <h2 className="section-title">Patient information</h2>

            <div className="form-grid" style={{ marginBottom: 12 }}>
              <div>
                <label htmlFor="patientName">Patient name</label>
                <input id="patientName" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter patient name" />
              </div>
              <div>
                <label htmlFor="patientAge">Age</label>
                <select id="patientAge" value={age} onChange={(e) => setAge(e.target.value)}>
                  <option value="">Select age</option>
                  {AGE_OPTIONS.map((a) => (
                    <option key={a} value={a}>
                      {a} years
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label>Date</label>
                <input value={dateStr} readOnly />
              </div>
              <div>
                <label>Time</label>
                <input value={timeStr} readOnly />
              </div>
              <div>
                <label htmlFor="phone">Phone number</label>
                <input id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Patient phone number" />
              </div>
              <div>
                <label htmlFor="altPhone">Alternate number</label>
                <input id="altPhone" value={altPhone} onChange={(e) => setAltPhone(e.target.value)} placeholder="Emergency contact" />
              </div>
            </div>

            <div style={{ marginBottom: 12 }}>
              <label>Symptoms (select all that apply)</label>
              <SymptomSelector selected={symptoms} onChange={setSymptoms} />
            </div>

            <div style={{ marginBottom: 12 }}>
              <label htmlFor="otherSymptoms">Any other symptoms</label>
              <textarea
                id="otherSymptoms"
                value={otherSymptoms}
                onChange={(e) => setOtherSymptoms(e.target.value)}
                placeholder="Enter anything else the patient mentions..."
              />
            </div>

            <button
              className="btn"
              style={{ width: "100%" }}
              disabled={!captured || !name || !age || saveStatus === "saving"}
              onClick={handleSave}
            >
              {saveStatus === "saving" ? "Saving..." : "Save screening"}
            </button>

            {saveStatus === "saved" && (
              <p style={{ marginTop: 10, fontSize: 13, color: "var(--color-status-green)" }}>
                Saved locally as patient {savedPatientId}. Will sync when a connection is available.
              </p>
            )}
          </div>
        </div>
      )}
    </ProtectedShell>
  );
}
