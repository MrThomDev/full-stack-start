import {
  useConnectionStore,
  type ConnectionStatus,
} from "../../stores/connectionStore.ts";
import styles from "./ConnectionIndicator.module.css";

const LABELS: Record<ConnectionStatus, string> = {
  connecting: "Connecting…",
  connected: "Connected",
  disconnected: "Disconnected",
};

export function ConnectionIndicator() {
  const status = useConnectionStore((s) => s.status);
  const socketId = useConnectionStore((s) => s.socketId);

  return (
    <div className={styles.indicator} data-status={status} role="status">
      <span className={styles.dot} aria-hidden="true" />
      <span>{LABELS[status]}</span>
      {socketId && (
        <code className={styles.id} title="Socket id">
          {socketId}
        </code>
      )}
    </div>
  );
}
