# AIRA — Oral Analyser (ASHA Worker Web App)

An offline-oriented web companion for the AIRA oral-health screening prototype, designed to support ASHA workers with image capture, symptom recording, and experimental on-device image classification.

The application performs image-quality checks and model inference in the browser. Patient records and screening results are stored locally using IndexedDB, allowing the core workflow to operate without a continuous backend connection after the application assets and model have been loaded.

> **Important:** AIRA is an experimental screening-support prototype. Its model, classification thresholds, and risk indicators have not been clinically validated. Outputs are not medical diagnoses and must not replace examination by a qualified healthcare professional.

## Architecture

```text
Browser camera (getUserMedia)
        |
        v
Captured frame (canvas)
        |
   +----+----+
   |         |
   v         v
Image      On-device TFLite
quality    (aira_oral_cancer.tflite)
check           |
   |            v
   |       RED / AMBER / GREEN
   +-------+----+
           |
           v
    IndexedDB (local storage)
           |
           v
    [Planned] Backend sync
```

## Features

### Implemented

- Camera capture with live preview.
- Image blur/quality assessment using Laplacian variance.
- On-device TensorFlow Lite inference using the AIRA classification model.
- Prototype RED / AMBER / GREEN classification bands:
  - RED: score ≥ 0.80
  - AMBER: score ≥ 0.50 and < 0.80
  - GREEN: score < 0.50
- Patient creation with unique identifiers.
- Symptom selection and free-text notes.
- Local offline storage using IndexedDB.
- Doctor-facing patient list and longitudinal screening timeline.
- Editable patient notes.
- Nearest-facilities visualisation.
- ASHA worker signup and login.

### Prototype limitations and pending work

| Component | Current status |
|---|---|
| Authentication | LocalStorage-based prototype; plaintext credentials |
| Patient storage | IndexedDB; local device storage |
| Backend synchronisation | Not implemented |
| Hospital information | Mock facility data |
| Existing-patient lookup | Not implemented in the base version |
| Clinical validation | Not performed |

These components require further development before any real-world deployment involving patient data.

## Machine Learning

The application uses the `aira_oral_cancer.tflite` model for browser-based image classification.

The inference pipeline expects a 224 × 224 RGB image and produces a sigmoid output used by the application's prototype classification logic.

The model output and RED / AMBER / GREEN thresholds are experimental. They should not be interpreted as a clinically established measure of oral cancer risk.

## Technology Stack

- **Frontend:** Next.js, React, TypeScript
- **Machine Learning:** TensorFlow.js and TensorFlow Lite
- **Image processing:** Browser Canvas API
- **Camera:** MediaDevices API (`getUserMedia`)
- **Local storage:** IndexedDB and LocalStorage
- **Deployment:** Vercel

## Local Setup

### Prerequisites

- Node.js and npm
- A modern browser
- Camera access for image capture

### Installation

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser and allow camera access.

For a reproducible installation, use `npm ci` when the committed lockfile is available and consistent with `package.json`.

## Deployment

The application can be deployed using Vercel.

```bash
npm install -g vercel
vercel
```

Alternatively, connect the GitHub repository to Vercel and configure it as a Next.js project.

Camera access requires HTTPS or localhost. Vercel provides HTTPS by default.

## Offline Behaviour

The screening workflow uses browser-side inference and IndexedDB storage, reducing dependence on a continuous network connection.

However, the initial application load requires the relevant application assets, TensorFlow.js scripts, and model to be available. Reliable first-load offline operation requires an appropriate caching or service-worker strategy.

Screening records currently remain on the device. Automatic backend synchronisation has not yet been implemented.

## Important Files

| File | Purpose |
|---|---|
| `lib/inference.ts` | Model loading and image scoring |
| `lib/quality.ts` | Image-quality and blur checks |
| `lib/storage.ts` | IndexedDB storage and patient IDs |
| `app/capture/page.tsx` | Main screening workflow |
| `app/doctor/[patientId]/page.tsx` | Patient timeline and report view |
| `public/models/aira_oral_cancer.tflite` | TFLite classification model |

## Privacy and Safety

- Patient information is currently stored locally in the browser.
- Authentication uses a prototype LocalStorage implementation and is not suitable for protecting real patient accounts.
- Local browser storage should not be treated as encrypted or secure medical-record storage.
- Do not use real patient information in public demonstrations or deployments without appropriate security, consent, and data-protection safeguards.
- Model outputs are experimental and must not be used to make clinical decisions.

## Project Status

AIRA is an evolving prototype combining machine learning-based oral image classification with a browser-based screening and patient-record workflow.

Future development includes secure authentication, backend synchronisation, real facility data, improved patient lookup, Raspberry Pi camera integration, and further model evaluation.

