"use client";

import { useState } from "react";
import { PageHeader } from "@/components/Chrome";

const VENUES = [
  { name: "Le Cinq", desc: "Three Michelin stars · French haute cuisine", hours: "7:00–10:00 PM" },
  { name: "L'Orangerie", desc: "One Michelin star · Seasonal tasting", hours: "12:30–2:00 PM" },
  { name: "Le George", desc: "Mediterranean · À la carte", hours: "12:00–10:30 PM" },
  { name: "La Galerie", desc: "Afternoon tea & champagne", hours: "3:00–6:00 PM" },
];

const TIMES = ["6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM"];

export default function Dining() {
  const [venue, setVenue] = useState(null);
  const [time, setTime] = useState(null);
  const [party, setParty] = useState(2);
  const [booked, setBooked] = useState(null);

  if (booked) {
    return (
      <div className="page" style={{ textAlign: "center", paddingTop: 60 }}>
        <div className="eyebrow" style={{ marginBottom: 10 }}>Table reserved</div>
        <h1 style={{ fontSize: 26, fontWeight: 400, marginBottom: 8 }}>{booked.venue}</h1>
        <p className="sans" style={{ fontSize: 14, color: "var(--slate)", marginBottom: 26 }}>
          {booked.time} · {booked.party} guests
        </p>
        <button className="btn btn-ghost" onClick={() => { setBooked(null); setVenue(null); setTime(null); }}>
          Reserve another table
        </button>
      </div>
    );
  }

  return (
    <div className="page">
      <PageHeader eyebrow="Dining" title="Reserve a table" sub="Four restaurants and salons on property." />

      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 22 }}>
        {VENUES.map((v) => {
          const sel = venue === v.name;
          return (
            <button key={v.name} onClick={() => setVenue(v.name)} className="card"
              style={{ textAlign: "left", cursor: "pointer", borderColor: sel ? "var(--champ)" : "var(--line)", borderWidth: sel ? 2 : 1, padding: 16 }}>
              <div style={{ fontSize: 17 }}>{v.name}</div>
              <div className="sans" style={{ fontSize: 12, color: "var(--slate)", marginTop: 5 }}>{v.desc}</div>
              <div className="sans" style={{ fontSize: 11, color: "var(--champ)", marginTop: 6, letterSpacing: "0.08em" }}>{v.hours}</div>
            </button>
          );
        })}
      </div>

      {venue && (
        <>
          <label className="label">Party size</label>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
            <button className="btn btn-ghost" style={{ width: 46, padding: 12 }} onClick={() => setParty(Math.max(1, party - 1))}>–</button>
            <span style={{ fontSize: 22, minWidth: 28, textAlign: "center" }}>{party}</span>
            <button className="btn btn-ghost" style={{ width: 46, padding: 12 }} onClick={() => setParty(Math.min(12, party + 1))}>+</button>
          </div>

          <label className="label">Time</label>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 24 }}>
            {TIMES.map((t) => (
              <button key={t} onClick={() => setTime(t)} className="sans"
                style={{ padding: "11px 0", fontSize: 12.5, border: `1px solid ${time === t ? "var(--champ)" : "var(--line)"}`, background: time === t ? "var(--champ)" : "transparent", color: time === t ? "var(--paper)" : "var(--slate)", borderRadius: 2, cursor: "pointer" }}>
                {t}
              </button>
            ))}
          </div>

          <button className="btn" disabled={!time} onClick={() => setBooked({ venue, time, party })}>
            Confirm table
          </button>
        </>
      )}
    </div>
  );
}
