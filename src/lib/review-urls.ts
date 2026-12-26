import type { ReviewFilter, ReviewSort } from "@/domain/reviews/review-query";

// The address is /reviews/[filter]/[sort]. Defaults stay out of it, so the plain page address is
// the canonical one: /reviews, /reviews/photos, /reviews/newest, /reviews/photos/newest.
export function reviewsHref(stayId: string, filter: ReviewFilter, sort: ReviewSort): string {
  const parts = [`/stays/${stayId}/reviews`];
  if (filter !== "all") parts.push(filter);
  if (sort !== "helpful") parts.push(sort);
  return parts.join("/");
}
