import Link from "next/link";
import { initials } from "@/lib/api";

const TEAM = [
  { name: "Adejumoke Ajala", role: "Founder & CEO", bio: "Nigerian legal practitioner with over 20 years experience in corporate law and business advisory. LL.M from Boston University." },
  { name: "Afeez Adebimpe, ACA, ACTI", role: "Finance Executive & Strategic Business Advisor", bio: "Finance executive with over a decade of experience in financial leadership and governance." },
  { name: "Fejiro Enemodia", role: "Chief Technology Officer", bio: "Leading the platform's digital infrastructure and technical operations." },
];

export default function AboutPage() {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="page-banner" src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1600&h=600&fit=crop" alt="" />
      <section className="page-hero" style={{ borderBottom: "none" }}>
        <div className="container">
          <h1>About Advisora</h1>
          <p>Making legal expertise more accessible, trustworthy, and convenient for individuals and businesses across Africa.</p>
        </div>
      </section>
      <section className="content-section white" style={{ paddingTop: 16 }}>
        <div className="container">
          <div className="two-col">
            <div>
              <h2>Why Advisora Exists</h2>
              <p>Advisora was created to make legal expertise more accessible, trustworthy, and convenient. Many individuals and businesses struggle to find qualified lawyers they can trust. Recommendations are often limited, and verifying credentials can be difficult.</p>
              <p>Our goal is to simplify access to legal services while helping lawyers expand their reach and serve more clients effectively.</p>
            </div>
            <div style={{ display: "grid", gap: 14 }}>
              <div className="mini-card" style={{ display: "flex", gap: 16, alignItems: "flex-start", background: "#fff" }}>
                <div className="why-icon" style={{ margin: 0, flex: "none" }} aria-hidden="true">⚖️</div>
                <p style={{ margin: 0 }}>Every professional is verified for license and professional standing before appearing in the directory.</p>
              </div>
              <div className="mini-card" style={{ display: "flex", gap: 16, alignItems: "flex-start", background: "#fff" }}>
                <div className="why-icon" style={{ margin: 0, flex: "none" }} aria-hidden="true">🌍</div>
                <p style={{ margin: 0 }}>Built for Africa first — starting with legal professionals, expanding to other trusted experts.</p>
              </div>
            </div>
          </div>

          <div className="mini-cards">
            <article className="mini-card">
              <div className="why-icon" aria-hidden="true">👁️</div>
              <h3>Our Vision</h3>
              <p>To become Africa&apos;s leading digital marketplace for professional expertise.</p>
            </article>
            <article className="mini-card">
              <div className="why-icon" aria-hidden="true">🎯</div>
              <h3>Our Mission</h3>
              <p>We are launching with legal professionals and building a trusted platform that will eventually connect individuals and businesses with a broad range of verified experts across Africa.</p>
            </article>
          </div>

          <div style={{ textAlign: "center", marginTop: 72 }}>
            <h2 style={{ fontSize: 32, fontWeight: 600, color: "var(--primary)" }}>Our Journey</h2>
            <p style={{ color: "var(--muted)", marginTop: 10 }}>We&apos;re building the future of professional services in Africa — one step at a time.</p>
          </div>
          <div className="journey-row">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&h=400&fit=crop" alt="Legal Services Today" />
            <div>
              <span className="step-chip">1</span>
              <h3>What We Do Today</h3>
              <p>Today, Advisora focuses on connecting users with trusted lawyers for legal advice, representation, and professional support. Our platform makes it easy to find verified legal professionals across a wide range of practice areas.</p>
              <Link className="btn btn-teal btn-sm" href="/professionals">Find a Lawyer</Link>
            </div>
          </div>
          <div className="journey-row reverse">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop" alt="Future Vision" />
            <div>
              <span className="step-chip" aria-hidden="true">↗</span>
              <h3>What We Are Building</h3>
              <p>Tomorrow, Advisora will expand to include accountants, consultants, financial advisors, HR professionals, and other trusted experts, creating a single destination for professional services across Africa.</p>
              <p style={{ fontSize: 14, color: "var(--muted)" }}>Advisora is launching with legal services and will expand to other professional categories in future.</p>
            </div>
          </div>

          <div style={{ textAlign: "center", marginTop: 72 }}>
            <h2 style={{ fontSize: 32, fontWeight: 600, color: "var(--primary)" }}>Our Core Values</h2>
          </div>
          <div className="values-row">
            <div className="value-item"><div className="why-icon" aria-hidden="true">🔒</div><h3>Trust</h3></div>
            <div className="value-item"><div className="why-icon" aria-hidden="true">💡</div><h3>Innovation</h3></div>
            <div className="value-item"><div className="why-icon" aria-hidden="true">🤝</div><h3>Accessibility</h3></div>
            <div className="value-item"><div className="why-icon" aria-hidden="true">⭐</div><h3>Excellence</h3></div>
          </div>

          <div style={{ textAlign: "center", marginTop: 72 }}>
            <h2 style={{ fontSize: 32, fontWeight: 600, color: "var(--primary)" }}>Meet Our Team</h2>
            <p style={{ color: "var(--muted)", marginTop: 10, maxWidth: 640, marginLeft: "auto", marginRight: "auto" }}>
              Our experienced team of legal professionals, finance experts, and technology leaders is committed to connecting Africa with trusted legal expertise.
            </p>
          </div>
          <div className="team-grid">
            {TEAM.map((t) => (
              <article className="team-card" key={t.name}>
                <div className="avatar" aria-hidden="true">{initials(t.name)}</div>
                <h3>{t.name}</h3>
                <div className="team-role">{t.role}</div>
                <p>{t.bio}</p>
                <Link className="read-more" href="/professionals">Read more</Link>
              </article>
            ))}
          </div>

          <div className="cta-band" style={{ marginTop: 72 }}>
            <h2>Ready to Get Started?</h2>
            <p>Whether you need legal advice or want to grow your practice, Advisora is here to help.</p>
            <div className="impact-actions">
              <Link className="btn btn-teal" href="/register">Create an Account</Link>
              <Link className="btn btn-white" href="/professionals">Find a Professional</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
