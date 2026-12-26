"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useOptimistic, useRef, useTransition } from "react";
import { REVIEW_FILTERS, REVIEW_SORTS, type ReviewFilter, type ReviewSort } from "@/domain/reviews/review-query";
import { toPersianDigits } from "@/lib/format";
import { reviewsHref } from "@/lib/review-urls";
import { ChevronDownIcon, ImageIcon } from "@/ui/common/icons";
import { FILTER_LABELS, SORT_LABELS } from "./labels";

interface ReviewToolbarProps {
  stayId: string;
  filter: ReviewFilter;
  sort: ReviewSort;
  /** Reviews that match the current filter, shown beside the sort menu on narrow screens. */
  total: number;
}

// Matches Tailwind's lg breakpoint, where the summary moves beside the list.
const SINGLE_COLUMN = "(max-width: 1023.98px)";

export function ReviewToolbar({ stayId, filter, sort, total }: ReviewToolbarProps) {
  const router = useRouter();
  const toolbarRef = useRef<HTMLDivElement>(null);
  const [sorting, startSorting] = useTransition();
  // Shows the chosen order at once, while the page for it is still loading.
  const [shownSort, setShownSort] = useOptimistic(sort);

  // On a single-column layout the summary sits above the list. After picking a filter the
  // reader wants the reviews, so bring the toolbar to the top of the screen. Same for a new order.
  const bringReviewsIntoView = () => {
    if (!window.matchMedia(SINGLE_COLUMN).matches) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Scroll to the start of the section, not to the bar itself: the bar is sticky, so once it is stuck
    // it is already "in view" and the reader would stay in the middle of the old list.
    const target = toolbarRef.current?.closest("section") ?? toolbarRef.current;
    target?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  };

  return (
    // Below lg this wrapper and the one in the page are `display: contents`, so the tabs row below is a
    // direct box of the reviews section: it sticks under the header while the list scrolls and lets go
    // when the section ends. The count-and-sort row under it scrolls away with the page.
    <div ref={toolbarRef} className="contents lg:flex lg:items-center lg:justify-between lg:gap-4">
      <div className="sticky top-18.25 z-30 -mx-4 bg-surface px-4 py-2.5 lg:static lg:mx-0 lg:min-w-0 lg:bg-transparent lg:p-0">
        {/* Links, not buttons: each filter is a real address that can be shared and survives a reload. */}
        <nav aria-label="فیلتر دیدگاه‌ها" className="min-w-0 overflow-x-auto scrollbar-none">
          <ul className="flex gap-1.5 lg:gap-2">
            {REVIEW_FILTERS.map((option) => {
              const active = option === filter;
              return (
                <li key={option} className="flex-auto shrink-0 lg:flex-none">
                  <Link
                    href={reviewsHref(stayId, option, sort)}
                    scroll={false}
                    onClick={bringReviewsIntoView}
                    aria-current={active ? "true" : undefined}
                    className={`flex h-9 items-center justify-center gap-1.5 rounded-full border px-2.5 text-[12.5px] whitespace-nowrap transition-colors lg:px-4 lg:text-[13px] ${
                      active
                        ? "border-ink bg-ink font-medium text-surface"
                        : "border-line text-ink hover:border-subtle"
                    }`}
                  >
                    {option === "photos" && <ImageIcon size={15} className="hidden min-[400px]:block" />}
                    {FILTER_LABELS[option]}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <div className="flex items-center justify-between lg:contents">
        <p className="text-[13px] text-muted lg:hidden" aria-live="polite">
          {toPersianDigits(total)} دیدگاه
        </p>
        <label className="relative flex shrink-0 items-center">
          <span className="sr-only">مرتب‌سازی</span>
          <select
            value={shownSort}
            aria-busy={sorting}
            onChange={(event) => {
              const next = event.target.value as ReviewSort;
              bringReviewsIntoView();
              startSorting(() => {
                setShownSort(next);
                router.push(reviewsHref(stayId, filter, next), { scroll: false });
              });
            }}
            className="h-9 cursor-pointer appearance-none rounded-lg bg-transparent ps-2 pe-7 text-[13px] font-medium text-ink hover:bg-surface-2 aria-busy:opacity-60"
          >
            {REVIEW_SORTS.map((option) => (
              <option key={option} value={option}>
                {SORT_LABELS[option]}
              </option>
            ))}
          </select>
          <ChevronDownIcon size={15} className="pointer-events-none absolute left-1.5 text-muted" />
        </label>
      </div>
    </div>
  );
}
