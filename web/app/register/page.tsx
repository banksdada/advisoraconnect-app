"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";

function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
    role: searchParams.get("role") === "lawyer" ? "lawyer" : "client",
  });
  const [error, setError] = useState("");

  function set(key: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (form.password !== form.confirm) {
      setError("Passwords do not match.");
      return;
    }
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: form.name, email: form.email, password: form.password, role: form.role }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setError(data.detail || "Could not create your account. Please try again.");
      return;
    }
    localStorage.setItem("advisora-token", data.access_token);
    localStorage.setItem("advisora-user", JSON.stringify(data.user));
    router.push("/");
    router.refresh();
  }

  return (
    <div className="auth-card wide">
      <h1>Create Your Account</h1>
      <p className="auth-sub">Join Advisora Connect today</p>
      {error && <div className="form-alert info show" role="alert">{error}</div>}
      <form onSubmit={onSubmit}>
        <div className="form-row">
          <div className="form-field">
            <label htmlFor="name">Full Name</label>
            <input id="name" required autoComplete="name" value={form.name} onChange={set("name")} />
          </div>
          <div className="form-field">
            <label htmlFor="role">I am a...</label>
            <select id="role" value={form.role} onChange={set("role")}>
              <option value="client">Client looking for legal help</option>
              <option value="lawyer">Lawyer / Legal Professional</option>
            </select>
          </div>
        </div>
        <div className="form-field">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" required autoComplete="email" value={form.email} onChange={set("email")} placeholder="you@example.com" />
        </div>
        <div className="form-row">
          <div className="form-field">
            <label htmlFor="password">Password</label>
            <input id="password" type="password" required minLength={8} autoComplete="new-password" value={form.password} onChange={set("password")} placeholder="••••••••" />
            <p className="form-note">At least 8 characters. Suggest a strong password.</p>
          </div>
          <div className="form-field">
            <label htmlFor="confirm">Confirm Password</label>
            <input id="confirm" type="password" required autoComplete="new-password" value={form.confirm} onChange={set("confirm")} placeholder="••••••••" />
          </div>
        </div>
        <label className="form-check">
          <input type="checkbox" required />
          <span>I have read and agree to the Terms of Use, Privacy Policy, and Data Protection Policy, and Professional Onboarding Agreement.</span>
        </label>
        <label className="form-check">
          <input type="checkbox" required />
          <span>I have read and agree to the Code of Conduct and all other applicable platform policies.</span>
        </label>
        <button className="btn btn-teal btn-block" type="submit">Create Account</button>
      </form>
      <p className="auth-alt">Already have an account? <Link href="/login">Sign In</Link></p>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <section className="auth-wrap">
      <div className="container">
        <Suspense fallback={null}>
          <RegisterForm />
        </Suspense>
      </div>
    </section>
  );
}
