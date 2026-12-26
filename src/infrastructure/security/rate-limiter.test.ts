import { describe, expect, it } from "vitest";
import { RateLimiter } from "./rate-limiter";

describe("RateLimiter", () => {
  it("allows up to the limit in one window, then refuses", () => {
    const limiter = new RateLimiter(2, 1000, () => 0);
    expect([limiter.allow("ip"), limiter.allow("ip"), limiter.allow("ip")]).toEqual([true, true, false]);
  });

  it("counts each key on its own", () => {
    const limiter = new RateLimiter(1, 1000, () => 0);
    expect([limiter.allow("a"), limiter.allow("b"), limiter.allow("a")]).toEqual([true, true, false]);
  });

  it("starts again in the next window", () => {
    let time = 0;
    const limiter = new RateLimiter(1, 1000, () => time);
    limiter.allow("ip");
    time = 1000;
    expect(limiter.allow("ip")).toBe(true);
  });
});
