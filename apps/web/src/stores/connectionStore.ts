import { create } from "zustand";

export type ConnectionStatus = "connecting" | "connected" | "disconnected";

interface ConnectionState {
  status: ConnectionStatus;
  socketId: string | null;
}

// Written only by socket/wire.ts.
export const useConnectionStore = create<ConnectionState>()(() => ({
  status: "connecting",
  socketId: null,
}));
