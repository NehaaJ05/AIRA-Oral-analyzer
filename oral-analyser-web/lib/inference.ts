"use client";

import { AiResult, VisualBand } from "./types";

declare global {
  interface Window {
    tf: any;
    tflite: any;
  }
}

const MODEL_URL = "/models/aira_oral_cancer.tflite";
const MODEL_VERSION = "aira_oral_v1";
const INPUT_SIZE = 224;

// Prototype thresholds — not clinically validated. Mirrors the Pi-side
// spec: >=0.80 RED, 0.50-0.79 AMBER, <0.50 GREEN.
const RED_THRESHOLD = 0.8;
const AMBER_THRESHOLD = 0.5;

let modelPromise: Promise<any> | null = null;

function waitForGlobals(timeoutMs = 15000): Promise<void> {
  return new Promise((resolve, reject) => {
    const start = Date.now();
    const check = () => {
      if (typeof window !== "undefined" && window.tf && window.tflite) {
        resolve();
        return;
      }
      if (Date.now() - start > timeoutMs) {
        reject(new Error("TensorFlow.js scripts did not load in time."));
        return;
      }
      setTimeout(check, 100);
    };
    check();
  });
}

function getModel(): Promise<any> {
  if (!modelPromise) {
    modelPromise = waitForGlobals().then(() =>
      window.tflite.loadTFLiteModel(MODEL_URL)
    );
  }
  return modelPromise;
}

export function bandFor(score: number): VisualBand {
  if (score >= RED_THRESHOLD) return "RED";
  if (score >= AMBER_THRESHOLD) return "AMBER";
  return "GREEN";
}

function signalFor(band: VisualBand): string {
  if (band === "GREEN") return "no_strong_visual_concern";
  if (band === "AMBER") return "requires_review";
  return "potentially_concerning";
}

/**
 * Runs the on-device model against a captured frame. Everything here
 * happens in-browser — no network call, so it works with no signal.
 */
export async function scoreImage(
  source: HTMLImageElement | HTMLCanvasElement
): Promise<AiResult> {
  const model = await getModel();
  const tf = window.tf;

  const input = tf.tidy(() => {
    const img = tf.browser
      .fromPixels(source)
      .resizeBilinear([INPUT_SIZE, INPUT_SIZE])
      .toFloat()
      .div(255.0);
    return img.expandDims(0);
  });

  const output = model.predict(input);
  const data = await output.data();
  tf.dispose([input, output]);

  const score = data[0];
  const band = bandFor(score);

  return {
    visualScore: score,
    visualBand: band,
    visualSignal: signalFor(band),
    modelVersion: MODEL_VERSION,
  };
}
