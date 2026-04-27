interface RequestLog {
  timestamps: number[];
}

export function createRateLimiter({
  windowMs,
  maxRequests,
}: {
  windowMs: number;
  maxRequests: number;
}): { tryConsume: (key: string, now?: number) => boolean } {
  const logs = new Map<string, RequestLog>();

  return {
    tryConsume(key: string, now?: number): boolean {
      const currentTime = now ?? Date.now();

      let log = logs.get(key);
      if (!log) {
        log = { timestamps: [] };
        logs.set(key, log);
      }

      const cutoff = currentTime - windowMs;
      log.timestamps = log.timestamps.filter(
        (t) => t >= cutoff && t <= currentTime,
      );

      if (log.timestamps.length < maxRequests) {
        log.timestamps.push(currentTime);
        return true;
      }

      return false;
    },
  };
}
