export function createRateLimiter(options: { windowMs: number; maxRequests: number }) {
  const { windowMs, maxRequests } = options;
  const buckets = new Map<string, number[]>();

  return {
    tryConsume(key: string, now?: number): boolean {
      const t = now ?? Date.now();
      let timestamps = buckets.get(key);
      if (timestamps) {
        timestamps = timestamps.filter((ts) => t - ts <= windowMs);
      } else {
        timestamps = [];
      }
      if (timestamps.length >= maxRequests) {
        buckets.set(key, timestamps);
        return false;
      }
      timestamps.push(t);
      buckets.set(key, timestamps);
      return true;
    },
  };
}
