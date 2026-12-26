// Remembers which visitor has marked which review as helpful, so a vote counts once.
export interface HelpfulVoteLedger {
  hasVoted(reviewId: string, voterId: string): Promise<boolean>;
  setVoted(reviewId: string, voterId: string, voted: boolean): Promise<void>;
}
