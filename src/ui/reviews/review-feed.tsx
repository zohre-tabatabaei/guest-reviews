"use client";

import { useState } from "react";
import type { ReviewPage } from "@/application/reviews/list-reviews";
import type { ReviewFilter, ReviewSort } from "@/domain/reviews/review-query";
import { toPersianDigits } from "@/lib/format";
import { ReviewCard } from "./review-card";

interface ReviewFeedProps {
  stayId: string;
  filter: ReviewFilter;
  sort: ReviewSort;
  initialPage: ReviewPage;
  nextPageSize: number;
}

// The first page arrives from the server with the HTML; later pages are fetched here and appended.
// The parent gives this component a key per filter and sort, so changing either starts it fresh.
export function ReviewFeed({ stayId, filter, sort, initialPage, nextPageSize }: ReviewFeedProps) {
  const [items, setItems] = useState(initialPage.items);
  const [nextOffset, setNextOffset] = useState(initialPage.nextOffset);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [announcement, setAnnouncement] = useState("");

  const loadMore = async () => {
    if (nextOffset === null) return;
    setStatus("loading");

    const params = new URLSearchParams({ filter, sort, offset: String(nextOffset), limit: String(nextPageSize) });
    try {
      const response = await fetch(`/api/stays/${stayId}/reviews?${params}`);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const page = (await response.json()) as ReviewPage;

      // Skip anything already on screen, in case a vote reordered the list between requests.
      setItems((current) => {
        const seen = new Set(current.map((item) => item.id));
        return [...current, ...page.items.filter((item) => !seen.has(item.id))];
      });
      setNextOffset(page.nextOffset);
      setAnnouncement(`${toPersianDigits(page.items.length)} دیدگاه دیگر نمایش داده شد.`);
      setStatus("idle");
    } catch {
      setStatus("error");
    }
  };

  if (items.length === 0) return null;

  return (
    <>
      <div className="mt-5 space-y-4 lg:mt-0">
        {items.map((review) => (
          <ReviewCard key={review.id} review={review} compact={filter === "host-reply"} />
        ))}
      </div>

      <p role="status" className="sr-only">
        {announcement}
      </p>

      {status === "error" && (
        <p className="mt-6 text-center text-sm text-brand">بارگذاری دیدگاه‌ها انجام نشد. دوباره تلاش کنید.</p>
      )}

      {nextOffset !== null && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={loadMore}
            disabled={status === "loading"}
            className="h-12 min-w-48 rounded-xl border border-ink/70 px-6 text-sm font-medium transition-colors hover:bg-surface-2 disabled:cursor-wait disabled:opacity-60"
          >
            {status === "loading" ? "در حال بارگذاری…" : "نمایش دیدگاه‌های بیشتر"}
          </button>
        </div>
      )}
    </>
  );
}
