"use client";

import { PageHeader } from "@/components/Chrome";
import { useStore } from "@/lib/store";

export default function Account() {
  const { booking } = useStore();

  return (
    <div className="page">
      <PageHeader eyebrow="Account" title="Robert Hofmann" />

      <div className="card" style={{ marginBottom: 18, textAlign: "center" }}>
        <div className="eyebrow" style={{ marginBottom: 8 }}>Membership</div>
        <div style={{ fontSize: 22, marginBottom: 4 }}>Platinum Élite</div>
        <div className="sans" style={{ fontSize: 12, color: "var(--slate)", letterSpacing: "0.1em" }}>No. FS-884207</div>
        <div style={{ display: "flex", justifyContent: "space-around", marginTop: 18, paddingTop: 16, borderTop: "1px solid var(--line)" }}>
          {[["Nights", "42"], ["Points", "18,650"], ["Tier", "Platinum"]].map(([k, v]) => (
            <div key={k}>
              <div style={{ fontSize: 19 }}>{v}</div>
              <div className="sans" style={{ fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--slate)", marginTop: 3 }}>{k}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="card" style={{ marginBottom: 18 }}>
        <div className="eyebrow" style={{ marginBottom: 12 }}>Details</div>
        {[
          ["Email", "hofmannrobertx2@gmail.com"],
          ["Phone", "+44 7700 900482"],
          ["Preference", "High floor · Still water"],
        ].map(([k, v], i) => (
          <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderTop: i === 0 ? "none" : "1px solid var(--line)" }}>
            <span className="sans" style={{ fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--slate)" }}>{k}</span>
            <span className="sans" style={{ fontSize: 13, color: "var(--ink)" }}>{v}</span>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="eyebrow" style={{ marginBottom: 10 }}>Current stay</div>
        {booking ? (
          <p className="sans" style={{ fontSize: 13.5, color: "var(--ink)", lineHeight: 1.5 }}>
            Room {booking.room} · {booking.checkIn} → {booking.checkOut} · Ref {booking.ref}
          </p>
        ) : (
          <p className="sans" style={{ fontSize: 13.5, color: "var(--slate)" }}>No active reservation.</p>
        )}
      </div>
    </div>
  );
}
