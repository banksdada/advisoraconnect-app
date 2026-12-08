"use client";

import { useMemo, useState } from "react";
import ProCard from "@/components/ProCard";
import type { Professional } from "@/lib/api";

const STATES = [
  "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", "Borno", "Cross River",
  "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu", "FCT", "Gombe", "Imo", "Jigawa", "Kaduna", "Kano",
  "Katsina", "Kebbi", "Kogi", "Kwara", "Lagos", "Nasarawa", "Niger", "Ogun", "Ondo", "Osun", "Oyo",
  "Plateau", "Rivers", "Sokoto", "Taraba", "Yobe", "Zamfara",
];

const SPECIALIZATIONS = [
  "Corporate & Commercial Law", "Mergers & Acquisitions", "Banking & Finance", "Capital Markets",
  "Private Equity & Venture Capital", "Technology Law", "Data Protection & Privacy", "Artificial Intelligence (AI) Law",
  "FinTech Law", "Intellectual Property", "Trademarks", "Copyright", "Patent Law", "Telecommunications",
  "Media & Entertainment", "Employment & Labour Law", "Immigration Law", "Tax Law", "Competition & Antitrust",
  "Regulatory & Compliance", "Energy & Power", "Oil & Gas", "Mining Law", "Infrastructure & PPP",
  "Construction Law", "Real Estate & Property", "Environmental Law", "Maritime & Shipping", "Aviation Law",
  "Insurance Law", "Litigation", "Arbitration", "Mediation", "Debt Recovery", "Insolvency & Restructuring",
  "Criminal Defence", "Family Law", "Divorce & Matrimonial", "Child & Adoption Law",
  "Wills, Probate & Estate Planning", "Trusts & Wealth Management", "Human Rights Law", "NGO & Non-Profit Law",
  "Public Procurement", "Government Relations & Public Sector", "Fractional General Counsel",
];

export default function ProfessionalsClient({
  professionals,
  initialQuery,
}: {
  professionals: Professional[];
  initialQuery: string;
}) {
  const [spec, setSpec] = useState("");
  const [state, setState] = useState("");
  const [avail, setAvail] = useState("");
  const [firm, setFirm] = useState("");
  const [query, setQuery] = useState(initialQuery);
  const [sort, setSort] = useState("rating");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = professionals.filter((p) => {
      if (spec && !p.specs.some((s) => s.toLowerCase().includes(spec.toLowerCase()) || spec.toLowerCase().includes(s.toLowerCase()))) return false;
      if (state && p.state !== state) return false;
      if (avail === "now" && !p.available) return false;
      if (firm && p.firm !== firm) return false;
      if (q && !(p.name + " " + p.location + " " + p.specs.join(" ")).toLowerCase().includes(q)) return false;
      return true;
    });
    list.sort((a, b) => (sort === "name" ? a.name.localeCompare(b.name) : b.rating - a.rating));
    return list;
  }, [professionals, spec, state, avail, firm, query, sort]);

  function reset() {
    setSpec("");
    setState("");
    setAvail("");
    setFirm("");
    setQuery("");
    setSort("rating");
  }

  return (
    <div className="container">
      <form className="filters-bar" aria-label="Filter professionals" onSubmit={(e) => e.preventDefault()}>
        <div className="field">
          <label htmlFor="f-category">Category</label>
          <select id="f-category"><option>⚖️ Legal</option></select>
        </div>
        <div className="field">
          <label htmlFor="f-spec">Specialization</label>
          <select id="f-spec" value={spec} onChange={(e) => setSpec(e.target.value)}>
            <option value="">All Specializations</option>
            {SPECIALIZATIONS.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="f-state">State</label>
          <select id="f-state" value={state} onChange={(e) => setState(e.target.value)}>
            <option value="">All States</option>
            {STATES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="f-avail">Availability</label>
          <select id="f-avail" value={avail} onChange={(e) => setAvail(e.target.value)}>
            <option value="">Any Availability</option>
            <option value="now">Available Now</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="f-firm">Firm</label>
          <select id="f-firm" value={firm} onChange={(e) => setFirm(e.target.value)}>
            <option value="">All Firms</option>
            <option value="solo">Solo Practitioner</option>
            <option value="firm">Part of Firm</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="f-search">Search</label>
          <input id="f-search" type="search" placeholder="Name, city or specialization…" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="f-sort">Sort by</label>
          <select id="f-sort" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="rating">Highest rated</option>
            <option value="name">Name A–Z</option>
          </select>
        </div>
        <div className="field" style={{ display: "flex", alignItems: "flex-end" }}>
          <button className="btn btn-outline-teal btn-sm" type="button" onClick={reset} style={{ width: "100%" }}>Reset filters</button>
        </div>
      </form>

      <p className="results-count" aria-live="polite">
        <strong>{filtered.length}</strong> professionals found
      </p>

      {filtered.length > 0 ? (
        <div className="pro-grid">
          {filtered.map((p) => <ProCard key={p.id} p={p} />)}
        </div>
      ) : (
        <div className="empty-state">
          <h3>No professionals match your filters</h3>
          <p>Try a different specialization, state, or search term.</p>
        </div>
      )}
    </div>
  );
}
