"use client";

import { Patient, Screening } from "./types";

const DB_NAME = "oral-analyser";
const DB_VERSION = 1;
const PATIENTS_STORE = "patients";
const SCREENINGS_STORE = "screenings";

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(PATIENTS_STORE)) {
        db.createObjectStore(PATIENTS_STORE, { keyPath: "patientId" });
      }
      if (!db.objectStoreNames.contains(SCREENINGS_STORE)) {
        const store = db.createObjectStore(SCREENINGS_STORE, {
          keyPath: "screeningId",
        });
        store.createIndex("patientId", "patientId", { unique: false });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function withStore<T>(
  storeName: string,
  mode: IDBTransactionMode,
  fn: (store: IDBObjectStore) => IDBRequest
): Promise<T> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, mode);
    const store = tx.objectStore(storeName);
    const req = fn(store);
    req.onsuccess = () => resolve(req.result as T);
    req.onerror = () => reject(req.error);
  });
}

// ---------- Patients ----------

/** Generates a patient ID and guarantees it doesn't already exist. */
export async function generateUniquePatientId(): Promise<string> {
  const existing = await getAllPatients();
  const existingIds = new Set(existing.map((p) => p.patientId));
  let id: string;
  do {
    const stamp = Date.now().toString(36).toUpperCase();
    const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
    id = `P-${stamp}-${rand}`;
  } while (existingIds.has(id));
  return id;
}

export async function savePatient(patient: Patient): Promise<void> {
  await withStore(PATIENTS_STORE, "readwrite", (store) => store.put(patient));
}

export async function getAllPatients(): Promise<Patient[]> {
  try {
    return await withStore<Patient[]>(PATIENTS_STORE, "readonly", (store) =>
      store.getAll()
    );
  } catch {
    return [];
  }
}

export async function getPatient(patientId: string): Promise<Patient | undefined> {
  return withStore<Patient | undefined>(PATIENTS_STORE, "readonly", (store) =>
    store.get(patientId)
  );
}

// ---------- Screenings ----------

export async function saveScreening(screening: Screening): Promise<void> {
  await withStore(SCREENINGS_STORE, "readwrite", (store) =>
    store.put(screening)
  );
}

export async function getAllScreenings(): Promise<Screening[]> {
  try {
    return await withStore<Screening[]>(SCREENINGS_STORE, "readonly", (store) =>
      store.getAll()
    );
  } catch {
    return [];
  }
}

export async function getScreeningsForPatient(
  patientId: string
): Promise<Screening[]> {
  const all = await getAllScreenings();
  return all
    .filter((s) => s.patientId === patientId)
    .sort((a, b) => a.timestamp.localeCompare(b.timestamp));
}

export function generateScreeningId(): string {
  const stamp = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `S-${stamp}-${rand}`;
}
