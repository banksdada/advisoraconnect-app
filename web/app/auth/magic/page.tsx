"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";

function MagicVerify() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(true);
  const ran = useRef(false);

  useEffect(() => {
    if (ran.current) return;
    ran.current = true;
    const token = searchParams.get("token") || "";
    (async () => {
      if (!token) {
        setBusy(false);
        setError("No sign-in token was provided. Please request a new magic link.");
        return;
      }
      const res = await fetch("/api/auth/magic-link/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setBusy(false);
        setError(data.detail || "This sign-in link is invalid, expired, or already used. Please request a new one.");
        return;
      }
      localStorage.setItem("advisora-token", data.access_token);
      localStorage.setItem("advisora-user", JSON.stringify(data.user));
      router.push("/");
      router.refresh();
    })();
  }, [router, searchParams]);

  return (
    <div className="auth-card">
      <h1>Signing you in…</h1>
      <p className="auth-sub">{busy ? "Checking your magic link — this only takes a moment." : "That link didn’t work."}</p>
      {error && (
        <>
          <div className="form-alert info show" role="alert">{error}</div>
          <Link className="btn btn-teal btn-block" href="/login">Back to sign in</Link>
        </>
      )}
    </div>
  );
}

export default function MagicPage() {
  return (
    <section className="auth-wrap">
      <div className="container">
        <Suspense fallback={null}>
          <MagicVerify />
        </Suspense>
      </div>
    </section>
  );
}
