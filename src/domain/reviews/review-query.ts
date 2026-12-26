import { overallRating, type Review } from "./review";

export const REVIEW_FILTERS = ["all", "photos", "host-reply", "verified"] as const;
export type ReviewFilter = (typeof REVIEW_FILTERS)[number];

export const REVIEW_SORTS = ["helpful", "newest", "highest", "lowest"] as const;
export type ReviewSort = (typeof REVIEW_SORTS)[number];

export function isReviewFilter(value: unknown): value is ReviewFilter {
  return REVIEW_FILTERS.includes(value as ReviewFilter);
}

export function isReviewSort(value: unknown): value is ReviewSort {
  return REVIEW_SORTS.includes(value as ReviewSort);
}

export function matchesFilter(review: Review, filter: ReviewFilter): boolean {
  switch (filter) {
    case "all":
      return true;
    case "photos":
      return review.photos.length > 0;
    case "host-reply":
      return review.hostReply !== null;
    case "verified":
      return review.verifiedStay;
  }
}

type Compare = (a: Review, b: Review) => number;

const byNewest: Compare = (a, b) => b.createdAt.getTime() - a.createdAt.getTime();

// Every order falls back to "newest" so equal reviews never swap places between requests,
// which would make "load more" repeat or skip items.
const comparators: Record<ReviewSort, Compare> = {
  helpful: (a, b) => b.helpfulCount - a.helpfulCount || byNewest(a, b),
  newest: (a, b) => byNewest(a, b) || a.id.localeCompare(b.id),
  highest: (a, b) => overallRating(b) - overallRating(a) || byNewest(a, b),
  lowest: (a, b) => overallRating(a) - overallRating(b) || byNewest(a, b),
};

export function sortReviews(reviews: readonly Review[], sort: ReviewSort): Review[] {
  return [...reviews].sort(comparators[sort]);
}
