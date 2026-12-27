"use client";

import Link from "next/link";
import { useRef } from "react";
import { ChevronDownIcon, CloseIcon, MenuIcon } from "@/ui/common/icons";
import { AccountLinks } from "./header-actions";
import { NAV_ITEMS } from "./nav-items";

// A modal <dialog> gives focus trapping, Escape to close and an inert page behind it for free.
export function MobileMenu() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const close = () => dialogRef.current?.close();

  return (
    <div className="xl:hidden">
      <button
        type="button"
        aria-label="باز کردن منو"
        onClick={() => dialogRef.current?.showModal()}
        className="flex size-10 items-center justify-center rounded-lg hover:bg-surface-2"
      >
        <MenuIcon size={22} />
      </button>

      <dialog
        ref={dialogRef}
        aria-label="منو"
        onClick={(event) => event.target === dialogRef.current && close()}
        className="drawer inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(320px,85vw)] max-w-none bg-surface p-0 text-ink"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-end border-b border-line px-4 py-3">
            <button
              type="button"
              aria-label="بستن منو"
              onClick={close}
              className="flex size-9 items-center justify-center rounded-lg hover:bg-surface-2"
            >
              <CloseIcon />
            </button>
          </div>
          <nav aria-label="منوی اصلی" className="flex-1 overflow-y-auto px-2 py-3">
            <ul>
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  {item.children ? (
                    <details className="group">
                      <summary className="flex cursor-pointer list-none items-center justify-between rounded-lg px-3 py-3 hover:bg-surface-2">
                        {item.label}
                        <ChevronDownIcon size={16} className="text-muted transition-transform group-open:rotate-180" />
                      </summary>
                      <ul className="mb-1 me-3 border-e border-line">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link href={child.href} prefetch={false} onClick={close} className="block rounded-lg px-4 py-2.5 text-sm text-muted hover:bg-surface-2 hover:text-ink">
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </details>
                  ) : (
                    <Link href={item.href!} prefetch={false} onClick={close} className="block rounded-lg px-3 py-3 hover:bg-surface-2">
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
            {/* After the links: the menu is opened mostly to go somewhere, and signing in comes second. */}
            <AccountLinks size="large" className="mt-4 flex justify-center px-3 pb-2" />
          </nav>
        </div>
      </dialog>
    </div>
  );
}
