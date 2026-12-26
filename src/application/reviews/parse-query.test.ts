import { describe, expect, it } from "vitest";
import { parseReviewPath, parseReviewSort } from "./parse-query";

describe("parseReviewPath", () => {
  it("reads no segment as the default view", () => {
    expect(parseReviewPath(undefined)).toEqual({ filter: "all", sort: "helpful" });
  });

  it("reads a single segment as a filter or a sort", () => {
    expect(parseReviewPath(["host-reply"])).toEqual({ filter: "host-reply", sort: "helpful" });
    expect(parseReviewPath(["newest"])).toEqual({ filter: "all", sort: "newest" });
  });

  it("reads a filter followed by a sort", () => {
    expect(parseReviewPath(["photos", "lowest"])).toEqual({ filter: "photos", sort: "lowest" });
  });

  it("rejects unknown names, written-out defaults, the wrong order and extra segments", () => {
    expect(parseReviewPath(["cheap"])).toBeNull();
    expect(parseReviewPath(["all"])).toBeNull();
    expect(parseReviewPath(["helpful"])).toBeNull();
    expect(parseReviewPath(["newest", "photos"])).toBeNull();
    expect(parseReviewPath(["photos", "newest", "extra"])).toBeNull();
  });
});

describe("parseReviewSort", () => {
  it("falls back to the default order for unknown values", () => {
    expect(parseReviewSort("newest")).toBe("newest");
    expect(parseReviewSort("random")).toBe("helpful");
    expect(parseReviewSort(undefined)).toBe("helpful");
  });
});
