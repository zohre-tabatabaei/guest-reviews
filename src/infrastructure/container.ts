import "server-only";
import { GetRatingSummary } from "@/application/reviews/get-rating-summary";
import { ListReviews } from "@/application/reviews/list-reviews";
import { ToggleHelpful } from "@/application/reviews/toggle-helpful";
import { GetStay } from "@/application/stays/get-stay";
import type { HelpfulVoteLedger } from "@/domain/reviews/helpful-vote-ledger";
import type { ReviewRepository } from "@/domain/reviews/review-repository";
import { InMemoryHelpfulVoteLedger } from "./reviews/in-memory-helpful-vote-ledger";
import { InMemoryReviewRepository } from "./reviews/in-memory-review-repository";
import { seedReviews, seedStays } from "./reviews/seed";
import { RateLimiter } from "./security/rate-limiter";
import { InMemoryStayRepository } from "./stays/in-memory-stay-repository";

// Composition root: the only place that knows which implementation sits behind each port.
// Swapping the in-memory store for an HTTP client means changing this file and nothing else.

// Pages and route handlers are bundled separately, so a module-level variable would give each
// its own copy of the data. Keeping the store on globalThis makes them share one.
const globalStore = globalThis as typeof globalThis & {
  __reviewRepository?: ReviewRepository;
  __helpfulVotes?: HelpfulVoteLedger;
  __voteLimiter?: RateLimiter;
};
const reviewRepository = (globalStore.__reviewRepository ??= new InMemoryReviewRepository(seedReviews));
const helpfulVotes = (globalStore.__helpfulVotes ??= new InMemoryHelpfulVoteLedger());
const stayRepository = new InMemoryStayRepository(seedStays);

export const useCases = {
  getStay: new GetStay(stayRepository),
  listReviews: new ListReviews(reviewRepository),
  getRatingSummary: new GetRatingSummary(reviewRepository),
  toggleHelpful: new ToggleHelpful(reviewRepository, helpfulVotes),
};

// "Helpful" votes per network address: 30 a minute is far more than a person clicks.
export const voteLimiter = (globalStore.__voteLimiter ??= new RateLimiter(30, 60_000));
