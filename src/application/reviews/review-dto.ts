import { overallRating, roundToTenth, type CriteriaScores, type Review } from "@/domain/reviews/review";

// What leaves the core: plain, serialisable data that client components can receive as props.
export interface ReviewDto {
  id: string;
  author: { name: string; avatarUrl: string | null };
  createdAt: string;
  rating: number;
  scores: CriteriaScores;
  body: string;
  tags: string[];
  photos: { url: string; alt: string }[];
  verifiedStay: boolean;
  hostReply: { body: string; createdAt: string } | null;
  helpfulCount: number;
}

export function toReviewDto(review: Review): ReviewDto {
  return {
    id: review.id,
    author: { ...review.author },
    createdAt: review.createdAt.toISOString(),
    rating: roundToTenth(overallRating(review)),
    scores: { ...review.scores },
    body: review.body,
    tags: [...review.tags],
    photos: review.photos.map((photo) => ({ ...photo })),
    verifiedStay: review.verifiedStay,
    hostReply: review.hostReply
      ? { body: review.hostReply.body, createdAt: review.hostReply.createdAt.toISOString() }
      : null,
    helpfulCount: review.helpfulCount,
  };
}
