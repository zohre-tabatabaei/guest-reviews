import type { RatingCriterion } from "@/domain/reviews/review";
import type { ReviewFilter, ReviewSort } from "@/domain/reviews/review-query";

export const CRITERION_LABELS: Record<RatingCriterion, string> = {
  quality: "کیفیت اجرا و اقامت",
  punctuality: "نظم و زمان‌بندی",
  location: "محل و دسترسی",
  value: "ارزش خرید",
};

export const FILTER_LABELS: Record<ReviewFilter, string> = {
  all: "همه",
  photos: "دارای عکس",
  "host-reply": "پاسخ میزبان",
  verified: "اقامت تأییدشده",
};

export const SORT_LABELS: Record<ReviewSort, string> = {
  helpful: "مفیدترین",
  newest: "جدیدترین",
  highest: "بیشترین امتیاز",
  lowest: "کمترین امتیاز",
};

// Defaults stay out of the URL so the plain page address is the canonical one.
export function reviewsHref(pathname: string, filter: ReviewFilter, sort: ReviewSort): string {
  const params = new URLSearchParams();
  if (filter !== "all") params.set("filter", filter);
  if (sort !== "helpful") params.set("sort", sort);
  const query = params.toString();
  return query ? `${pathname}?${query}` : pathname;
}
