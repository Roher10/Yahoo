"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function Crest({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden>
      <circle cx="20" cy="20" r="19" stroke="var(--champ)" strokeWidth="0.75" />
      {[0, 1, 2, 3].map((i) => (
        <path
          key={i}
          d="M20 8 C 22 14, 26 18, 20 20 C 14 18, 18 14, 20 8 Z"
          fill="var(--champ)"
          opacity="0.85"
          transform={`rotate(${i * 90} 20 20)`}
        />
      ))}
    </svg>
  );
}

export function StatusBar() {
  return (
    <>
      <div className="notch" />
      <div className="statusbar">
        <span>9:41</span>
        <span style={{ letterSpacing: "0.06em" }}>5G ▪ ▪ ▪</span>
      </div>
    </>
  );
}

export function PageHeader({ eyebrow, title, sub }) {
  return (
    <div style={{ padding: "20px 0 22px" }}>
      {eyebrow && <div className="eyebrow" style={{ marginBottom: 8 }}>{eyebrow}</div>}
      <h1 style={{ fontSize: 30, fontWeight: 400, lineHeight: 1.1 }}>{title}</h1>
      {sub && <p style={{ fontSize: 14, color: "var(--slate)", marginTop: 8 }}>{sub}</p>}
    </div>
  );
}

const TABS = [
  { href: "/", label: "Stay", icon: "M3 11l9-8 9 8M5 9v11h14V9" },
  { href: "/book", label: "Book", icon: "M8 2v3M16 2v3M3 9h18M5 5h14v15H5z" },
  { href: "/key", label: "Key", icon: "M7 11V7a5 5 0 0110 0v4M5 11h14v9H5z" },
  { href: "/dining", label: "Dining", icon: "M5 3v8M9 3v8M5 7h4M14 3c-1 4 0 6 2 6v9M16 3v6" },
  { href: "/concierge", label: "Concierge", icon: "M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" },
];

export function TabBar() {
  const path = usePathname();
  return (
    <nav className="tabbar">
      {TABS.map((t) => {
        const active = t.href === "/" ? path === "/" : path.startsWith(t.href);
        return (
          <Link key={t.href} href={t.href} className={`tab${active ? " active" : ""}`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
              <path d={t.icon} />
            </svg>
            {t.label}
          </Link>
        );
      })}
    </nav>
  );
}
