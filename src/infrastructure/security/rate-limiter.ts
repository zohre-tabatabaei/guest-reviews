// Counts requests per key in fixed time windows. Kept in memory, so on a host with several server
// instances each one counts on its own; a shared store (such as Redis) would replace this class.
export class RateLimiter {
  private readonly windows = new Map<string, { start: number; count: number }>();

  constructor(
    private readonly limit: number,
    private readonly windowMs: number,
    private readonly now: () => number = Date.now,
  ) {}

  allow(key: string): boolean {
    const time = this.now();
    const current = this.windows.get(key);
    if (!current || time - current.start >= this.windowMs) {
      this.forgetExpired(time);
      this.windows.set(key, { start: time, count: 1 });
      return true;
    }
    current.count += 1;
    return current.count <= this.limit;
  }

  private forgetExpired(time: number) {
    for (const [key, window] of this.windows) {
      if (time - window.start >= this.windowMs) this.windows.delete(key);
    }
  }
}
