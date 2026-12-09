import { palettes, themedColors } from "@app/tokens";
import { Section } from "../Section/Section.tsx";
import styles from "./ColorGrid.module.css";

// Swatches are painted with the token's own CSS variable, so the grid always
// matches tokens.css and follows the active theme.
const fill = (cssVar: string) => ({ background: `var(${cssVar})` });

export function ColorGrid() {
  return (
    <Section title="Colors">
      <div className={styles.group}>
        <h3 className={styles.subheading}>Primitive palettes</h3>
        {palettes.map((palette) => (
          <div key={palette.name} className={styles.palette}>
            <h4 className={styles.paletteName}>{palette.name}</h4>
            <ul className={styles.swatches}>
              {palette.tokens.map((token) => (
                <li key={token.name} className={styles.swatch}>
                  <span className={styles.chip} style={fill(token.cssVar)} />
                  <span className={styles.name}>{token.name}</span>
                  <span className={styles.value}>{token.value}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className={styles.group}>
        <h3 className={styles.subheading}>Semantic colors</h3>
        <ul className={styles.swatches}>
          {themedColors.map((token) => (
            <li key={token.name} className={styles.swatch}>
              <span className={styles.chip} style={fill(token.cssVar)} />
              <span className={styles.name}>{token.name}</span>
              <span className={styles.value}>light {token.light}</span>
              <span className={styles.value}>dark {token.dark}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
