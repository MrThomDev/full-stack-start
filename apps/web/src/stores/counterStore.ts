import { create } from "zustand";

interface CounterState {
  /** The server's value; null until the first counter:state arrives. */
  value: number | null;
}

// Written only by socket/wire.ts.
export const useCounterStore = create<CounterState>()(() => ({ value: null }));
