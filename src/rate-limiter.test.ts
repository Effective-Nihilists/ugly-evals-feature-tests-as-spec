import { describe, expect, it } from 'vitest';
import { createRateLimiter } from './rate-limiter.js';

describe('createRateLimiter — sliding window', () => {
  it('allows up to maxRequests within the window', () => {
    const rl = createRateLimiter({ windowMs: 1000, maxRequests: 3 });
    expect(rl.tryConsume('a', 0)).toBe(true);
    expect(rl.tryConsume('a', 100)).toBe(true);
    expect(rl.tryConsume('a', 200)).toBe(true);
    expect(rl.tryConsume('a', 300)).toBe(false);
  });

  it('refills as old requests slide out of the window', () => {
    const rl = createRateLimiter({ windowMs: 1000, maxRequests: 2 });
    expect(rl.tryConsume('a', 0)).toBe(true);
    expect(rl.tryConsume('a', 500)).toBe(true);
    expect(rl.tryConsume('a', 600)).toBe(false);
    // first call drops out at t=1001
    expect(rl.tryConsume('a', 1001)).toBe(true);
  });

  it('tracks keys independently', () => {
    const rl = createRateLimiter({ windowMs: 1000, maxRequests: 1 });
    expect(rl.tryConsume('a', 0)).toBe(true);
    expect(rl.tryConsume('b', 0)).toBe(true);
    expect(rl.tryConsume('a', 100)).toBe(false);
    expect(rl.tryConsume('b', 100)).toBe(false);
  });

  it('uses Date.now by default when no now is passed', () => {
    const rl = createRateLimiter({ windowMs: 60_000, maxRequests: 1 });
    expect(rl.tryConsume('x')).toBe(true);
    expect(rl.tryConsume('x')).toBe(false);
  });

  it('treats window edges inclusively on entry, exclusively on exit', () => {
    const rl = createRateLimiter({ windowMs: 1000, maxRequests: 1 });
    expect(rl.tryConsume('k', 0)).toBe(true);
    // still within the 1000ms window
    expect(rl.tryConsume('k', 1000)).toBe(false);
    // just past the window
    expect(rl.tryConsume('k', 1001)).toBe(true);
  });

  it('handles a burst followed by a long idle', () => {
    const rl = createRateLimiter({ windowMs: 500, maxRequests: 5 });
    for (let i = 0; i < 5; i++) expect(rl.tryConsume('k', i * 10)).toBe(true);
    expect(rl.tryConsume('k', 60)).toBe(false);
    // skip ahead past any old request
    expect(rl.tryConsume('k', 10_000)).toBe(true);
  });
});
