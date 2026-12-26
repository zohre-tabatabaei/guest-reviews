import { describe, expect, it } from "vitest";
import { summarize } from "@/domain/reviews/rating-summary";
import { seedReviews } from "./seed";

// The sample data keeps the averages from the design file (4.6 overall, criteria 4.8/4.7/4.5/4.4) with 15 reviews.
describe("seed data", () => {
  it("keeps the averages shown in the design", () => {
    const summary = summarize(seedReviews);
    expect(summary.count).toBe(15);
    expect(summary.average).toBe(4.6);
    expect(summary.distribution).toEqual({ 5: 10, 4: 4, 3: 1, 2: 0, 1: 0 });
    expect(summary.criteria).toEqual({ quality: 4.8, punctuality: 4.7, location: 4.5, value: 4.4 });
  });

  it("has unique ids", () => {
    expect(new Set(seedReviews.map((review) => review.id)).size).toBe(seedReviews.length);
  });
});
