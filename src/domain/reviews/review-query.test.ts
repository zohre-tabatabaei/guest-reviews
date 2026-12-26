import { describe, expect, it } from "vitest";
import { buildReview } from "@/test/review-builder";
import { isReviewFilter, matchesFilter, sortReviews } from "./review-query";

const plain = buildReview();
const withPhoto = buildReview({ photos: [{ url: "/a.svg", alt: "" }] });
const answered = buildReview({ hostReply: { body: "ممنون", createdAt: new Date() } });
const verified = buildReview({ verifiedStay: true });
const all = [plain, withPhoto, answered, verified];

describe("matchesFilter", () => {
  it.each([
    ["all", [plain, withPhoto, answered, verified]],
    ["photos", [withPhoto]],
    ["host-reply", [answered]],
    ["verified", [verified]],
  ] as const)("%s", (filter, expected) => {
    expect(all.filter((review) => matchesFilter(review, filter))).toEqual(expected);
  });

  it("knows which values are real filters", () => {
    expect(isReviewFilter("photos")).toBe(true);
    expect(isReviewFilter("PHOTOS")).toBe(false);
  });
});

describe("sortReviews", () => {
  const older = buildReview({ id: "older", helpfulCount: 5, createdAt: new Date("2026-01-01") });
  const newer = buildReview({ id: "newer", helpfulCount: 5, createdAt: new Date("2026-02-01") });
  const popular = buildReview({ id: "popular", helpfulCount: 9, createdAt: new Date("2025-12-01") });
  const low = buildReview({
    id: "low",
    createdAt: new Date("2026-03-01"),
    scores: { quality: 3, punctuality: 3, location: 3, value: 3 },
  });
  const ids = (reviews: { id: string }[]) => reviews.map((review) => review.id);

  it("most helpful first, newer wins a tie", () => {
    expect(ids(sortReviews([older, low, newer, popular], "helpful"))).toEqual(["popular", "newer", "older", "low"]);
  });

  it("newest first", () => {
    expect(ids(sortReviews([older, popular, low, newer], "newest"))).toEqual(["low", "newer", "older", "popular"]);
  });

  it("highest and lowest rating", () => {
    expect(ids(sortReviews([low, older], "highest"))).toEqual(["older", "low"]);
    expect(ids(sortReviews([older, low], "lowest"))).toEqual(["low", "older"]);
  });

  it("does not reorder the input array", () => {
    const input = [older, newer];
    sortReviews(input, "newest");
    expect(ids(input)).toEqual(["older", "newer"]);
  });
});
