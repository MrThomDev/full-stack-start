import { ConnectionIndicator } from "../ConnectionIndicator/ConnectionIndicator.tsx";
import { ThemeToggle } from "../ThemeToggle/ThemeToggle.tsx";
import styles from "./Header.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <p className={styles.name}>full-stack-start</p>
        <div className={styles.actions}>
          <ConnectionIndicator />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
