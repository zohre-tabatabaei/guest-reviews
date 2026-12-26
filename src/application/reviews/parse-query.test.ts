import { describe, expect, it } from "vitest";
import { parseFilterSegments, parseReviewSort } from "./parse-query";

describe("parseFilterSegments", () => {
  it("reads no segment as the full list", () => {
    expect(parseFilterSegments(undefined)).toBe("all");
  });

  it("accepts a known filter", () => {
    expect(parseFilterSegments(["host-reply"])).toBe("host-reply");
  });

  it("rejects unknown names, a written-out default and extra segments", () => {
    expect(parseFilterSegments(["cheap"])).toBeNull();
    expect(parseFilterSegments(["all"])).toBeNull();
    expect(parseFilterSegments(["photos", "newest"])).toBeNull();
  });
});

describe("parseReviewSort", () => {
  it("falls back to the default order for unknown values", () => {
    expect(parseReviewSort("newest")).toBe("newest");
    expect(parseReviewSort("random")).toBe("helpful");
    expect(parseReviewSort(undefined)).toBe("helpful");
  });
});
