"use client";

import { useToast } from "@/ui/common/toast";
import { LanguageSwitcher } from "./language-switcher";
import { ThemeToggle } from "./theme-toggle";

export const SIGN_IN_REQUIRED = "برای این کار باید وارد حساب کاربری شوید. ورود در این نمونه ساخته نشده است.";

interface AccountLinksProps {
  className?: string;
  // "large" is for the phone menu, where these sit under the site links and need a bigger tap area.
  size?: "small" | "large";
}

export function AccountLinks({ className = "", size = "small" }: AccountLinksProps) {
  const toast = useToast();
  const sizeClass = size === "large" ? "gap-3 text-base" : "gap-2 text-sm";
  const buttonClass = size === "large" ? "px-2 py-2 hover:text-ink" : "hover:text-ink";
  return (
    <div className={`items-center text-muted ${sizeClass} ${className}`}>
      <button type="button" onClick={() => toast(SIGN_IN_REQUIRED)} className={buttonClass}>
        ورود
      </button>
      <span aria-hidden="true" className="text-line">
        |
      </span>
      <button type="button" onClick={() => toast(SIGN_IN_REQUIRED)} className={buttonClass}>
        ثبت نام
      </button>
    </div>
  );
}

export function HeaderUtilities() {
  const toast = useToast();
  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        aria-label="امتیازهای من"
        onClick={() => toast(SIGN_IN_REQUIRED)}
        className="flex size-7 items-center justify-center rounded-full bg-linear-to-b from-[#ffd25c] to-[#e9a400] text-[13px] font-bold text-[#7a4a00] shadow-[inset_0_-2px_0_rgba(0,0,0,0.12)]"
      >
        <span aria-hidden="true">$</span>
      </button>
      <ThemeToggle />
      <LanguageSwitcher />
    </div>
  );
}
