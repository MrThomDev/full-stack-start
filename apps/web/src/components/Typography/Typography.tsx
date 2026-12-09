import { fontFamily, fontSize } from "@app/tokens";
import { Section } from "../Section/Section.tsx";
import styles from "./Typography.module.css";

const SAMPLE = "The quick brown fox jumps over the lazy dog";

export function Typography() {
  return (
    <Section title="Typography">
      <div className={styles.group}>
        <h3 className={styles.subheading}>Font families</h3>
        <ul className={styles.rows}>
          {fontFamily.map((token) => (
            <li key={token.name} className={styles.row}>
              <span className={styles.label}>{token.name}</span>
              <span
                className={styles.sample}
                style={{ fontFamily: `var(${token.cssVar})` }}
              >
                {SAMPLE}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.group}>
        <h3 className={styles.subheading}>Font sizes</h3>
        <ul className={styles.rows}>
          {fontSize.map((token) => (
            <li key={token.name} className={styles.row}>
              <span className={styles.label}>
                {token.name} · {token.value}
              </span>
              <span
                className={styles.sample}
                style={{ fontSize: `var(${token.cssVar})` }}
              >
                {SAMPLE}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
