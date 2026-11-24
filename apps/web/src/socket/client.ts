import type { ClientToServerEvents, ServerToClientEvents } from "@app/shared";
import { io, type Socket } from "socket.io-client";

export type AppSocket = Socket<ServerToClientEvents, ClientToServerEvents>;

// The app's only socket. Same-origin: Vite proxies /socket.io to the server in
// dev, and the server serves this client in prod. It connects in wireSocket().
export const socket: AppSocket = io({ autoConnect: false });
