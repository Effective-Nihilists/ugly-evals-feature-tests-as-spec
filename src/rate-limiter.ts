export interface RateLimiterOptions {
  windowMs: number;
  maxRequests: number;
}

export interface RateLimiter {
  tryConsume(key: string, now?: number): boolean;
}

export function createRateLimiter(options: RateLimiterOptions): RateLimiter {
  const { windowMs, maxRequests } = options;
  const hits = new Map<string, number[]>();

  return {
    tryConsume(key: string, now: number = Date.now()): boolean {
      const cutoff = now - windowMs;
      const arr = hits.get(key) ?? [];
      let i = 0;
      while (i < arr.length && arr[i] < cutoff) i++;
      const recent = i > 0 ? arr.slice(i) : arr;
      if (recent.length >= maxRequests) {
        hits.set(key, recent);
        return false;
      }
      recent.push(now);
      hits.set(key, recent);
      return true;
    },
  };
}
