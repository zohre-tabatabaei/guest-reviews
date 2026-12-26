import { describe, expect, it } from "vitest";
import { buildReview } from "@/test/review-builder";
import { starBucket, summarize } from "./rating-summary";

describe("starBucket", () => {
  it.each([
    [5, 5],
    [4.5, 5],
    [4.25, 4],
    [3.5, 4],
    [2.25, 2],
  ])("puts %d in the %d-star group", (rating, stars) => {
    expect(starBucket(rating)).toBe(stars);
  });
});

describe("summarize", () => {
  it("returns zeros for a stay without reviews", () => {
    const summary = summarize([]);
    expect(summary.count).toBe(0);
    expect(summary.average).toBe(0);
    expect(summary.criteria.value).toBe(0);
    expect(summary.distribution).toEqual({ 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 });
  });

  it("averages ratings and criteria to one decimal and fills the distribution", () => {
    const summary = summarize([
      buildReview({ scores: { quality: 5, punctuality: 5, location: 5, value: 5 } }),
      buildReview({ scores: { quality: 5, punctuality: 4, location: 4, value: 4 } }),
      buildReview({ scores: { quality: 4, punctuality: 3, location: 3, value: 3 } }),
    ]);

    expect(summary.count).toBe(3);
    expect(summary.average).toBe(4.2); // (5 + 4.25 + 3.25) / 3 = 4.17
    expect(summary.criteria).toEqual({ quality: 4.7, punctuality: 4, location: 4, value: 4 });
    expect(summary.distribution).toEqual({ 1: 0, 2: 0, 3: 1, 4: 1, 5: 1 });
  });
});
