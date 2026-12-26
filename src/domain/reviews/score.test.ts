import { describe, expect, it } from "vitest";
import { InvalidScoreError, toScore } from "./score";

describe("toScore", () => {
  it.each([1, 3, 5])("accepts %i", (value) => {
    expect(toScore(value)).toBe(value);
  });

  it.each([0, 6, 4.5, Number.NaN])("rejects %s", (value) => {
    expect(() => toScore(value)).toThrow(InvalidScoreError);
  });
});
