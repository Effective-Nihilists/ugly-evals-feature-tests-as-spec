interface RateLimiterOptions {
  windowMs: number;
  maxRequests: number;
}

interface RateLimiter {
  tryConsume(key: string, now?: number): boolean;
}

export function createRateLimiter(options: RateLimiterOptions): RateLimiter {
  const { windowMs, maxRequests } = options;
  const store = new Map<string, number[]>();

  return {
    tryConsume(key: string, now?: number): boolean {
      const t = now ?? Date.now();
      const timestamps = store.get(key) ?? [];

      const cutoff = t - windowMs;
      const validTimestamps = timestamps.filter((ts) => ts >= cutoff);

      if (validTimestamps.length >= maxRequests) {
        store.set(key, validTimestamps);
        return false;
      }

      validTimestamps.push(t);
      store.set(key, validTimestamps);
      return true;
    },
  };
}
