"use client";

import Link from "next/link";
import { Crest } from "@/components/Chrome";
import { useStore } from "@/lib/store";
import { PROPERTY, ROOMS } from "@/lib/data";

export default function Home() {
  const { booking } = useStore();
  const room = booking ? ROOMS.find((r) => r.id === booking.roomId) : null;

  return (
    <div className="page">
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "16px 0 26px" }}>
        <Crest />
        <div>
          <div className="eyebrow">Four Seasons</div>
          <div style={{ fontSize: 13, color: "var(--slate)", marginTop: 3 }}>{PROPERTY.city}</div>
        </div>
      </div>

      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 30, fontWeight: 400, lineHeight: 1.15 }}>
          Bonjour,<br />Robert.
        </h1>
        <p style={{ fontSize: 14, color: "var(--slate)", marginTop: 10 }}>{PROPERTY.tagline}</p>
      </div>

      {booking ? (
        <div className="card" style={{ marginBottom: 22 }}>
          <div className="eyebrow" style={{ marginBottom: 14 }}>Your Reservation</div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <div>
              <div style={{ fontSize: 26, lineHeight: 1 }}>Room {booking.room}</div>
              <div style={{ fontSize: 14, color: "var(--slate)", marginTop: 6 }}>{room?.name}</div>
            </div>
            <div className="sans" style={{ textAlign: "right" }}>
              <div style={{ fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--champ)" }}>Nights</div>
              <div style={{ fontSize: 16, marginTop: 3 }}>{booking.nights}</div>
            </div>
          </div>
          <div style={{ height: 1, background: "var(--line)", margin: "16px 0 14px" }} />
          <div className="sans" style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, color: "var(--slate)" }}>
            <span>{booking.checkIn} → {booking.checkOut}</span>
            <span>{booking.guests} guests</span>
          </div>
          <Link href="/key" className="btn" style={{ display: "block", textAlign: "center", textDecoration: "none", marginTop: 18 }}>
            Open digital key
          </Link>
        </div>
      ) : (
        <div className="card" style={{ marginBottom: 22, textAlign: "center" }}>
          <div className="eyebrow" style={{ marginBottom: 12 }}>No active stay</div>
          <p style={{ fontSize: 14, color: "var(--slate)", marginBottom: 18, lineHeight: 1.5 }}>
            Reserve a room to unlock your digital key and in-stay services.
          </p>
          <Link href="/book" className="btn" style={{ display: "block", textAlign: "center", textDecoration: "none" }}>
            Begin a reservation
          </Link>
        </div>
      )}

      <div className="eyebrow" style={{ margin: "8px 0 14px" }}>Explore</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {[
          { href: "/dining", t: "Dining", d: "Le Cinq · L'Orangerie" },
          { href: "/spa", t: "Spa", d: "Treatments & wellness" },
          { href: "/concierge", t: "Concierge", d: "Requests, anytime" },
          { href: "/account", t: "Account", d: "Profile & loyalty" },
        ].map((x) => (
          <Link key={x.href} href={x.href} className="card" style={{ textDecoration: "none", padding: 16 }}>
            <div style={{ fontSize: 17, color: "var(--ink)" }}>{x.t}</div>
            <div className="sans" style={{ fontSize: 11.5, color: "var(--slate)", marginTop: 5 }}>{x.d}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
