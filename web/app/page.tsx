import Link from "next/link";
import ProCard from "@/components/ProCard";
import { fetchProfessionals } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const featured = (await fetchProfessionals({ featured: true })).slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <div>
            <h1>Connect with trusted professionals across Africa</h1>
            <p className="hero-copy">
              Need expert legal guidance? Advisora connects individuals and businesses with verified lawyers,
              making it easier to access quality legal expertise when you need it.
            </p>
            <p className="hero-copy second">
              Whether you need support with corporate law, litigation, family law, or business advisory,
              Advisora helps you find the right lawyer.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-teal" href="/professionals">Find a Professional</Link>
              <Link className="btn btn-white" href="/register">Register Now</Link>
            </div>
            <form className="hero-search" action="/professionals" method="get" role="search">
              <label className="skip-link" htmlFor="hero-q">Search professionals</label>
              <input id="hero-q" name="q" type="search" placeholder="Search by name, specialization or city…" />
              <button className="btn btn-teal" type="submit">Search</button>
            </form>
          </div>
          <div className="hero-media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/hero-section.jpg" alt="Trusted Legal Professionals" />
          </div>
        </div>
      </section>

      <section className="section section-center">
        <div className="container">
          <h2>Why Advisora?</h2>
          <p className="section-sub">We make it simple to find and connect with trusted professionals across Africa.</p>
          <div className="why-grid">
            <article className="why-card">
              <div className="why-icon" aria-hidden="true">✅</div>
              <h3>Verified Professionals</h3>
              <p>Every lawyer on our platform undergoes a thorough verification process including license confirmation and professional standing checks.</p>
            </article>
            <article className="why-card">
              <div className="why-icon" aria-hidden="true">⚡</div>
              <h3>Easy Access to Expertise</h3>
              <p>Find the right lawyer for your needs quickly and easily.</p>
            </article>
            <article className="why-card">
              <div className="why-icon" aria-hidden="true">📋</div>
              <h3>Transparent Professional Profiles</h3>
              <p>View detailed profiles including specializations, qualifications, ratings, and reviews before making a decision.</p>
            </article>
            <article className="why-card">
              <div className="why-icon" aria-hidden="true">📅</div>
              <h3>Convenient Consultations</h3>
              <p>Schedule consultations at your convenience and communicate securely through our platform.</p>
            </article>
            <article className="why-card">
              <div className="why-icon" aria-hidden="true">🛡️</div>
              <h3>Trusted Solutions</h3>
              <p>Access quality legal expertise across practice areas.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-white section-center">
        <div className="container">
          <span className="eyebrow">Advisora Impact</span>
          <h2 style={{ marginTop: 18 }}>ADVISORA IMPACT</h2>
          <p className="section-sub" style={{ color: "var(--primary)", fontWeight: 500 }}>
            Free Legal Assistance for Those Who Need It Most
          </p>
          <p className="section-body">
            Advisora Impact is the pro bono and access-to-justice initiative of Advisora Connect Africa. It
            provides eligible individuals who cannot reasonably afford legal services with access to free,
            limited-scope legal assistance through our network of volunteer legal professionals.
          </p>
          <div className="impact-cards">
            <article className="impact-card">
              <div className="why-icon" aria-hidden="true">⚖️</div>
              <h3>Women and Children</h3>
              <p>Domestic violence, sexual abuse, child protection, custody &amp; maintenance matters involving genuine vulnerability or hardship.</p>
            </article>
            <article className="impact-card volunteer">
              <div className="why-icon" aria-hidden="true">🤝</div>
              <h3>Volunteer Lawyers</h3>
              <p>Legal professionals giving back through free consultations, advice, document review, and limited-scope representation.</p>
            </article>
          </div>
          <div className="impact-actions">
            <Link className="btn btn-teal" href="/pro-bono/apply">Apply for Pro Bono Support</Link>
            <Link className="btn btn-outline-teal" href="/pro-bono">Register as a Volunteer Lawyer</Link>
          </div>
          <p className="impact-note">
            Our initial focus is on women and children in vulnerable situations, victims of abuse and
            exploitation, and individuals facing exceptional hardship or urgent violations of their legal rights.
          </p>
        </div>
      </section>

      <section className="section how section-center">
        <div className="container">
          <h2>How It Works</h2>
          <p className="section-sub">Getting legal help has never been easier. Follow these simple steps.</p>
          <div className="steps">
            <article className="step-card">
              <div className="step-num">01</div>
              <h3>Search for a Professional</h3>
              <p>Browse our directory by category, specialization, location, or expertise to find professionals that match your needs.</p>
            </article>
            <article className="step-card">
              <div className="step-num">02</div>
              <h3>Review Professional Profiles</h3>
              <p>Read detailed profiles, verify credentials, check ratings, and compare professionals before reaching out.</p>
            </article>
            <article className="step-card">
              <div className="step-num">03</div>
              <h3>Connect and Get Support</h3>
              <p>Send an enquiry, schedule a consultation, and get the guidance you need from a trusted professional.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <div className="section-head-row">
            <div>
              <h2>Featured Professionals</h2>
              <p className="section-sub">Top-rated professionals on Advisora Connect</p>
            </div>
            <Link className="view-all" href="/professionals">View All →</Link>
          </div>
          {featured.length > 0 ? (
            <div className="pro-grid">
              {featured.map((p) => (
                <ProCard key={p.id} p={p} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>No featured professionals yet</h3>
              <p>Professionals will appear here once the API is connected.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
