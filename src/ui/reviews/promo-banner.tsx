"use client";

import { useToast } from "@/ui/common/toast";
import { SIGN_IN_REQUIRED } from "@/ui/header/header-actions";

export function PromoBanner({ className = "flex" }: { className?: string }) {
  const toast = useToast();

  return (
    <section
      aria-label="امتیاز هدیه برای ثبت نظر"
      className={`relative items-center gap-2.5 overflow-hidden rounded-2xl border border-line bg-summary px-4 py-5 text-ink ${className}`}
    >
      <Doodles />

      <div className="relative flex shrink-0 flex-col items-center gap-1">
        <button
          type="button"
          onClick={() => toast(SIGN_IN_REQUIRED)}
          className="rounded-lg bg-star px-2.5 py-1.5 text-[11px] font-bold whitespace-nowrap text-on-star shadow-sm hover:brightness-95"
        >
          ثبت نظر و امتیاز
        </button>
        <Coins />
      </div>

      <div className="relative min-w-0 flex-1">
        <p className="text-[13.5px] leading-6 font-extrabold">
          به ما <span className="text-accent">امتیاز بده</span>، از ما امتیاز بگیر!
        </p>
        <p className="mt-0.5 text-[10.5px] leading-5 opacity-75">با ثبت نظر و امتیاز تأییدشده، امتیاز هدیه بگیرید</p>
      </div>

      <Illustration />
    </section>
  );
}

function Coins() {
  return (
    <svg width="44" height="22" viewBox="0 0 44 22" aria-hidden="true">
      {[6, 18, 30].map((x, index) => (
        <g key={x} transform={`translate(${x} ${index === 1 ? 2 : 6})`}>
          <ellipse cx="7" cy="7" rx="7" ry="7" fill="#e9a400" />
          <ellipse cx="7" cy="6.2" rx="6" ry="6" fill="#ffd25c" />
          <text x="7" y="9" textAnchor="middle" fontSize="8" fontWeight="700" fill="#9a6400">
            $
          </text>
        </g>
      ))}
    </svg>
  );
}

export function Illustration({ size = 64 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 72 72" className="relative shrink-0" aria-hidden="true">
      <rect x="10" y="16" width="38" height="46" rx="6" fill="#fff" stroke="#c9dbe0" />
      <rect x="16" y="26" width="26" height="4" rx="2" fill="#d8e6ea" />
      <rect x="16" y="34" width="20" height="4" rx="2" fill="#d8e6ea" />
      <rect x="16" y="42" width="24" height="4" rx="2" fill="#d8e6ea" />
      {[14, 23, 32, 41, 50].map((x) => (
        <path
          key={x}
          transform={`translate(${x - 4} 4) scale(0.36)`}
          d="M12 2.6l2.82 5.72 6.31.92-4.57 4.45 1.08 6.28L12 17.01l-5.64 2.96 1.08-6.28L2.87 9.24l6.31-.92L12 2.6z"
          fill="#f5a00b"
        />
      ))}
      <rect x="40" y="44" width="24" height="20" rx="3" fill="#f08a24" />
      <rect x="38" y="40" width="28" height="7" rx="2" fill="#f6a24f" />
      <rect x="50" y="40" width="4" height="24" fill="#ffd25c" />
      <path d="M52 40c-3-6-10-6-8-1 1 2 5 1 8 1zm0 0c3-6 10-6 8-1-1 2-5 1-8 1z" fill="#ffd25c" />
    </svg>
  );
}

function Doodles() {
  return (
    <svg className="pointer-events-none absolute inset-0 size-full opacity-[0.18]" aria-hidden="true">
      <g fill="none" stroke="#4d7f86" strokeWidth="1.2" strokeLinecap="round">
        <path d="M30 18l10 4-10 4 2-4z" />
        <path d="M70 92c18-10 30-8 44 2" strokeDasharray="3 4" />
        <path d="M250 20c10 8 26 8 34-2" strokeDasharray="3 4" />
        <circle cx="356" cy="22" r="7" />
        <path d="M330 96l10 4-10 4 2-4z" />
        <circle cx="210" cy="104" r="5" />
      </g>
    </svg>
  );
}
