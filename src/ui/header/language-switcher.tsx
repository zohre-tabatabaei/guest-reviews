"use client";

import { Dropdown, dropdownItemClass } from "@/ui/common/dropdown";
import { CheckIcon } from "@/ui/common/icons";
import { useToast } from "@/ui/common/toast";

// Each name is written in its own language and marked with lang, so screen readers pronounce it right.
const LANGUAGES = [
  { code: "fa", short: "FA", name: "فارسی", dir: "rtl", notReady: null },
  { code: "en", short: "EN", name: "English", dir: "ltr", notReady: "نسخه انگلیسی سایت هنوز آماده نیست." },
  { code: "ar", short: "AR", name: "العربية", dir: "rtl", notReady: "نسخه عربی سایت هنوز آماده نیست." },
] as const;

const CURRENT = LANGUAGES[0];

export function LanguageSwitcher() {
  const toast = useToast();

  return (
    <Dropdown
      ariaLabel={`زبان: ${CURRENT.name}`}
      panelClassName="left-0"
      buttonClassName="flex size-7 items-center justify-center rounded-full"
      label={<IranFlag />}
    >
      {(close) => (
        <ul>
          {LANGUAGES.map((language) => {
            const current = language.code === CURRENT.code;
            return (
              <li key={language.code}>
                <button
                  type="button"
                  aria-current={current ? "true" : undefined}
                  onClick={() => {
                    close();
                    if (language.notReady) toast(language.notReady);
                  }}
                  className={`${dropdownItemClass} justify-between`}
                >
                  <span lang={language.code} dir={language.dir}>
                    {language.name}
                  </span>
                  <span className="flex items-center gap-2 text-xs text-muted">
                    {current && <CheckIcon size={15} className="text-ink" />}
                    <span lang="en">{language.short}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </Dropdown>
  );
}

function IranFlag() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
      <clipPath id="flag-circle">
        <circle cx="14" cy="14" r="14" />
      </clipPath>
      <g clipPath="url(#flag-circle)">
        <rect width="28" height="9.5" fill="#239f40" />
        <rect y="9.5" width="28" height="9" fill="#fff" />
        <rect y="18.5" width="28" height="9.5" fill="#da0000" />
        <path d="M14 11.2c-1.5.6-1.9 2.4-.9 3.5-1-.2-1.6-1-1.6-1.9 0 1.4 1 2.5 2.5 2.7 1.5-.2 2.5-1.3 2.5-2.7 0 .9-.6 1.7-1.6 1.9 1-1.1.6-2.9-.9-3.5z" fill="#da0000" />
      </g>
      <circle cx="14" cy="14" r="13.5" fill="none" stroke="rgb(0 0 0 / 0.08)" />
    </svg>
  );
}
