"use client";

import { useSyncExternalStore } from "react";
import { MoonIcon, SunIcon } from "@/ui/common/icons";

type Theme = "light" | "dark";

// The theme lives on <html data-theme>, set before paint by the inline script in the root layout.
// Reading it through useSyncExternalStore keeps the switch in step without a hydration mismatch.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

const readTheme = (): Theme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, readTheme, () => "light" as Theme);
  const isDark = theme === "dark";

  const toggle = () => {
    const next: Theme = isDark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Private mode: the choice still applies for this visit.
    }
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="حالت تاریک"
      onClick={toggle}
      className="relative flex h-7 w-13 shrink-0 items-center rounded-full border border-line bg-surface-2 px-0.5 transition-colors"
    >
      <span
        className={`flex size-6 items-center justify-center rounded-full bg-ink text-surface shadow-sm transition-transform duration-200 ${
          isDark ? "-translate-x-6" : "translate-x-0"
        }`}
      >
        {isDark ? <MoonIcon size={14} /> : <SunIcon size={14} />}
      </span>
      <span className={`absolute ${isDark ? "right-1.5" : "left-1.5"} text-subtle`}>
        {isDark ? <SunIcon size={13} /> : <MoonIcon size={13} />}
      </span>
    </button>
  );
}
