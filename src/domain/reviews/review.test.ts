import { describe, expect, it } from "vitest";
import { buildReview } from "@/test/review-builder";
import { applyHelpfulVote, overallRating, roundToTenth } from "./review";

describe("overallRating", () => {
  it("is the mean of the four criteria", () => {
    const review = buildReview({ scores: { quality: 5, punctuality: 5, location: 5, value: 4 } });
    expect(overallRating(review)).toBe(4.75);
    expect(roundToTenth(overallRating(review))).toBe(4.8);
  });
});

describe("applyHelpfulVote", () => {
  it("adds and removes a vote without touching the original", () => {
    const review = buildReview({ helpfulCount: 3 });
    expect(applyHelpfulVote(review, "up").helpfulCount).toBe(4);
    expect(applyHelpfulVote(review, "down").helpfulCount).toBe(2);
    expect(review.helpfulCount).toBe(3);
  });

  it("never goes below zero", () => {
    expect(applyHelpfulVote(buildReview({ helpfulCount: 0 }), "down").helpfulCount).toBe(0);
  });
});
