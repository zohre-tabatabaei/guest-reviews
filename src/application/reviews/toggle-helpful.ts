import type { HelpfulVoteLedger } from "@/domain/reviews/helpful-vote-ledger";
import type { ReviewRepository } from "@/domain/reviews/review-repository";
import { applyHelpfulVote, type HelpfulVote } from "@/domain/reviews/review";

export class ReviewNotFoundError extends Error {
  constructor(id: string) {
    super(`Review ${id} was not found`);
    this.name = "ReviewNotFoundError";
  }
}

export interface ToggleHelpfulResult {
  helpfulCount: number;
  voted: boolean;
}

export class ToggleHelpful {
  constructor(
    private readonly reviews: ReviewRepository,
    private readonly votes: HelpfulVoteLedger,
  ) {}

  // A repeated "up" or a "down" without an earlier vote changes nothing, so the count can only
  // move by one per visitor, however many requests are sent.
  async execute(input: { reviewId: string; voterId: string; vote: HelpfulVote }): Promise<ToggleHelpfulResult> {
    const review = await this.reviews.findById(input.reviewId);
    if (!review) throw new ReviewNotFoundError(input.reviewId);

    const alreadyVoted = await this.votes.hasVoted(input.reviewId, input.voterId);
    const wantsVote = input.vote === "up";
    if (alreadyVoted === wantsVote) return { helpfulCount: review.helpfulCount, voted: alreadyVoted };

    const updated = applyHelpfulVote(review, input.vote);
    await this.reviews.save(updated);
    await this.votes.setVoted(input.reviewId, input.voterId, wantsVote);
    return { helpfulCount: updated.helpfulCount, voted: wantsVote };
  }
}
