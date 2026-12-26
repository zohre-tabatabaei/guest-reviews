import { isReviewFilter, isReviewSort, type ReviewFilter, type ReviewSort } from "@/domain/reviews/review-query";

// Query strings come from users; anything unknown falls back to the default view instead of failing.
export function parseReviewFilter(value: unknown): ReviewFilter {
  return isReviewFilter(value) ? value : "all";
}

export function parseReviewSort(value: unknown): ReviewSort {
  return isReviewSort(value) ? value : "helpful";
}

// The filter is the path segment after /reviews. No segment is the "all" view. Anything else
// (an unknown name, "all" written out, extra segments) is not a page of this site, so it gives null.
export function parseFilterSegments(segments: string[] | undefined): ReviewFilter | null {
  if (!segments || segments.length === 0) return "all";
  if (segments.length > 1) return null;
  const [segment] = segments;
  return isReviewFilter(segment) && segment !== "all" ? segment : null;
}
