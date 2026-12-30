"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signUp } from "@/lib/auth";

export default function SignupPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    ashaId: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");

  function update(field: keyof typeof form, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    const result = signUp({
      ashaId: form.ashaId.trim(),
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      password: form.password,
    });
    if (result.ok) {
      router.push("/home");
    } else {
      setError(result.error ?? "Could not create account.");
    }
  }

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <form onSubmit={handleSubmit} className="card" style={{ width: 400 }}>
        <h2 className="section-title">Create ASHA worker account</h2>

        <div style={{ marginBottom: 12 }}>
          <label htmlFor="name">Full name</label>
          <input id="name" value={form.name} onChange={(e) => update("name", e.target.value)} required />
        </div>

        <div className="form-grid" style={{ marginBottom: 12 }}>
          <div>
            <label htmlFor="phone">Phone number</label>
            <input id="phone" value={form.phone} onChange={(e) => update("phone", e.target.value)} required />
          </div>
          <div>
            <label htmlFor="email">Email</label>
            <input id="email" type="email" value={form.email} onChange={(e) => update("email", e.target.value)} required />
          </div>
        </div>

        <div style={{ marginBottom: 12 }}>
          <label htmlFor="ashaId">ASHA ID</label>
          <input id="ashaId" value={form.ashaId} onChange={(e) => update("ashaId", e.target.value)} required />
        </div>

        <div className="form-grid" style={{ marginBottom: 12 }}>
          <div>
            <label htmlFor="password">Password</label>
            <input id="password" type="password" value={form.password} onChange={(e) => update("password", e.target.value)} required />
          </div>
          <div>
            <label htmlFor="confirmPassword">Re-enter password</label>
            <input id="confirmPassword" type="password" value={form.confirmPassword} onChange={(e) => update("confirmPassword", e.target.value)} required />
          </div>
        </div>

        {error && <p style={{ color: "var(--color-status-red)", fontSize: 13 }}>{error}</p>}

        <button type="submit" className="btn" style={{ width: "100%", marginTop: 8 }}>
          Create account
        </button>

        <p style={{ fontSize: 13, marginTop: 14, textAlign: "center" }}>
          Already have an account? <Link href="/login">Sign in</Link>
        </p>
      </form>
    </div>
  );
}
