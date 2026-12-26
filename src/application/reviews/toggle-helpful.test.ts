import { describe, expect, it } from "vitest";
import { InMemoryReviewRepository } from "@/infrastructure/reviews/in-memory-review-repository";
import { buildReview } from "@/test/review-builder";
import { ReviewNotFoundError, ToggleHelpful } from "./toggle-helpful";

describe("ToggleHelpful", () => {
  it("stores the new count", async () => {
    const repository = new InMemoryReviewRepository([buildReview({ id: "a", helpfulCount: 2 })]);
    const toggleHelpful = new ToggleHelpful(repository);

    await expect(toggleHelpful.execute({ reviewId: "a", vote: "up" })).resolves.toEqual({ helpfulCount: 3 });
    expect((await repository.findById("a"))?.helpfulCount).toBe(3);
  });

  it("fails for an unknown review", async () => {
    const toggleHelpful = new ToggleHelpful(new InMemoryReviewRepository());
    await expect(toggleHelpful.execute({ reviewId: "missing", vote: "up" })).rejects.toThrow(ReviewNotFoundError);
  });
});
