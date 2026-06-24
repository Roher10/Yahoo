"use client";

import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import { PageHeader } from "@/components/Chrome";
import { ROOMS } from "@/lib/data";

function nights(a, b) {
  if (!a || !b) return 0;
  const d = (new Date(b) - new Date(a)) / 86400000;
  return d > 0 ? d : 0;
}

const fmt = (s) =>
  s ? new Date(s + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short" }) : "";

export default function Book() {
  const router = useRouter();
  const { draft, setDraft, setBooking } = useStore();

  const n = nights(draft.checkIn, draft.checkOut);
  const room = ROOMS.find((r) => r.id === draft.roomId);
  const total = n * (room?.rate || 0);
  const valid = n > 0 && draft.guests > 0;

  const confirm = () => {
    setBooking({
      ...draft,
      room: "412",
      nights: n,
      total,
      checkIn: fmt(draft.checkIn),
      checkOut: fmt(draft.checkOut),
      ref: "FS-" + Math.random().toString(36).slice(2, 8).toUpperCase(),
    });
    router.push("/confirmation");
  };

  return (
    <div className="page">
      <PageHeader eyebrow="Reservation" title="Plan your stay" sub="Select dates, guests and your room." />

      <div style={{ display: "flex", gap: 10, marginBottom: 18 }}>
        <div style={{ flex: 1 }}>
          <label className="label">Check-in</label>
          <input type="date" className="field" value={draft.checkIn}
            onChange={(e) => setDraft({ ...draft, checkIn: e.target.value })} />
        </div>
        <div style={{ flex: 1 }}>
          <label className="label">Check-out</label>
          <input type="date" className="field" value={draft.checkOut}
            onChange={(e) => setDraft({ ...draft, checkOut: e.target.value })} />
        </div>
      </div>

      <div style={{ marginBottom: 24 }}>
        <label className="label">Guests</label>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <button className="btn-ghost btn" style={{ width: 46, padding: 12 }}
            onClick={() => setDraft({ ...draft, guests: Math.max(1, draft.guests - 1) })}>–</button>
          <span style={{ fontSize: 22, minWidth: 28, textAlign: "center" }}>{draft.guests}</span>
          <button className="btn-ghost btn" style={{ width: 46, padding: 12 }}
            onClick={() => setDraft({ ...draft, guests: Math.min(6, draft.guests + 1) })}>+</button>
        </div>
      </div>

      <label className="label">Room type</label>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 24 }}>
        {ROOMS.map((r) => {
          const sel = draft.roomId === r.id;
          return (
            <button key={r.id} onClick={() => setDraft({ ...draft, roomId: r.id })}
              className="card" style={{ textAlign: "left", cursor: "pointer", borderColor: sel ? "var(--champ)" : "var(--line)", borderWidth: sel ? 2 : 1, padding: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <div style={{ fontSize: 17 }}>{r.name}</div>
                <div className="sans" style={{ fontSize: 13, color: "var(--champ)" }}>€{r.rate.toLocaleString()}<span style={{ color: "var(--slate)" }}>/night</span></div>
              </div>
              <div className="sans" style={{ fontSize: 12, color: "var(--slate)", marginTop: 5 }}>{r.desc}</div>
            </button>
          );
        })}
      </div>

      {n > 0 && (
        <div className="sans" style={{ display: "flex", justifyContent: "space-between", padding: "0 2px 16px", fontSize: 14 }}>
          <span style={{ color: "var(--slate)" }}>{n} {n === 1 ? "night" : "nights"} · {room?.name}</span>
          <span style={{ color: "var(--ink)" }}>€{total.toLocaleString()}</span>
        </div>
      )}

      <button className="btn" disabled={!valid} onClick={confirm}>
        Review & confirm
      </button>
    </div>
  );
}
