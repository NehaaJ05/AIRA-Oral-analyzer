"use client";

import { useEffect, useRef, useState } from "react";
import { assessSharpness } from "@/lib/quality";

interface CaptureResult {
  dataUrl: string;
  canvas: HTMLCanvasElement;
  quality: { sharpnessScore: number; acceptable: boolean };
}

export default function CameraCapture({
  onCapture,
}: {
  onCapture: (result: CaptureResult) => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState("Starting camera...");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let stream: MediaStream | null = null;

    async function start() {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment", width: { ideal: 1280 }, height: { ideal: 960 } },
          audio: false,
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
        }
        setStatus("Camera ready");
        setReady(true);
      } catch (err) {
        setStatus(
          "Couldn't access the camera. Check browser camera permission for this site."
        );
      }
    }

    start();

    return () => {
      stream?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  function capture() {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    const quality = assessSharpness(canvas);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.9);

    onCapture({ dataUrl, canvas, quality });
  }

  return (
    <div>
      <div className="camera-frame" style={{ background: "var(--color-camera-bg)", borderRadius: 7, overflow: "hidden" }}>
        <video ref={videoRef} style={{ width: "100%", display: "block", maxHeight: 480, objectFit: "contain" }} muted playsInline />
      </div>
      <canvas ref={canvasRef} style={{ display: "none" }} />
      <div style={{ display: "flex", justifyContent: "center", marginTop: 10 }}>
        <button className="btn" disabled={!ready} onClick={capture}>
          Capture image
        </button>
      </div>
      <p style={{ textAlign: "center", fontSize: 13, color: "var(--color-muted)", marginTop: 6 }}>
        {status}
      </p>
    </div>
  );
}
