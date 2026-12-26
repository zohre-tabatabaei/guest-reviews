"use client";

import { Dropdown, dropdownItemClass } from "@/ui/common/dropdown";
import { CheckIcon, ChevronDownIcon, GlobeIcon } from "@/ui/common/icons";
import { useToast } from "@/ui/common/toast";

// A globe, not a flag: a flag stands for a country, and these languages are each spoken in several.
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
      buttonClassName="flex h-8 items-center gap-1.5 rounded-full border border-line ps-2 pe-2.5 text-xs font-semibold text-ink hover:bg-surface-2"
      label={
        <>
          <GlobeIcon size={15} className="text-muted" />
          <span lang="en">{CURRENT.short}</span>
          <ChevronDownIcon size={13} className="text-muted" />
        </>
      }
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
