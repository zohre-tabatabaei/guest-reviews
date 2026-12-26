import { RATING_CRITERIA, overallRating, roundToTenth, type RatingCriterion, type Review } from "./review";
import type { Score } from "./score";

export interface RatingSummary {
  average: number;
  count: number;
  distribution: Record<Score, number>;
  criteria: Record<RatingCriterion, number>;
}

// 4.5 counts as five stars, 4.25 as four: the bucket is the rounded overall rating.
export function starBucket(rating: number): Score {
  return Math.min(5, Math.max(1, Math.round(rating))) as Score;
}

export function summarize(reviews: readonly Review[]): RatingSummary {
  const distribution: Record<Score, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  const criteriaTotals = { quality: 0, punctuality: 0, location: 0, value: 0 };
  let ratingTotal = 0;

  for (const review of reviews) {
    const rating = overallRating(review);
    ratingTotal += rating;
    distribution[starBucket(rating)] += 1;
    for (const criterion of RATING_CRITERIA) {
      criteriaTotals[criterion] += review.scores[criterion];
    }
  }

  const count = reviews.length;
  const mean = (total: number) => (count === 0 ? 0 : roundToTenth(total / count));

  return {
    average: mean(ratingTotal),
    count,
    distribution,
    criteria: {
      quality: mean(criteriaTotals.quality),
      punctuality: mean(criteriaTotals.punctuality),
      location: mean(criteriaTotals.location),
      value: mean(criteriaTotals.value),
    },
  };
}
