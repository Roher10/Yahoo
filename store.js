"use client";

import { createContext, useContext, useState } from "react";

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [booking, setBooking] = useState(null); // confirmed booking
  const [draft, setDraft] = useState({
    checkIn: "",
    checkOut: "",
    guests: 2,
    roomId: "park",
  });

  const value = { booking, setBooking, draft, setDraft };
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
