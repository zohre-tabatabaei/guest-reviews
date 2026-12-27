"use client";

import Link from "next/link";
import { ChevronDownIcon } from "@/ui/common/icons";
import { Dropdown, dropdownItemClass } from "@/ui/common/dropdown";
import { NAV_ITEMS } from "./nav-items";

const itemClass = "flex items-center gap-1 rounded-lg px-2.5 py-2 text-[15px] text-ink hover:bg-surface-2";

export function MainNav() {
  return (
    <nav aria-label="منوی اصلی" className="hidden xl:block">
      <ul className="flex items-center gap-1">
        {NAV_ITEMS.map((item) => (
          <li key={item.label}>
            {item.children ? (
              <Dropdown
                buttonClassName={itemClass}
                label={
                  <>
                    {item.label}
                    <ChevronDownIcon size={14} className="text-muted" />
                  </>
                }
              >
                {(close) => (
                  <ul>
                    {item.children!.map((child) => (
                      <li key={child.href}>
                        <Link href={child.href} prefetch={false} onClick={close} className={dropdownItemClass}>
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </Dropdown>
            ) : (
              <Link href={item.href!} prefetch={false} className={itemClass}>
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
