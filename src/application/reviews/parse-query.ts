import {
  isReviewFilter,
  isReviewSort,
  type ReviewFilter,
  type ReviewSort,
} from "@/domain/reviews/review-query";

// Query strings come from users; anything unknown falls back to the default view instead of failing.
export function parseReviewFilter(value: unknown): ReviewFilter {
  return isReviewFilter(value) ? value : "all";
}

export function parseReviewSort(value: unknown): ReviewSort {
  return isReviewSort(value) ? value : "helpful";
}

export interface ReviewView {
  filter: ReviewFilter;
  sort: ReviewSort;
}

// The page address after /reviews is [filter]/[sort], and each part is left out when it is the
// default: /reviews, /reviews/photos, /reviews/newest, /reviews/photos/newest. Filter and sort names
// never overlap, so one segment is read as whichever it names. Anything else (an unknown name, a
// default written out, the wrong order, extra segments) is not a page of this site, so it gives null.
export function parseReviewPath(segments: string[] | undefined): ReviewView | null {
  const parts = segments ?? [];
  if (parts.length > 2) return null;

  let filter: ReviewFilter = "all";
  let sort: ReviewSort = "helpful";
  let index = 0;

  const first = parts[index];
  if (isReviewFilter(first) && first !== "all") {
    filter = first;
    index += 1;
  }
  const next = parts[index];
  if (isReviewSort(next) && next !== "helpful") {
    sort = next;
    index += 1;
  }
  return index === parts.length ? { filter, sort } : null;
}
