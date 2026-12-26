import type { Review } from "@/domain/reviews/review";
import type { ReviewRepository } from "@/domain/reviews/review-repository";

// Stands in for the real API. Copies go in and out so callers can never change stored data by accident.
export class InMemoryReviewRepository implements ReviewRepository {
  private readonly reviews = new Map<string, Review>();

  constructor(seed: readonly Review[] = []) {
    for (const review of seed) this.reviews.set(review.id, structuredClone(review));
  }

  async findByStay(stayId: string): Promise<Review[]> {
    return [...this.reviews.values()]
      .filter((review) => review.stayId === stayId)
      .map((review) => structuredClone(review));
  }

  async findById(id: string): Promise<Review | null> {
    const review = this.reviews.get(id);
    return review ? structuredClone(review) : null;
  }

  async save(review: Review): Promise<void> {
    this.reviews.set(review.id, structuredClone(review));
  }
}
