export type VisualBand = "RED" | "AMBER" | "GREEN";

export interface AshaWorker {
  ashaId: string;
  name: string;
  phone: string;
  email: string;
  // NOTE: prototype-only. Plaintext local storage is not how this should
  // work once the real AIRA backend exists — this exists so the demo has
  // a working login without needing a server yet.
  password: string;
}

export interface SymptomEntry {
  patientId: string;
  timestamp: string;
  selected: string[];
  notes: string;
}

export interface AiResult {
  visualScore: number;
  visualBand: VisualBand;
  visualSignal: string;
  modelVersion: string;
}

export interface Screening {
  screeningId: string;
  patientId: string;
  timestamp: string;
  imageDataUrl: string;
  imageQuality: {
    sharpnessScore: number;
    acceptable: boolean;
  };
  symptoms: string[];
  otherSymptoms: string;
  aiResult: AiResult | null;
  syncStatus: "PENDING" | "SYNCED";
  doctorNotes: string;
}

export interface Patient {
  patientId: string;
  name: string;
  age: number;
  phone: string;
  alternatePhone: string;
  createdAt: string;
  createdBy: string; // ashaId
}
