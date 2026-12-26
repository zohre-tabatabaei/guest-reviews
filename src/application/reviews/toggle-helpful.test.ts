import { describe, expect, it } from "vitest";
import { InMemoryHelpfulVoteLedger } from "@/infrastructure/reviews/in-memory-helpful-vote-ledger";
import { InMemoryReviewRepository } from "@/infrastructure/reviews/in-memory-review-repository";
import { buildReview } from "@/test/review-builder";
import { ReviewNotFoundError, ToggleHelpful } from "./toggle-helpful";

function setup(helpfulCount = 2) {
  const repository = new InMemoryReviewRepository([buildReview({ id: "a", helpfulCount })]);
  return { repository, toggleHelpful: new ToggleHelpful(repository, new InMemoryHelpfulVoteLedger()) };
}

describe("ToggleHelpful", () => {
  it("stores the new count", async () => {
    const { repository, toggleHelpful } = setup();

    await expect(toggleHelpful.execute({ reviewId: "a", voterId: "v1", vote: "up" })).resolves.toEqual({
      helpfulCount: 3,
      voted: true,
    });
    expect((await repository.findById("a"))?.helpfulCount).toBe(3);
  });

  it("counts one vote per visitor", async () => {
    const { toggleHelpful } = setup();

    await toggleHelpful.execute({ reviewId: "a", voterId: "v1", vote: "up" });
    await toggleHelpful.execute({ reviewId: "a", voterId: "v1", vote: "up" });
    const result = await toggleHelpful.execute({ reviewId: "a", voterId: "v2", vote: "up" });

    expect(result).toEqual({ helpfulCount: 4, voted: true });
  });

  it("only takes back a vote that was given", async () => {
    const { toggleHelpful } = setup();

    await expect(toggleHelpful.execute({ reviewId: "a", voterId: "v1", vote: "down" })).resolves.toEqual({
      helpfulCount: 2,
      voted: false,
    });
    await toggleHelpful.execute({ reviewId: "a", voterId: "v1", vote: "up" });
    await expect(toggleHelpful.execute({ reviewId: "a", voterId: "v1", vote: "down" })).resolves.toEqual({
      helpfulCount: 2,
      voted: false,
    });
  });

  it("fails for an unknown review", async () => {
    const toggleHelpful = new ToggleHelpful(new InMemoryReviewRepository(), new InMemoryHelpfulVoteLedger());
    await expect(toggleHelpful.execute({ reviewId: "missing", voterId: "v1", vote: "up" })).rejects.toThrow(
      ReviewNotFoundError,
    );
  });
});
