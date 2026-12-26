// Remembers which reviews this browser marked as helpful, so the button shows the right state
// and a second click takes the vote back (BR-08). With real accounts this moves to the server.
const STORAGE_KEY = "helpful-votes";
const listeners = new Set<() => void>();
const EMPTY = "[]";

function parse(snapshot: string): string[] {
  try {
    const value: unknown = JSON.parse(snapshot);
    return Array.isArray(value) ? value.filter((id) => typeof id === "string") : [];
  } catch {
    return [];
  }
}

function read(): string {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? EMPTY;
  } catch {
    return EMPTY;
  }
}

export const helpfulVotes = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    const onStorage = (event: StorageEvent) => event.key === STORAGE_KEY && listener();
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  },
  // A string snapshot keeps useSyncExternalStore stable: same text, same value, no extra renders.
  getSnapshot: read,
  getServerSnapshot: () => EMPTY,
  has(snapshot: string, reviewId: string) {
    return parse(snapshot).includes(reviewId);
  },
  set(reviewId: string, voted: boolean) {
    const ids = new Set(parse(read()));
    if (voted) ids.add(reviewId);
    else ids.delete(reviewId);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...ids]));
    } catch {
      // Storage unavailable: the vote still counts, it just is not remembered.
    }
    listeners.forEach((listener) => listener());
  },
};
