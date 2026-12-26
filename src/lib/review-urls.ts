import type { ReviewFilter, ReviewSort } from "@/domain/reviews/review-query";

// The filter is part of the path (/reviews/photos) and the order is a query (?sort=newest).
// Defaults stay out of the address, so the plain page address is the canonical one.
export function reviewsHref(stayId: string, filter: ReviewFilter, sort: ReviewSort): string {
  const path = filter === "all" ? `/stays/${stayId}/reviews` : `/stays/${stayId}/reviews/${filter}`;
  return sort === "helpful" ? path : `${path}?sort=${sort}`;
}
