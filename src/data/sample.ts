import type { Theme, ThemeColors } from "../types/types";

export const THEME_PALETTES: Record<Theme, ThemeColors> = {
  "theme-mocha": {
    primary: "#1e1e2e",
    surface: "#181825",
    text: "#cdd6f4",
    muted: "#a6adc8",
    accent: "#cba6f7",
    border: "#313244",
  },
  "theme-berserk": {
    primary: "#0a0a0a",
    surface: "#121212",
    text: "#ffffff",
    muted: "#888888",
    accent: "#e50914",
    border: "#262626",
  },
  "theme-rem": {
    primary: "#0f172a",
    surface: "#1e293b",
    text: "#f8fafc",
    muted: "#94a3b8",
    accent: "#38bdf8",
    border: "#334155",
  },
  "theme-tokyo-night": {
    primary: "#1a1b26",
    surface: "#16161e",
    text: "#a9b1d6",
    muted: "#565f89",
    accent: "#7aa2f7",
    border: "#292e42",
  },
  "theme-dracula": {
    primary: "#282a36",
    surface: "#21222c",
    text: "#f8f8f2",
    muted: "#6272a4",
    accent: "#ff79c6",
    border: "#44475a",
  },
  "theme-cyberpunk": {
    primary: "#0d0f18",
    surface: "#151828",
    text: "#ffffff",
    muted: "#787e9d",
    accent: "#ffe600",
    border: "#23283d",
  },
  "theme-emerald": {
    primary: "#0b130e",
    surface: "#121f17",
    text: "#ecfdf5",
    muted: "#6ee7b7",
    accent: "#10b981",
    border: "#1e3a2b",
  },
  "theme-kanagawa": {
    primary: "#1f1f28",
    surface: "#16161d",
    text: "#dcd7ba",
    muted: "#717c7c",
    accent: "#ffa066",
    border: "#2a2a37",
  },
  "theme-nord": {
    primary: "#2e3440",
    surface: "#242933",
    text: "#eceff4",
    muted: "#d8dee9",
    accent: "#88c0d0",
    border: "#3b4252",
  },
};

export const MAX_FILE_SIZE = 1 * 1024 * 1024;
