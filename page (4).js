"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { ROOMS } from "@/lib/data";

export default function KeyPage() {
  const { booking } = useStore();
  const [unlocked, setUnlocked] = useState(false);
  const [holding, setHolding] = useState(false);
  const [progress, setProgress] = useState(0);
  const [toast, setToast] = useState(null);
  const [door, setDoor] = useState("Room");
  const timer = useRef(null);
  const release = useRef(null);

  const start = () => {
    if (unlocked) return;
    setHolding(true);
    const t0 = Date.now();
    timer.current = setInterval(() => {
      const p = Math.min(1, (Date.now() - t0) / 1100);
      setProgress(p);
      if (p >= 1) {
        clearInterval(timer.current);
        setUnlocked(true);
        setHolding(false);
        setToast(`${door} unlocked`);
        clearTimeout(release.current);
        release.current = setTimeout(() => { setUnlocked(false); setProgress(0); }, 4500);
      }
    }, 16);
  };
  const end = () => {
    if (unlocked) return;
    clearInterval(timer.current);
    setHolding(false);
    setProgress(0);
  };

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);
  useEffect(() => () => { clearInterval(timer.current); clearTimeout(release.current); }, []);

  if (!booking) {
    return (
      <div className="page" style={{ textAlign: "center", paddingTop: 80 }}>
        <div className="eyebrow" style={{ marginBottom: 12 }}>Key inactive</div>
        <p style={{ fontSize: 15, color: "var(--slate)", marginBottom: 22, lineHeight: 1.5 }}>
          Your digital key appears once you have a reservation.
        </p>
        <Link href="/book" className="btn" style={{ display: "inline-block", textDecoration: "none", padding: "15px 30px" }}>
          Reserve a room
        </Link>
      </div>
    );
  }

  const room = ROOMS.find((r) => r.id === booking.roomId);
  const ring = 2 * Math.PI * 86;

  return (
    <div className="page" style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ width: "100%", textAlign: "center", padding: "20px 0 14px" }}>
        <div className="eyebrow" style={{ marginBottom: 8 }}>Digital Key</div>
        <h1 style={{ fontSize: 28, fontWeight: 400 }}>Room {booking.room}</h1>
        <p style={{ fontSize: 13.5, color: "var(--slate)", marginTop: 5 }}>{room?.name}</p>
      </div>

      <div className="sans" style={{ display: "flex", gap: 8, width: "100%", margin: "10px 0 22px" }}>
        {["Room", "Spa", "Lounge", "Garage"].map((d) => (
          <button key={d} onClick={() => !holding && !unlocked && setDoor(d)}
            style={{
              flex: 1, padding: "9px 0", fontSize: 11, letterSpacing: "0.05em",
              border: `1px solid ${door === d ? "var(--champ)" : "var(--line)"}`,
              background: door === d ? "var(--champ)" : "transparent",
              color: door === d ? "var(--paper)" : "var(--slate)",
              borderRadius: 2, cursor: "pointer", transition: "all .2s",
            }}>{d}</button>
        ))}
      </div>

      <div
        onMouseDown={start} onMouseUp={end} onMouseLeave={end}
        onTouchStart={(e) => { e.preventDefault(); start(); }} onTouchEnd={end}
        style={{ position: "relative", width: 220, height: 220, cursor: unlocked ? "default" : "pointer", userSelect: "none", WebkitTapHighlightColor: "transparent" }}
      >
        <svg width="220" height="220" viewBox="0 0 220 220" style={{ transform: "rotate(-90deg)" }}>
          <circle cx="110" cy="110" r="86" fill="none" stroke="var(--line)" strokeWidth="1.5" />
          <circle cx="110" cy="110" r="86" fill="none"
            stroke={unlocked ? "var(--green)" : "var(--champ)"} strokeWidth="2.5"
            strokeDasharray={ring} strokeDashoffset={ring * (1 - (unlocked ? 1 : progress))}
            strokeLinecap="round" style={{ transition: holding ? "none" : "stroke-dashoffset .4s, stroke .4s" }} />
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none" style={{ marginBottom: 10 }}>
            {unlocked
              ? <path d="M7 11V8a5 5 0 019.9-1M5 11h14v9H5z" stroke="var(--green)" strokeWidth="1.3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              : <path d="M7 11V7a5 5 0 0110 0v4M5 11h14v9H5z" stroke="var(--ink)" strokeWidth="1.3" fill="none" strokeLinecap="round" strokeLinejoin="round" />}
          </svg>
          <div className="sans" style={{ fontSize: 16, color: unlocked ? "var(--green)" : "var(--ink)", letterSpacing: "0.04em" }}>
            {unlocked ? "Unlocked" : holding ? "Hold…" : "Hold to unlock"}
          </div>
          <div className="sans" style={{ fontSize: 11.5, color: "var(--slate)", marginTop: 4 }}>{door}</div>
        </div>
      </div>

      <div className="sans" style={{ marginTop: 24, fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--slate)" }}>
        Key {booking.ref}
      </div>
      <p className="sans" style={{ fontSize: 11.5, color: "var(--slate)", marginTop: 12, textAlign: "center", maxWidth: 260, lineHeight: 1.5 }}>
        Hold your phone near the reader and press to unlock.
      </p>

      {toast && (
        <div className="sans" style={{ position: "absolute", bottom: 20, left: "50%", transform: "translateX(-50%)", background: "var(--ink)", color: "var(--paper)", padding: "12px 22px", borderRadius: 2, fontSize: 13, letterSpacing: "0.04em", boxShadow: "0 8px 30px rgba(0,0,0,0.18)", zIndex: 30 }}>
          {toast}
        </div>
      )}
    </div>
  );
}
