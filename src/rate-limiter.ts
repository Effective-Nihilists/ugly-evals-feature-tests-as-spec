export function createRateLimiter({ windowMs, maxRequests }: { windowMs: number; maxRequests: number }) {
  const windows = new Map<string, number[]>();

  return {
    tryConsume(key: string, now: number = Date.now()): boolean {
      const timestamps = windows.get(key) ?? [];
      const valid = timestamps.filter(t => now - t <= windowMs);
      if (valid.length >= maxRequests) {
        windows.set(key, valid);
        return false;
      }
      valid.push(now);
      windows.set(key, valid);
      return true;
    },
  };
}
