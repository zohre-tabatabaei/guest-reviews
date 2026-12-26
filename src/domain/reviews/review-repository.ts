import type { Review } from "./review";

export interface ReviewRepository {
  findByStay(stayId: string): Promise<Review[]>;
  findById(id: string): Promise<Review | null>;
  save(review: Review): Promise<void>;
}
