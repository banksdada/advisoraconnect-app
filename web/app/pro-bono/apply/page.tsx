"use client";

import { useState } from "react";

const STATES = [
  "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", "Borno", "Cross River",
  "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu", "FCT", "Gombe", "Imo", "Jigawa", "Kaduna", "Kano",
  "Katsina", "Kebbi", "Kogi", "Kwara", "Lagos", "Nasarawa", "Niger", "Ogun", "Ondo", "Osun", "Oyo",
  "Plateau", "Rivers", "Sokoto", "Taraba", "Yobe", "Zamfara",
];

export default function ApplyPage() {
  const [form, setForm] = useState({
    first_name: "", last_name: "", email: "", phone: "", state: "", city: "",
    category: "Women and Children", help_needed: "Free Initial Legal Consultation",
    urgency: "Not urgent", description: "", employment: "", monthly_income: "", dependants: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  function set(key: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setMessage("");
    try {
      const res = await fetch("/api/pro-bono-applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.detail || "Something went wrong. Please try again.");
      setStatus("done");
      setMessage(`Thank you — your application (reference #${data.id}) has been received. The Advisora Impact team will assess it and be in touch.`);
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <section className="auth-wrap">
      <div className="container">
        <div className="auth-card wide">
          <p className="step-label">Advisora Impact</p>
          <h2 className="step-title">Apply for Pro Bono Support</h2>
          <p className="step-sub">Free, limited-scope legal assistance for eligible applicants who cannot reasonably afford legal services.</p>

          {status === "done" ? (
            <div className="form-alert info show" role="alert">{message}</div>
          ) : (
            <form onSubmit={onSubmit}>
              {status === "error" && <div className="form-alert info show" role="alert">{message}</div>}

              <h3 style={{ fontSize: 17, fontWeight: 600, color: "var(--primary)", marginBottom: 16 }}>Personal Information</h3>
              <div className="form-row">
                <div className="form-field"><label htmlFor="first_name">First Name *</label><input id="first_name" required value={form.first_name} onChange={set("first_name")} autoComplete="given-name" /></div>
                <div className="form-field"><label htmlFor="last_name">Last Name *</label><input id="last_name" required value={form.last_name} onChange={set("last_name")} autoComplete="family-name" /></div>
              </div>
              <div className="form-row">
                <div className="form-field"><label htmlFor="email">Email Address *</label><input id="email" type="email" required value={form.email} onChange={set("email")} autoComplete="email" /></div>
                <div className="form-field"><label htmlFor="phone">Phone Number *</label><input id="phone" type="tel" required value={form.phone} onChange={set("phone")} autoComplete="tel" /></div>
              </div>
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="state">State *</label>
                  <select id="state" required value={form.state} onChange={set("state")}>
                    <option value="">Select State</option>
                    {STATES.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div className="form-field"><label htmlFor="city">City *</label><input id="city" required value={form.city} onChange={set("city")} /></div>
              </div>

              <h3 style={{ fontSize: 17, fontWeight: 600, color: "var(--primary)", margin: "26px 0 16px" }}>Your Legal Matter</h3>
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="category">Category</label>
                  <select id="category" value={form.category} onChange={set("category")}>
                    <option>Women and Children</option>
                    <option>Exceptional hardship / urgent rights violation</option>
                    <option>Other (assessed case by case)</option>
                  </select>
                </div>
                <div className="form-field">
                  <label htmlFor="help_needed">Help needed</label>
                  <select id="help_needed" value={form.help_needed} onChange={set("help_needed")}>
                    <option>Free Initial Legal Consultation</option>
                    <option>Legal Advice and Guidance</option>
                    <option>Legal Document Review</option>
                    <option>Basic Legal Document Preparation</option>
                    <option>Limited-Scope Representation</option>
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="urgency">Urgency</label>
                  <select id="urgency" value={form.urgency} onChange={set("urgency")}>
                    <option>Not urgent</option>
                    <option>Time-sensitive</option>
                    <option>Urgent — safety risk</option>
                  </select>
                </div>
                <div className="form-field"><label htmlFor="dependants">Number of dependants</label><input id="dependants" value={form.dependants} onChange={set("dependants")} placeholder="e.g. 2" /></div>
              </div>
              <div className="form-field">
                <label htmlFor="description">Describe your legal matter *</label>
                <textarea id="description" rows={5} required value={form.description} onChange={set("description")} placeholder="Tell us briefly what happened and what help you need…" />
              </div>

              <h3 style={{ fontSize: 17, fontWeight: 600, color: "var(--primary)", margin: "26px 0 16px" }}>Your Circumstances</h3>
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="employment">Employment status</label>
                  <select id="employment" value={form.employment} onChange={set("employment")}>
                    <option value="">Select…</option>
                    <option>Employed</option>
                    <option>Self-employed</option>
                    <option>Unemployed</option>
                    <option>Not in paid work (caring responsibilities)</option>
                  </select>
                </div>
                <div className="form-field">
                  <label htmlFor="monthly_income">Monthly income (NGN)</label>
                  <select id="monthly_income" value={form.monthly_income} onChange={set("monthly_income")}>
                    <option value="">Select…</option>
                    <option>Under ₦100,000</option>
                    <option>₦100,000 – ₦300,000</option>
                    <option>₦300,000 – ₦500,000</option>
                    <option>Above ₦500,000</option>
                  </select>
                </div>
              </div>

              <label className="form-check">
                <input type="checkbox" required />
                <span>I confirm the information provided is accurate and I understand every application is assessed individually. Approval for an initial consultation does not guarantee full representation.</span>
              </label>

              <button className="btn btn-teal btn-block" type="submit" disabled={status === "sending"}>
                {status === "sending" ? "Submitting…" : "Submit Application"}
              </button>
              <p style={{ fontSize: 12.5, color: "var(--muted)", marginTop: 16, textAlign: "center" }}>
                Questions? Contact the Advisora Impact team through the platform.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
