"use client";

import { AshaWorker } from "./types";

const WORKERS_KEY = "oral-analyser.workers";
const SESSION_KEY = "oral-analyser.session";

// PROTOTYPE ONLY: this stores worker accounts in plaintext in the
// browser's localStorage. It exists so the demo has a working login
// screen without a backend yet. Replace with real auth against the
// AIRA backend before this touches real patient data.

function readWorkers(): AshaWorker[] {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(WORKERS_KEY);
  return raw ? JSON.parse(raw) : [];
}

function writeWorkers(workers: AshaWorker[]) {
  window.localStorage.setItem(WORKERS_KEY, JSON.stringify(workers));
}

export function signUp(worker: AshaWorker): { ok: boolean; error?: string } {
  const workers = readWorkers();
  if (workers.some((w) => w.ashaId === worker.ashaId)) {
    return { ok: false, error: "This ASHA ID is already registered." };
  }
  workers.push(worker);
  writeWorkers(workers);
  window.localStorage.setItem(SESSION_KEY, worker.ashaId);
  return { ok: true };
}

export function login(
  ashaId: string,
  password: string
): { ok: boolean; error?: string } {
  const workers = readWorkers();
  const match = workers.find((w) => w.ashaId === ashaId);
  if (!match || match.password !== password) {
    return { ok: false, error: "ASHA ID or password is incorrect." };
  }
  window.localStorage.setItem(SESSION_KEY, ashaId);
  return { ok: true };
}

export function logout() {
  window.localStorage.removeItem(SESSION_KEY);
}

export function getCurrentWorker(): AshaWorker | null {
  if (typeof window === "undefined") return null;
  const ashaId = window.localStorage.getItem(SESSION_KEY);
  if (!ashaId) return null;
  return readWorkers().find((w) => w.ashaId === ashaId) ?? null;
}
