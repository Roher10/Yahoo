"use client";

import { useState, useRef, useEffect } from "react";

const QUICK = ["Late check-out", "Restaurant booking", "Airport transfer", "Extra towels", "Theatre tickets"];

const REPLIES = {
  default: "Of course. I'll arrange that for you right away and confirm shortly.",
  "Late check-out": "I've requested a 2:00 PM check-out for Room 412. Confirmed — no charge.",
  "Airport transfer": "A car can collect you at the lobby. What time is your departure?",
  "Theatre tickets": "I'd be delighted. Which performance, and for how many guests?",
};

export default function Concierge() {
  const [msgs, setMsgs] = useState([
    { from: "c", text: "Good evening, Robert. How may I assist you during your stay?" },
  ]);
  const [input, setInput] = useState("");
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs]);

  const send = (text) => {
    const t = (text ?? input).trim();
    if (!t) return;
    setInput("");
    setMsgs((m) => [...m, { from: "g", text: t }]);
    setTimeout(() => {
      setMsgs((m) => [...m, { from: "c", text: REPLIES[t] || REPLIES.default }]);
    }, 700);
  };

  return (
    <div className="page" style={{ display: "flex", flexDirection: "column", height: "100%", paddingBottom: 8 }}>
      <div style={{ padding: "18px 0 14px" }}>
        <div className="eyebrow" style={{ marginBottom: 6 }}>Concierge</div>
        <h1 style={{ fontSize: 24, fontWeight: 400 }}>At your service</h1>
      </div>

      <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 10, paddingBottom: 8 }}>
        {msgs.map((m, i) => (
          <div key={i} className="sans" style={{
            alignSelf: m.from === "g" ? "flex-end" : "flex-start",
            maxWidth: "80%", padding: "11px 14px", borderRadius: 2, fontSize: 13.5, lineHeight: 1.45,
            background: m.from === "g" ? "var(--ink)" : "var(--paper)",
            color: m.from === "g" ? "var(--paper)" : "var(--ink)",
            border: m.from === "g" ? "none" : "1px solid var(--line)",
          }}>{m.text}</div>
        ))}
        <div ref={endRef} />
      </div>

      <div style={{ display: "flex", gap: 6, overflowX: "auto", padding: "10px 0" }}>
        {QUICK.map((q) => (
          <button key={q} onClick={() => send(q)} className="sans"
            style={{ flexShrink: 0, padding: "7px 12px", fontSize: 11.5, border: "1px solid var(--champ)", background: "transparent", color: "var(--champ)", borderRadius: 20, cursor: "pointer" }}>
            {q}
          </button>
        ))}
      </div>

      <div style={{ display: "flex", gap: 8 }}>
        <input className="field" placeholder="Type a request…" value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()} />
        <button className="btn" style={{ width: "auto", padding: "0 20px" }} onClick={() => send()}>Send</button>
      </div>
    </div>
  );
}
