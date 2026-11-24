import { useId, useState } from "react";
import { increment } from "../../socket/actions.ts";
import { useConnectionStore } from "../../stores/connectionStore.ts";
import { useCounterStore } from "../../stores/counterStore.ts";
import styles from "./CounterCard.module.css";

export function CounterCard() {
  const value = useCounterStore((s) => s.value);
  const connected = useConnectionStore((s) => s.status === "connected");
  const [error, setError] = useState<string | null>(null);
  const headingId = useId();

  async function handleIncrement() {
    setError(null);
    const res = await increment(1);
    if (!res.ok) setError(res.error);
  }

  return (
    <section className={styles.card} aria-labelledby={headingId}>
      <h2 id={headingId} className={styles.heading}>
        Counter
      </h2>
      <p className={styles.value} aria-live="polite">
        {value ?? "–"}
      </p>
      <button
        type="button"
        className={styles.button}
        onClick={() => void handleIncrement()}
        disabled={!connected}
      >
        Increment
      </button>
      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
      <p className={styles.hint}>
        The value lives on the server. Open this page in a second tab to watch
        it stay in sync.
      </p>
    </section>
  );
}
