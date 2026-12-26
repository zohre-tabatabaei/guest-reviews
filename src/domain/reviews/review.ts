import type { Score } from "./score";

export const RATING_CRITERIA = ["quality", "punctuality", "location", "value"] as const;
export type RatingCriterion = (typeof RATING_CRITERIA)[number];
export type CriteriaScores = Record<RatingCriterion, Score>;

export interface ReviewPhoto {
  url: string;
  alt: string;
}

export interface HostReply {
  body: string;
  createdAt: Date;
}

export interface Review {
  id: string;
  stayId: string;
  author: { name: string; avatarUrl: string | null };
  createdAt: Date;
  scores: CriteriaScores;
  body: string;
  tags: string[];
  photos: ReviewPhoto[];
  verifiedStay: boolean;
  hostReply: HostReply | null;
  helpfulCount: number;
}

export type HelpfulVote = "up" | "down";

export function roundToTenth(value: number): number {
  return Math.round(value * 10) / 10;
}

// Not stored on the review: it is derived from the criteria, so it can never drift from them.
export function overallRating(review: Pick<Review, "scores">): number {
  const total = RATING_CRITERIA.reduce((sum, criterion) => sum + review.scores[criterion], 0);
  return total / RATING_CRITERIA.length;
}

export function applyHelpfulVote(review: Review, vote: HelpfulVote): Review {
  const delta = vote === "up" ? 1 : -1;
  return { ...review, helpfulCount: Math.max(0, review.helpfulCount + delta) };
}
