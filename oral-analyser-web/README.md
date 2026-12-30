# Oral Analyser — Web (ASHA worker app)

A Vercel-hosted, offline-capable companion to the AIRA screening system.
Camera capture, symptom logging, and the RED/AMBER/GREEN AI score all run
**on the ASHA worker's own device, in the browser** — nothing needs a
server round-trip to work, which matters for low/no-connectivity areas.

Builds clean (`npx next build` verified) — 10 routes, no errors.

## Architecture

```
Browser camera (getUserMedia)
        │
        ▼
  Captured frame (canvas)
        │
   ┌────┴────┐
   ▼         ▼
Quality    On-device TFLite
check      (aira_oral_cancer.tflite,
(blur       224x224 RGB → sigmoid)
detection)      │
   │            ▼
   │      RED / AMBER / GREEN
   └───────────┬─────────────┘
               ▼
      IndexedDB (local, offline)
               │
               ▼
   [future] sync to AIRA backend
```

The model loads via a `<script>` tag (see `app/layout.tsx`) rather than
an npm import — `@tensorflow/tfjs-tflite`'s npm package expects to run as
a plain browser global (this is genuinely how TensorFlow's own docs say
to use it), and bundling it directly breaks webpack. If you ever see a
"TensorFlow.js scripts did not load in time" error, it means the device
was offline on **first load** before the scripts were cached — after
that first load a browser will typically have them cached.

## What's real vs. prototype right now

**Working:**
- Camera capture with live preview
- Blur/quality check (Laplacian-variance based) with a retake prompt
- On-device TFLite scoring using your uploaded model, exact thresholds
  from spec (≥0.80 RED, 0.50–0.79 AMBER, <0.50 GREEN), sensitive
  non-diagnostic wording for each band
- Patient creation with a guaranteed-unique ID, symptom multiselect +
  free-text notes, offline save to IndexedDB
- Doctor view: patient list, per-patient longitudinal timeline with
  editable notes
- Nearest-facilities view (radial line-and-dot visual)
- ASHA worker signup/login

**Prototype-only, needs real backing before field use:**
- **Auth** — accounts live in `localStorage`, plaintext. Fine for a
  hackathon demo, not fine for real patient data. Swap `lib/auth.ts` for
  real auth against the AIRA backend.
- **Sync** — screenings are stamped `PENDING` and never leave the
  device yet. That's intentionally your teammate's part (the offline
  queue + sync-on-reconnect work in the doc you shared).
- **Hospitals** — `lib/hospitals.ts` is mock data. Swap for a real
  facility lookup once you have geolocation + an API.
- **Existing-patient lookup** — capture always creates a new patient
  record. Add a search/select-existing step if repeat visits matter for
  your demo.

## Local setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`, allow camera access, sign up as a worker.

## Deploying to Vercel

```bash
npm install -g vercel   # once
vercel                  # from this folder, follow the prompts
```

Or connect the repo at vercel.com and it'll auto-detect Next.js — no
extra config needed. The model file sits in `public/models/`, so it
deploys automatically with everything else.

**Note on HTTPS:** browsers only allow camera access (`getUserMedia`) on
HTTPS or `localhost`. Vercel serves everything over HTTPS by default, so
this isn't a problem once deployed — it only matters if you test on a
plain `http://` LAN address.

## Files that matter most

- `lib/inference.ts` — model loading + scoring
- `lib/quality.ts` — blur detection
- `lib/storage.ts` — IndexedDB, unique patient ID generation
- `app/capture/page.tsx` — the main screening flow
- `app/doctor/[patientId]/page.tsx` — longitudinal report view
