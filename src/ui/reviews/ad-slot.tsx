// A placeholder for an ad.
export function AdSlot({ className = "" }: { className?: string }) {
  return (
    <aside
      aria-label="تبلیغات"
      className={`flex h-95 items-center justify-center rounded-2xl bg-ad select-none ${className}`}
    >
      <span className="text-5xl font-bold text-ad-ink">محل تبلیغات</span>
    </aside>
  );
}
