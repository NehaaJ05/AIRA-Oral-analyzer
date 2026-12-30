// Cheap, dependency-free sharpness estimate: convert to greyscale, run a
// Laplacian kernel, and use the variance of the result as a focus proxy.
// Blurry images produce a low variance; sharp images produce a high one.
// This threshold was picked empirically for a 224x224-ish preview frame —
// tune SHARPNESS_THRESHOLD after testing with real field images.

const SHARPNESS_THRESHOLD = 60;

export function assessSharpness(canvas: HTMLCanvasElement): {
  sharpnessScore: number;
  acceptable: boolean;
} {
  const ctx = canvas.getContext("2d");
  if (!ctx) return { sharpnessScore: 0, acceptable: false };

  const { width, height } = canvas;
  const { data } = ctx.getImageData(0, 0, width, height);

  // Greyscale
  const grey = new Float32Array(width * height);
  for (let i = 0; i < width * height; i++) {
    const r = data[i * 4];
    const g = data[i * 4 + 1];
    const b = data[i * 4 + 2];
    grey[i] = 0.299 * r + 0.587 * g + 0.114 * b;
  }

  // 3x3 Laplacian, sampled on a stride so this stays fast on a Zero-2W-era
  // phone too, not just a desktop browser.
  const stride = 2;
  let sum = 0;
  let sumSq = 0;
  let count = 0;

  for (let y = 1; y < height - 1; y += stride) {
    for (let x = 1; x < width - 1; x += stride) {
      const idx = y * width + x;
      const lap =
        4 * grey[idx] -
        grey[idx - 1] -
        grey[idx + 1] -
        grey[idx - width] -
        grey[idx + width];
      sum += lap;
      sumSq += lap * lap;
      count++;
    }
  }

  const mean = sum / count;
  const variance = sumSq / count - mean * mean;

  return {
    sharpnessScore: Math.round(variance),
    acceptable: variance >= SHARPNESS_THRESHOLD,
  };
}
