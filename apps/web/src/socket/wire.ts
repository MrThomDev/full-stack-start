import { useConnectionStore } from "../stores/connectionStore.ts";
import { useCounterStore } from "../stores/counterStore.ts";
import { socket } from "./client.ts";

/** Routes socket events into stores, then connects. Call once, at startup. */
export function wireSocket() {
  socket.on("connect", () => {
    useConnectionStore.setState({ status: "connected" });
  });
  socket.on("disconnect", () => {
    useConnectionStore.setState({ status: "disconnected", socketId: null });
  });
  socket.on("server:hello", ({ socketId }) => {
    useConnectionStore.setState({ socketId });
  });
  socket.on("counter:state", ({ value }) => {
    useCounterStore.setState({ value });
  });

  socket.connect();
}
