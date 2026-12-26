import type { HelpfulVoteLedger } from "@/domain/reviews/helpful-vote-ledger";

export class InMemoryHelpfulVoteLedger implements HelpfulVoteLedger {
  private readonly votes = new Set<string>();

  async hasVoted(reviewId: string, voterId: string): Promise<boolean> {
    return this.votes.has(`${reviewId}:${voterId}`);
  }

  async setVoted(reviewId: string, voterId: string, voted: boolean): Promise<void> {
    const key = `${reviewId}:${voterId}`;
    if (voted) this.votes.add(key);
    else this.votes.delete(key);
  }
}
