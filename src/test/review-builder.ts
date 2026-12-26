import type { CriteriaScores, Review } from "@/domain/reviews/review";

let sequence = 0;

export function buildReview(overrides: Partial<Review> = {}): Review {
  sequence += 1;
  const scores: CriteriaScores = { quality: 5, punctuality: 5, location: 5, value: 5 };
  return {
    id: `review-${sequence}`,
    stayId: "stay-1",
    author: { name: "مهمان", avatarUrl: null },
    createdAt: new Date("2026-06-01T08:00:00Z"),
    scores,
    body: "متن دیدگاه",
    tags: [],
    photos: [],
    verifiedStay: false,
    hostReply: null,
    helpfulCount: 0,
    ...overrides,
  };
}
