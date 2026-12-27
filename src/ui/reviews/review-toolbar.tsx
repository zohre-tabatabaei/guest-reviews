"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useOptimistic, useTransition } from "react";
import { REVIEW_FILTERS, REVIEW_SORTS, type ReviewFilter, type ReviewSort } from "@/domain/reviews/review-query";
import { ChevronDownIcon, ImageIcon } from "@/ui/common/icons";
import { toPersianDigits } from "@/lib/format";
import { reviewsHref } from "@/lib/review-urls";
import { FILTER_LABELS, SORT_LABELS } from "./labels";

interface ReviewToolbarProps {
  stayId: string;
  filter: ReviewFilter;
  sort: ReviewSort;
  /** Reviews that match the current filter, shown beside the sort menu on narrow screens. */
  total: number;
}

export function ReviewToolbar({ stayId, filter, sort, total }: ReviewToolbarProps) {
  const router = useRouter();
  const [sorting, startSorting] = useTransition();
  // Shows the chosen order at once, while the page for it is still loading.
  const [shownSort, setShownSort] = useOptimistic(sort);

  return (
    // The design shows one row on desktop. Phones are not in the design, so there the sort menu gets
    // its own row under the tabs, with the number of matching reviews beside it.
    <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between lg:gap-4">
      {/* Links, not buttons: each filter is a real address that can be shared and survives a reload. */}
      <nav aria-label="فیلتر دیدگاه‌ها" className="min-w-0 overflow-x-auto scrollbar-none">
        <ul className="flex gap-2">
          {REVIEW_FILTERS.map((option) => {
            const active = option === filter;
            return (
              <li key={option} className="shrink-0">
                <Link
                  href={reviewsHref(stayId, option, sort)}
                  scroll={false}
                  aria-current={active ? "true" : undefined}
                  className={`flex h-9 items-center justify-center gap-1.5 rounded-full border px-4 text-[13px] whitespace-nowrap transition-colors ${
                    active ? "border-ink bg-ink font-medium text-surface" : "border-line text-ink hover:border-subtle"
                  }`}
                >
                  {option === "photos" && <ImageIcon size={15} />}
                  {FILTER_LABELS[option]}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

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
