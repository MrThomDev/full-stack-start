import { palettes, themedColors } from "@app/tokens";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ColorGrid } from "./ColorGrid.tsx";

afterEach(cleanup);

describe("ColorGrid", () => {
  it("renders a swatch for every primitive and semantic color token", () => {
    render(<ColorGrid />);

    const names = [
      ...palettes.flatMap((p) => p.tokens.map((t) => t.name)),
      ...themedColors.map((t) => t.name),
    ];
    for (const name of names) {
      expect(screen.getByText(name)).toBeDefined();
    }
    expect(screen.getAllByRole("listitem")).toHaveLength(names.length);
  });
});
