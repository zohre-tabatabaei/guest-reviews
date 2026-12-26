"use client";

import { useRef, useState, type ReactNode } from "react";
import { ChevronDownIcon } from "@/ui/common/icons";
import { AdSlot } from "./ad-slot";
import { Illustration, PromoBanner } from "./promo-banner";

type Panel = "promo" | "ad";

// Phones only. The banner and the ad sit under the summary as two small buttons side by side,
// so they stay in sight without pushing the reviews down. Tapping one opens its box below the row.
export function MobileExtras({ className = "" }: { className?: string }) {
  const [open, setOpen] = useState<Panel | null>(null);
  const rowRef = useRef<HTMLDivElement>(null);

  const toggle = (panel: Panel) => {
    const opening = open !== panel;
    setOpen(opening ? panel : null);
    if (!opening) return;
    // Bring the row and the box that just opened to the top of the screen, once it has rendered.
    requestAnimationFrame(() => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      rowRef.current?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    });
  };

  return (
    <div ref={rowRef} className={`scroll-mt-4 ${className}`}>
      <div className="grid grid-cols-2 gap-3">
        <ExtraButton panel="promo" open={open} onToggle={toggle} icon={<Illustration size={30} />}>
          امتیاز بگیر
        </ExtraButton>
        <ExtraButton panel="ad" open={open} onToggle={toggle} icon={<MegaphoneIcon />}>
          محل تبلیغات
        </ExtraButton>
      </div>

      <div id="extra-promo" hidden={open !== "promo"} className="mt-3">
        <PromoBanner />
      </div>
      <div id="extra-ad" hidden={open !== "ad"} className="mt-3">
        <AdSlot compact className="flex" />
      </div>
    </div>
  );
}

interface ExtraButtonProps {
  panel: Panel;
  open: Panel | null;
  onToggle: (panel: Panel) => void;
  icon: ReactNode;
  children: ReactNode;
}

function ExtraButton({ panel, open, onToggle, icon, children }: ExtraButtonProps) {
  const expanded = open === panel;
  return (
    <button
      type="button"
      aria-expanded={expanded}
      aria-controls={`extra-${panel}`}
      onClick={() => onToggle(panel)}
      className={`flex h-12 items-center gap-2 rounded-2xl border bg-summary ps-2 pe-3 text-[13px] font-bold text-ink transition-colors ${
        expanded ? "border-ink/40" : "border-line"
      }`}
    >
      <span className="flex size-8 shrink-0 items-center justify-center">{icon}</span>
      <span className="min-w-0 flex-1 truncate text-start">{children}</span>
      <ChevronDownIcon
        size={15}
        className={`shrink-0 text-muted transition-transform ${expanded ? "rotate-180" : ""}`}
      />
    </button>
  );
}

function MegaphoneIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      className="text-accent"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 10v4a1 1 0 0 0 1 1h2l5 4V5L6 9H4a1 1 0 0 0-1 1z" fill="currentColor" fillOpacity="0.2" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
    </svg>
  );
}
