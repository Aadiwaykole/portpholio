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

/**
 * Runs in <head> before the page is drawn, so there is no flash of the wrong theme.
 * Uses the saved choice, otherwise the visitor's device setting (dark is the default).
 */
export const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="dark"}})();`;
