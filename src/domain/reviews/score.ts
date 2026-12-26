export type Score = 1 | 2 | 3 | 4 | 5;

export class InvalidScoreError extends Error {
  constructor(value: unknown) {
    super(`Score must be an integer from 1 to 5, got ${String(value)}`);
    this.name = "InvalidScoreError";
  }
}

export function toScore(value: number): Score {
  if (!Number.isInteger(value) || value < 1 || value > 5) {
    throw new InvalidScoreError(value);
  }
  return value as Score;
}
