"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [userName, setUserName] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("advisora-user");
      if (raw) setUserName(JSON.parse(raw).name);
    } catch {
      /* ignore */
    }
  }, [pathname]);

  function logout() {
    localStorage.removeItem("advisora-token");
    localStorage.removeItem("advisora-user");
    setUserName(null);
    router.push("/");
    router.refresh();
  }

  const nav = [
    { href: "/professionals", label: "Find Professionals" },
    { href: "/pro-bono", label: "Advisora Impact" },
    { href: "/blog", label: "Blog" },
    { href: "/about", label: "About Us" },
  ];

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="logo" href="/" aria-label="Advisora Connect home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="Advisora Connect" />
        </Link>
        <nav className="main-nav" aria-label="Main">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className={pathname?.startsWith(n.href) ? "active" : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <Link className="search-btn" href="/professionals" aria-label="Search professionals">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="11" cy="11" r="7" />
              <line x1="21" y1="21" x2="16.5" y2="16.5" />
            </svg>
            <span>Search</span>
          </Link>
          {userName ? (
            <>
              <span style={{ fontSize: 14, fontWeight: 600, color: "var(--text-secondary)" }}>Hi, {userName.split(" ")[0]}</span>
              <button className="btn-login" type="button" onClick={logout} style={{ background: "none", border: "none" }}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link className="btn-login" href="/login">Login</Link>
              <Link className="btn-signup" href="/register">Sign Up</Link>
            </>
          )}
        </div>
        <button
          className="hamburger"
          type="button"
          aria-label="Open menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
      <nav className={`mobile-menu${menuOpen ? " open" : ""}`} aria-label="Mobile">
        {nav.map((n) => (
          <Link key={n.href} href={n.href} onClick={() => setMenuOpen(false)}>{n.label}</Link>
        ))}
        <Link href="/login" onClick={() => setMenuOpen(false)}>Login</Link>
        <Link href="/register" onClick={() => setMenuOpen(false)}>Sign Up</Link>
      </nav>
    </header>
  );
}
