import { create } from "zustand";

export type Theme = "light" | "dark";

// Must match the inline script in index.html.
const STORAGE_KEY = "theme";

interface ThemeState {
  theme: Theme;
  toggle: () => void;
}

const initial: Theme =
  document.documentElement.dataset.theme === "dark" ? "dark" : "light";

// The theme is a local view preference, so unlike server state it lives only
// on the client.
export const useThemeStore = create<ThemeState>()((set, get) => ({
  theme: initial,
  toggle: () => {
    const theme: Theme = get().theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Storage can be unavailable (private mode, blocked site data); the toggle still works.
    }
    set({ theme });
  },
}));
