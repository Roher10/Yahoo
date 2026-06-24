"use client";

import Link from "next/link";
import { useStore } from "@/lib/store";
import { ROOMS } from "@/lib/data";

export default function Confirmation() {
  const { booking } = useStore();

  if (!booking) {
    return (
      <div className="page" style={{ textAlign: "center", paddingTop: 80 }}>
        <p style={{ fontSize: 15, color: "var(--slate)", marginBottom: 20 }}>No reservation to confirm.</p>
        <Link href="/book" className="btn" style={{ display: "inline-block", textDecoration: "none", padding: "15px 30px" }}>Start a booking</Link>
      </div>
    );
  }

  const room = ROOMS.find((r) => r.id === booking.roomId);

  return (
    <div className="page" style={{ paddingTop: 28 }}>
      <div style={{ textAlign: "center", marginBottom: 30 }}>
        <svg width="56" height="56" viewBox="0 0 24 24" fill="none" style={{ marginBottom: 16 }}>
          <circle cx="12" cy="12" r="11" stroke="var(--green)" strokeWidth="1" />
          <path d="M7 12.5l3.2 3.2L17 9" stroke="var(--green)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div className="eyebrow" style={{ marginBottom: 8 }}>Confirmed</div>
        <h1 style={{ fontSize: 27, fontWeight: 400 }}>Your stay is reserved</h1>
        <p className="sans" style={{ fontSize: 12.5, color: "var(--slate)", marginTop: 10, letterSpacing: "0.1em" }}>
          REF {booking.ref}
        </p>
      </div>

      <div className="card" style={{ marginBottom: 18 }}>
        {[
          ["Room", `${room?.name} · No. ${booking.room}`],
          ["Check-in", booking.checkIn],
          ["Check-out", booking.checkOut],
          ["Guests", String(booking.guests)],
          ["Nights", String(booking.nights)],
        ].map(([k, v], i) => (
          <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "11px 0", borderTop: i === 0 ? "none" : "1px solid var(--line)" }}>
            <span className="sans" style={{ fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--slate)" }}>{k}</span>
            <span style={{ fontSize: 14.5, color: "var(--ink)" }}>{v}</span>
          </div>
        ))}
        <div style={{ display: "flex", justifyContent: "space-between", padding: "14px 0 2px", borderTop: "1px solid var(--champ-lt)", marginTop: 6 }}>
          <span className="sans" style={{ fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--champ)" }}>Total</span>
          <span style={{ fontSize: 18 }}>€{booking.total.toLocaleString()}</span>
        </div>
      </div>

      <p className="sans" style={{ fontSize: 12, color: "var(--slate)", textAlign: "center", lineHeight: 1.5, marginBottom: 20 }}>
        A confirmation has been sent to your email. Your digital key activates at check-in.
      </p>

      <Link href="/key" className="btn" style={{ display: "block", textAlign: "center", textDecoration: "none", marginBottom: 10 }}>
        Open digital key
      </Link>
      <Link href="/" className="btn btn-ghost" style={{ display: "block", textAlign: "center", textDecoration: "none" }}>
        Back to stay
      </Link>
    </div>
  );
}
