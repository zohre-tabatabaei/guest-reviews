import { describe, expect, it } from "vitest";
import { InMemoryReviewRepository } from "@/infrastructure/reviews/in-memory-review-repository";
import { buildReview } from "@/test/review-builder";
import { ListReviews } from "./list-reviews";

const reviews = Array.from({ length: 7 }, (_, index) =>
  buildReview({ id: `r${index}`, helpfulCount: 10 - index, verifiedStay: index % 2 === 0 }),
);
const otherStay = buildReview({ stayId: "stay-2", helpfulCount: 99 });
const listReviews = new ListReviews(new InMemoryReviewRepository([...reviews, otherStay]));
const base = { stayId: "stay-1", filter: "all", sort: "helpful" } as const;

describe("ListReviews", () => {
  it("returns the first page and where the next one starts", async () => {
    const page = await listReviews.execute({ ...base, offset: 0, limit: 3 });
    expect(page.items.map((item) => item.id)).toEqual(["r0", "r1", "r2"]);
    expect(page.total).toBe(7);
    expect(page.nextOffset).toBe(3);
  });

  it("reports the end of the list", async () => {
    const page = await listReviews.execute({ ...base, offset: 3, limit: 6 });
    expect(page.items).toHaveLength(4);
    expect(page.nextOffset).toBeNull();
  });

  it("counts the total after filtering", async () => {
    const page = await listReviews.execute({ ...base, filter: "verified", offset: 0, limit: 20 });
    expect(page.total).toBe(4);
    expect(page.items.every((item) => item.verifiedStay)).toBe(true);
  });

  it("keeps offset and limit inside safe bounds", async () => {
    const page = await listReviews.execute({ ...base, offset: -5, limit: 500 });
    expect(page.items).toHaveLength(7);
  });

  it("returns dates as strings so the page can pass them to the browser", async () => {
    const page = await listReviews.execute({ ...base, offset: 0, limit: 1 });
    expect(typeof page.items[0].createdAt).toBe("string");
  });
});
