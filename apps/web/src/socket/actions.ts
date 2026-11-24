import type { Ack } from "@app/shared";
import { socket } from "./client.ts";

const ACK_TIMEOUT_MS = 5_000;

// Components send intents through these functions and never touch the socket.
// State changes arrive back as broadcasts, not as return values.

export async function increment(by = 1): Promise<Ack> {
  try {
    // socket.io-client 4.8 types emitWithAck after timeout() as Promise<any>,
    // so the reply type from @app/shared is restated here.
    return (await socket
      .timeout(ACK_TIMEOUT_MS)
      .emitWithAck("counter:increment", { by })) as Ack;
  } catch {
    return { ok: false, error: "The server did not respond" };
  }
}
