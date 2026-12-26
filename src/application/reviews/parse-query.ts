import { isReviewFilter, isReviewSort, type ReviewFilter, type ReviewSort } from "@/domain/reviews/review-query";

// Query strings come from users; anything unknown falls back to the default view instead of failing.
export function parseReviewFilter(value: unknown): ReviewFilter {
  return isReviewFilter(value) ? value : "all";
}

export function parseReviewSort(value: unknown): ReviewSort {
  return isReviewSort(value) ? value : "helpful";
}
