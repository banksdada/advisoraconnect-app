import Link from "next/link";

const SERVICES = [
  { n: 1, title: "Free Initial Legal Consultation", text: "A one-off consultation to understand your legal problem, explain your rights and discuss available options and next steps." },
  { n: 2, title: "Legal Advice and Guidance", text: "Practical legal guidance on specific issues, including your rights, obligations, remedies and available legal processes." },
  { n: 3, title: "Legal Document Review", text: "Review of relevant legal documents and explanation of their legal implications." },
  { n: 4, title: "Basic Legal Document Preparation", text: "Assistance with selected legal letters, complaints, responses and other agreed documents." },
  { n: 5, title: "Limited-Scope Representation", text: "In selected cases, a volunteer lawyer may agree to assist with negotiations, mediation, meetings or court proceedings, subject to approval and volunteer availability." },
];

const BOUNDARIES = [
  "Assistance is limited to the approved categories (primarily women and children's issues).",
  "Applicants must demonstrate financial need.",
  "Every application is assessed individually.",
  "Full representation is not guaranteed.",
  "Volunteer lawyers determine whether to accept an assignment.",
  "External expenses and disbursements are not automatically covered.",
];

export default function ProBonoPage() {
  return (
    <>
      <section className="page-hero section-center" style={{ textAlign: "center" }}>
        <div className="container">
          <span className="eyebrow">Advisora Impact</span>
          <h1 style={{ marginTop: 18 }}>Free Legal Assistance for Those Who Need It Most</h1>
          <p style={{ marginLeft: "auto", marginRight: "auto" }}>
            Advisora Impact is the pro bono and access-to-justice initiative of Advisora Connect Africa. It provides
            eligible individuals who cannot reasonably afford legal services with access to free, limited-scope
            legal assistance through our network of volunteer legal professionals.
          </p>
          <p style={{ marginLeft: "auto", marginRight: "auto", fontSize: 15, color: "var(--muted)" }}>
            Our initial focus is on women and children in vulnerable situations, victims of abuse and exploitation,
            and individuals facing exceptional hardship or urgent violations of their legal rights.
          </p>
        </div>
      </section>

      <section className="content-section white">
        <div className="container">
          <h2>What Legal Assistance Do We Provide?</h2>
          <p>Depending on the circumstances of the application and the availability of a suitable volunteer lawyer, assistance may include:</p>
          <div className="service-list">
            {SERVICES.map((s) => (
              <article className="mini-card" key={s.n}>
                <span className="step-chip">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>

          <h2 style={{ marginTop: 64 }}>Our Priority Areas</h2>
          <p>We prioritize legal assistance for women and children facing the greatest vulnerability and hardship.</p>
          <div className="mini-card" style={{ maxWidth: 760 }}>
            <div className="why-icon" aria-hidden="true">⚖️</div>
            <h3>Women and Children</h3>
            <ul className="priority-list">
              <li>Domestic violence and abuse.</li>
              <li>Sexual abuse, harassment and exploitation.</li>
              <li>Child abuse, neglect and safeguarding.</li>
              <li>Child custody, maintenance and welfare matters involving genuine vulnerability or hardship.</li>
              <li>Protection of the rights of women and children.</li>
            </ul>
          </div>
          <p style={{ marginTop: 16 }}>
            <strong style={{ color: "var(--primary)" }}>Individuals facing exceptional hardship or urgent violations of their legal rights</strong> may also be considered on a case-by-case basis, subject to volunteer lawyer availability.
          </p>

          <h2 style={{ marginTop: 56 }}>How Much Will It Cost?</h2>
          <p>Approved assistance under Advisora Impact will be provided without professional fees to the eligible applicant, within the scope agreed for that assignment.</p>
          <p>However, any external expenses, statutory charges, filing fees, transport, expert fees or other disbursements must be disclosed and agreed in advance. Advisora Impact does not automatically undertake to fund these expenses.</p>

          <h2 style={{ marginTop: 56 }}>How Do I Apply?</h2>
          <p>Complete our Pro Bono Support Application Form and provide sufficient information about your circumstances and the legal assistance you require.</p>
          <div className="steps" style={{ marginTop: 28, textAlign: "left" }}>
            <article className="step-card" style={{ textAlign: "left" }}>
              <div className="step-num" style={{ margin: "0 0 16px" }}>1</div>
              <p>Complete the Pro Bono Support Application Form with details about your circumstances, financial situation, and the legal assistance you require.</p>
            </article>
            <article className="step-card" style={{ textAlign: "left" }}>
              <div className="step-num" style={{ margin: "0 0 16px" }}>2</div>
              <p>Every application will be assessed individually, taking into account financial circumstances, urgency, vulnerability, the nature and merits of the legal issue, and the availability of an appropriate volunteer lawyer.</p>
            </article>
            <article className="step-card" style={{ textAlign: "left" }}>
              <div className="step-num" style={{ margin: "0 0 16px" }}>3</div>
              <p>Approval for an initial consultation does not automatically guarantee further legal assistance or full representation.</p>
            </article>
          </div>

          <h2 style={{ marginTop: 64 }}>Important Boundaries</h2>
          <p>Please understand the scope and limitations of Advisora Impact before applying.</p>
          <div className="boundary-grid">
            {BOUNDARIES.map((b) => (
              <div className="boundary-item" key={b}>
                <span className="bang">!</span>
                <span>{b}</span>
              </div>
            ))}
          </div>

          <div className="cta-band" style={{ marginTop: 64 }}>
            <div className="why-icon" style={{ margin: "0 auto 18px", background: "var(--secondary-light)" }} aria-hidden="true">🤝</div>
            <h2>Are You a Lawyer Who Wants to Give Back?</h2>
            <p style={{ maxWidth: 720, marginLeft: "auto", marginRight: "auto" }}>
              Join the Advisora Impact volunteer network. You may contribute by offering free consultations, legal
              advice, document review, drafting assistance or representation in selected cases.
            </p>
            <p style={{ maxWidth: 720, marginLeft: "auto", marginRight: "auto", fontSize: 14 }}>
              You retain the right to assess each referral and decide whether to accept it. All assignments are
              subject to your professional obligations, availability and conflict checks.
            </p>
            <div className="impact-actions">
              <Link className="btn btn-teal" href="/register?role=lawyer">Register as a Volunteer Lawyer</Link>
            </div>
          </div>

          <p style={{ textAlign: "center", fontSize: 19, fontWeight: 600, color: "var(--primary)", marginTop: 56 }}>
            Advisora Impact — Because access to justice should not depend solely on the ability to pay.
          </p>
          <div className="impact-actions">
            <Link className="btn btn-teal" href="/pro-bono/apply">Apply for Pro Bono Support</Link>
            <Link className="btn btn-outline-teal" href="/register?role=lawyer">Register as a Volunteer Lawyer</Link>
          </div>
        </div>
      </section>
    </>
  );
}
