import { useThemeStore } from "../../stores/themeStore.ts";
import styles from "./ThemeToggle.module.css";

export function ThemeToggle() {
  const theme = useThemeStore((s) => s.theme);
  const toggle = useThemeStore((s) => s.toggle);
  const next = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={toggle}
      aria-label={`Switch to ${next} theme`}
    >
      {next === "dark" ? "Dark" : "Light"} theme
    </button>
  );
}
