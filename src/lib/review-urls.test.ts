import { describe, expect, it } from "vitest";
import { reviewsHref } from "./review-urls";

describe("reviewsHref", () => {
  it("leaves the defaults out of the address", () => {
    expect(reviewsHref("bagh-bahar", "all", "helpful")).toBe("/stays/bagh-bahar/reviews");
  });

  it("puts the filter and the sort in the path", () => {
    expect(reviewsHref("bagh-bahar", "verified", "helpful")).toBe("/stays/bagh-bahar/reviews/verified");
    expect(reviewsHref("bagh-bahar", "all", "newest")).toBe("/stays/bagh-bahar/reviews/newest");
    expect(reviewsHref("bagh-bahar", "photos", "lowest")).toBe("/stays/bagh-bahar/reviews/photos/lowest");
  });
});
