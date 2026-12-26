// A placeholder for an ad. The faint landscape behind the label shows that something visual goes
// here, without looking like real content.
// `compact` is the phone size, shorter than the desktop box.
export function AdSlot({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  return (
    <aside
      aria-label="تبلیغات"
      className={`relative ${compact ? "h-55" : "h-95"} items-center justify-center overflow-hidden rounded-2xl border border-line bg-summary select-none ${className}`}
    >
      <Landscape />
      <span className={`relative font-bold text-ad-ink ${compact ? "text-4xl" : "text-5xl"}`}>محل تبلیغات</span>
    </aside>
  );
}

function Landscape() {
  return (
    <svg
      viewBox="0 0 384 380"
      preserveAspectRatio="xMidYMax slice"
      className="pointer-events-none absolute inset-0 size-full text-accent opacity-[0.16] dark:opacity-[0.14]"
      aria-hidden="true"
    >
      <circle cx="270" cy="110" r="44" fill="currentColor" />
      <circle cx="270" cy="110" r="64" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="2 10" />
      <path d="M60 92c8-6 16-6 24 0M88 78c6-5 12-5 18 0" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M0 270 70 205l50 40 80-85 90 95 40-30 54 45v110H0z" fill="currentColor" opacity="0.55" />
      <path d="M0 300c60-30 120-30 190-8s130 20 194-10v98H0z" fill="currentColor" />
      <path d="M150 380c10-30 40-50 70-62" fill="none" stroke="var(--summary)" strokeWidth="6" strokeLinecap="round" strokeDasharray="1 14" />
      <path d="M296 300v-26l16-14 16 14v26z" fill="var(--summary)" />
    </svg>
  );
}
