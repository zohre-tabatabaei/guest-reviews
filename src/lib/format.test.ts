import { describe, expect, it } from "vitest";
import { formatDate, formatRating, toPersianDigits } from "./format";

describe("format", () => {
  it("writes digits in Persian", () => {
    expect(toPersianDigits(1405)).toBe("۱۴۰۵");
  });

  it("keeps one decimal with a dot", () => {
    expect(formatRating(5)).toBe("۵.۰");
    expect(formatRating(4.6)).toBe("۴.۶");
  });

  it("uses the Persian calendar in Tehran time", () => {
    expect(formatDate("2026-12-17T08:30:00Z")).toBe("۲۶ آذر ۱۴۰۵");
    // 21:00 UTC on the 16th is already the 17th (۲۶ آذر) in Tehran.
    expect(formatDate("2026-12-16T21:00:00Z")).toBe("۲۶ آذر ۱۴۰۵");
  });
});
