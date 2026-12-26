import type { ReviewRepository } from "@/domain/reviews/review-repository";
import { applyHelpfulVote, type HelpfulVote } from "@/domain/reviews/review";

export class ReviewNotFoundError extends Error {
  constructor(id: string) {
    super(`Review ${id} was not found`);
    this.name = "ReviewNotFoundError";
  }
}

export class ToggleHelpful {
  constructor(private readonly reviews: ReviewRepository) {}

  async execute(input: { reviewId: string; vote: HelpfulVote }): Promise<{ helpfulCount: number }> {
    const review = await this.reviews.findById(input.reviewId);
    if (!review) throw new ReviewNotFoundError(input.reviewId);

    const updated = applyHelpfulVote(review, input.vote);
    await this.reviews.save(updated);
    return { helpfulCount: updated.helpfulCount };
  }
}
