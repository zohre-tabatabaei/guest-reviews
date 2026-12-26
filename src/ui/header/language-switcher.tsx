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

// The flag of Iran: green, white and red bands, the red emblem in the middle, and the takbir
// written along the inner edges of the green and red bands (drawn as short white marks at this size).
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
        <g fill="#fff" opacity="0.9">
          <rect x="1.1" y="8.75" width="1.3" height="0.5" />
          <rect x="3.5" y="8.75" width="1.3" height="0.5" />
          <rect x="5.9" y="8.75" width="1.3" height="0.5" />
          <rect x="8.3" y="8.75" width="1.3" height="0.5" />
          <rect x="10.7" y="8.75" width="1.3" height="0.5" />
          <rect x="13.35" y="8.75" width="1.3" height="0.5" />
          <rect x="16" y="8.75" width="1.3" height="0.5" />
          <rect x="18.4" y="8.75" width="1.3" height="0.5" />
          <rect x="20.8" y="8.75" width="1.3" height="0.5" />
          <rect x="23.2" y="8.75" width="1.3" height="0.5" />
          <rect x="25.6" y="8.75" width="1.3" height="0.5" />
          <rect x="1.1" y="18.75" width="1.3" height="0.5" />
          <rect x="3.5" y="18.75" width="1.3" height="0.5" />
          <rect x="5.9" y="18.75" width="1.3" height="0.5" />
          <rect x="8.3" y="18.75" width="1.3" height="0.5" />
          <rect x="10.7" y="18.75" width="1.3" height="0.5" />
          <rect x="13.35" y="18.75" width="1.3" height="0.5" />
          <rect x="16" y="18.75" width="1.3" height="0.5" />
          <rect x="18.4" y="18.75" width="1.3" height="0.5" />
          <rect x="20.8" y="18.75" width="1.3" height="0.5" />
          <rect x="23.2" y="18.75" width="1.3" height="0.5" />
          <rect x="25.6" y="18.75" width="1.3" height="0.5" />
        </g>
        <g fill="#da0000" transform="translate(9.75 9.92) scale(0.085)">
          <path d="M47 88C20 85 10 60 22 38C27 29 33 24 38 22C30 34 28 52 34 66C38 76 43 82 47 88Z" />
          <path d="M53 88C80 85 90 60 78 38C73 29 67 24 62 22C70 34 72 52 66 66C62 76 57 82 53 88Z" />
          <path d="M46 79C33 73 30 56 37 44C36 56 39 68 46 79Z" />
          <path d="M54 79C67 73 70 56 63 44C64 56 61 68 54 79Z" />
          <path d="M48.3 30L50 17L51.7 30L51.7 88L48.3 88Z" />
          <path d="M41 13Q45.5 8 50 13Q54.5 8 59 13L59 15.5Q54.5 10.5 50 15.5Q45.5 10.5 41 15.5Z" />
        </g>
      </g>
      <circle cx="14" cy="14" r="13.5" fill="none" stroke="rgb(0 0 0 / 0.08)" />
    </svg>
  );
}
