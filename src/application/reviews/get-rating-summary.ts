import type { ReviewRepository } from "@/domain/reviews/review-repository";
import { summarize } from "@/domain/reviews/rating-summary";
import { RATING_CRITERIA, type RatingCriterion } from "@/domain/reviews/review";
import type { Score } from "@/domain/reviews/score";

export interface RatingSummaryDto {
  average: number;
  count: number;
  distribution: { stars: Score; count: number }[];
  criteria: { criterion: RatingCriterion; average: number }[];
}

const STARS_HIGH_TO_LOW: Score[] = [5, 4, 3, 2, 1];

export class GetRatingSummary {
  constructor(private readonly reviews: ReviewRepository) {}

  async execute(stayId: string): Promise<RatingSummaryDto> {
    const summary = summarize(await this.reviews.findByStay(stayId));

    return {
      average: summary.average,
      count: summary.count,
      distribution: STARS_HIGH_TO_LOW.map((stars) => ({ stars, count: summary.distribution[stars] })),
      criteria: RATING_CRITERIA.map((criterion) => ({ criterion, average: summary.criteria[criterion] })),
    };
  }
}
