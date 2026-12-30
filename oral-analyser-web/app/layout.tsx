import type { Metadata } from "next";
import Script from "next/script";
import LeafAmbience from "@/components/LeafAmbience";
import "./globals.css";

export const metadata: Metadata = {
  title: "Oral Analyser",
  description: "AI-assisted oral health screening and awareness aid",
};

// tfjs-tflite's npm package expects to run as a plain browser global
// (this is how TensorFlow's own docs load it) rather than as a bundled
// ES import — bundling it directly breaks webpack. Loading it here as a
// script tag makes window.tf / window.tflite available everywhere,
// which lib/inference.ts reads from.
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Script
          src="https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.20.0/dist/tf.min.js"
          strategy="afterInteractive"
        />
        <Script
          src="https://cdn.jsdelivr.net/npm/@tensorflow/tfjs-tflite@0.0.1-alpha.10/dist/tf-tflite.min.js"
          strategy="afterInteractive"
        />
        <LeafAmbience />
        {children}
      </body>
    </html>
  );
}
