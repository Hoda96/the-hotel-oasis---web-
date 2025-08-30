"use client";

import { createContext, useContext, useState } from "react";

const initialState = { from: undefined, to: undefined };

const ReservationContext = createContext<{
  range: { from: undefined; to: undefined };
  setRange: React.Dispatch<React.SetStateAction<{ from: undefined; to: undefined }>>;
  resetRange: () => void
} | undefined>(undefined);

function ReservationProvider({ children }: { children: React.ReactNode }) {
  const [range, setRange] = useState(initialState);

  function resetRange() {
    setRange(initialState)
  }

  return (
    <ReservationContext.Provider value={{ range, setRange, resetRange }}>
      {children}
    </ReservationContext.Provider>
  );
}

function useReservation() {
  const context = useContext(ReservationContext);
  if (!context || context === undefined)
    throw new Error("Context is used out of the provider :(");
  return context;
}

export { ReservationProvider, useReservation };
