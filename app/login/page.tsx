"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { login } from "@/lib/auth";

export default function LoginPage() {
  const router = useRouter();
  const [ashaId, setAshaId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = login(ashaId.trim(), password);
    if (result.ok) {
      router.push("/home");
    } else {
      setError(result.error ?? "Could not sign in.");
    }
  }

  return (
    <div style={{ minHeight: "100vh", display: "grid", gridTemplateColumns: "1fr 1fr" }}>
      <div
        style={{
          background: "#a5717f",
          color: "#fff",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          padding: 40,
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: 30, marginBottom: 12 }}>Oral Analyser</h1>
        <p style={{ maxWidth: 320, lineHeight: 1.5 }}>
          A screening awareness tool for ASHA workers — early signs noticed
          early, screening never missed.
        </p>
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
        <form onSubmit={handleSubmit} className="card" style={{ width: 340 }}>
          <h2 className="section-title">ASHA worker sign in</h2>

          <div style={{ marginBottom: 12 }}>
            <label htmlFor="ashaId">ASHA ID</label>
            <input
              id="ashaId"
              value={ashaId}
              onChange={(e) => setAshaId(e.target.value)}
              placeholder="Enter your ASHA ID"
              required
            />
          </div>

          <div style={{ marginBottom: 12 }}>
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          {error && (
            <p style={{ color: "var(--color-status-red)", fontSize: 13 }}>{error}</p>
          )}

          <button type="submit" className="btn" style={{ width: "100%", marginTop: 8 }}>
            Sign in
          </button>

          <p style={{ fontSize: 13, marginTop: 14, textAlign: "center" }}>
            New here? <Link href="/signup">Create an account</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
