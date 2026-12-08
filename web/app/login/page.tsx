"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [magicMessage, setMagicMessage] = useState("");
  const [magicLink, setMagicLink] = useState("");
  const [magicSending, setMagicSending] = useState(false);

  async function requestMagicLink(e: React.FormEvent) {
    e.preventDefault();
    setMagicSending(true);
    setMagicMessage("");
    setMagicLink("");
    try {
      const res = await fetch("/api/auth/magic-link/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json().catch(() => ({}));
      setMagicMessage(data.message || "If an account exists for that email, a sign-in link is on its way.");
      if (data.magic_link) setMagicLink(data.magic_link);
    } catch {
      setMagicMessage("Could not send the link right now. Please try again, or sign in with your password.");
    } finally {
      setMagicSending(false);
    }
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setError(data.detail || "Invalid email or password.");
      return;
    }
    localStorage.setItem("advisora-token", data.access_token);
    localStorage.setItem("advisora-user", JSON.stringify(data.user));
    router.push("/");
    router.refresh();
  }

  return (
    <section className="auth-wrap">
      <div className="container">
        <div className="auth-card">
          <h1>WELCOME BACK</h1>
          <p className="auth-sub">Sign in to your Advisora Connect account</p>
          {error && <div className="form-alert info show" role="alert">{error}</div>}
          <form onSubmit={onSubmit}>
            <div className="form-field">
              <label htmlFor="email">Email</label>
              <input id="email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
            </div>
            <div className="form-field">
              <div className="field-head">
                <label htmlFor="password">Password</label>
                <Link href="/login">Forgot Password?</Link>
              </div>
              <input id="password" type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
            </div>
            <button className="btn btn-teal btn-block" type="submit">Sign In</button>
          </form>

          <div style={{ textAlign: "center", margin: "26px 0 18px", color: "var(--muted)", fontSize: 13, fontWeight: 600, letterSpacing: ".08em" }}>
            — OR —
          </div>
          <form onSubmit={requestMagicLink}>
            <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 12, textAlign: "center" }}>
              Registered already? We can email you a one-time sign-in link — no password needed.
            </p>
            {magicMessage && (
              <div className="form-alert info show" role="alert">
                {magicMessage}
                {magicLink && (
                  <>
                    {" "}
                    <Link href={magicLink} style={{ fontWeight: 700, textDecoration: "underline" }}>
                      Click here to sign in instantly (demo link)
                    </Link>
                  </>
                )}
              </div>
            )}
            <button className="btn btn-outline-teal btn-block" type="submit" disabled={magicSending || !email}>
              {magicSending ? "Sending…" : "Email me a magic sign-in link"}
            </button>
            <p className="form-note" style={{ textAlign: "center" }}>Enter your email above first. The link expires in 15 minutes and works once.</p>
          </form>

          <p className="auth-alt">Don’t have an account? <Link href="/register">Sign Up</Link></p>
        </div>
      </div>
    </section>
  );
}
