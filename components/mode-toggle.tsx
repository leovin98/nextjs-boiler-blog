"use client";

import { useTheme } from "next-themes";
import { PiSunDuotone, PiMoonDuotone } from "react-icons/pi";

export function ModeToggle() {
  const { theme, setTheme, systemTheme } = useTheme();

  const currentTheme = theme === "system" ? systemTheme : theme;
  const isDark = currentTheme === "dark";

  return (
    <button
      className="cursor-pointer"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label="Toggle theme"
    >
      {isDark ? (
        <PiSunDuotone className="size-5" />
      ) : (
        <PiMoonDuotone className="size-5" />
      )}
    </button>
  );
}
