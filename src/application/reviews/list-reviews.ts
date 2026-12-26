import type { ReviewRepository } from "@/domain/reviews/review-repository";
import { matchesFilter, sortReviews, type ReviewFilter, type ReviewSort } from "@/domain/reviews/review-query";
import { toReviewDto, type ReviewDto } from "./review-dto";

export const FIRST_PAGE_SIZE = 10;
export const NEXT_PAGE_SIZE = 6;
export const MAX_PAGE_SIZE = 20;

export interface ListReviewsInput {
  stayId: string;
  filter: ReviewFilter;
  sort: ReviewSort;
  offset: number;
  limit: number;
}

export interface ReviewPage {
  items: ReviewDto[];
  total: number;
  nextOffset: number | null;
}

export class ListReviews {
  constructor(private readonly reviews: ReviewRepository) {}

  async execute(input: ListReviewsInput): Promise<ReviewPage> {
    const offset = Math.max(0, Math.trunc(input.offset) || 0);
    const limit = Math.min(MAX_PAGE_SIZE, Math.max(1, Math.trunc(input.limit) || FIRST_PAGE_SIZE));

    const all = await this.reviews.findByStay(input.stayId);
    const matching = sortReviews(
      all.filter((review) => matchesFilter(review, input.filter)),
      input.sort,
    );
    const end = offset + limit;

    return {
      items: matching.slice(offset, end).map(toReviewDto),
      total: matching.length,
      nextOffset: end < matching.length ? end : null,
    };
  }
}
