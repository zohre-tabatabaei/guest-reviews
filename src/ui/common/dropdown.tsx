"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";

interface DropdownProps {
  label: ReactNode;
  buttonClassName?: string;
  panelClassName?: string;
  ariaLabel?: string;
  children: (close: () => void) => ReactNode;
}

// Small disclosure menu: click to open, closes on outside click, Escape returns focus to the trigger.
export function Dropdown({ label, buttonClassName, panelClassName, ariaLabel, children }: DropdownProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={ariaLabel}
        onClick={() => setOpen((value) => !value)}
        className={buttonClassName}
      >
        {label}
      </button>
      <div
        id={panelId}
        hidden={!open}
        className={`absolute top-full z-30 mt-2 min-w-44 rounded-xl border border-line bg-surface p-1.5 shadow-lg ${panelClassName ?? "right-0"}`}
      >
        {children(() => setOpen(false))}
      </div>
    </div>
  );
}

export const dropdownItemClass =
  "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-right text-sm text-ink hover:bg-surface-2";
