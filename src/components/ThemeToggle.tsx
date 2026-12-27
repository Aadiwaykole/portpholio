"use client";

import { useEffect, useState } from "react";
import { HiOutlineMoon, HiOutlineSun } from "react-icons/hi2";

type Theme = "dark" | "light";

/** Sun/moon button that switches between dark and light, and remembers the choice. */
export function ThemeToggle() {
  // null until the browser tells us the current theme (avoids a wrong icon on first paint)
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  }, []);

  function toggle() {
    const next: Theme = theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // storage can be blocked (private mode): the theme still changes for this visit
    }
    setTheme(next);
  }

  const label = theme === "light" ? "Switch to dark theme" : "Switch to light theme";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="flex size-11 items-center justify-center rounded-lg border border-line text-muted transition-colors duration-200 hover:border-accent/60 hover:text-accent"
    >
      {theme === "light" ? <HiOutlineMoon className="size-5" aria-hidden /> : <HiOutlineSun className="size-5" aria-hidden />}
    </button>
  );
}

// Start with the paper palette unless the visitor has chosen dark mode.
export const themeScript = `try{if(localStorage.getItem("theme")==="dark")document.documentElement.dataset.theme="dark"}catch{}`;
