import Link from "next/link";
import { initials, type Professional } from "@/lib/api";

export default function ProCard({ p }: { p: Professional }) {
  return (
    <article className="pro-card">
      <div className="pro-top">
        <div className="avatar" aria-hidden="true">{initials(p.name)}</div>
        <div>
          <div className="pro-name">{p.name}</div>
          <div className="badges">
            {p.verified && <span className="badge badge-verified">Verified</span>}
            <span className="badge badge-legal">Legal</span>
            {p.premium && <span className="badge badge-premium">Premium</span>}
          </div>
          <div className="pro-location">{p.location || "Location not specified"}</div>
        </div>
      </div>
      {p.specs.length > 0 && (
        <div className="pro-tags">
          {p.specs.map((s) => (
            <span className="tag" key={s}>{s}</span>
          ))}
        </div>
      )}
      <div className="pro-meta">
        <span className="rating">
          <span className="star">★</span> <strong>{p.rating.toFixed(1)}</strong> ({p.reviews})
        </span>
        {p.price && <span className="pro-price">{p.price}</span>}
        <Link className="btn-contact" href="/login">Contact</Link>
      </div>
    </article>
  );
}
