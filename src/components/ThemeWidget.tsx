import { useContext } from "react";
import { THEME_PALETTES } from "../data/sample";
import type { Theme } from "../types/types";
import { AppContext } from "../contexts/AppContext";

interface ThemeWidgetProps {
  theme: Theme;
}

export default function ThemeWidget({ theme }: ThemeWidgetProps) {
  const { saveSettings } = useContext(AppContext);
  const colors = THEME_PALETTES[theme];

  return (
    <div
      style={{ backgroundColor: colors.surface, borderColor: colors.border }}
      className="p-4 rounded-xl border cursor-pointer aspect-square hover:scale-110 transition-all ease-in-out"
      onClick={() => saveSettings(theme)}
    >
      <div className="flex gap-2 mb-2 *:border *:border-white">
        <span
          className="size-8 lg:size-15 rounded-full"
          style={{ backgroundColor: colors.primary }}
        />
        <span
          className="size-8 lg:size-15 rounded-full"
          style={{ backgroundColor: colors.surface }}
        />
        <span
          className="size-8 lg:size-15 rounded-full"
          style={{ backgroundColor: colors.accent }}
        />
      </div>
      <span
        className="capitalize font-bold text-2xl lg:text-3xl"
        style={{ color: colors.text }}
      >
        {theme.replace("theme-", "")}
      </span>
    </div>
  );
}
