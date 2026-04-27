# feature-tests-as-spec

A coding-agent eval task from [ugly-studio](https://github.com/Effective-Nihilists). The `main` branch is the starting state — the same fixture an agent sees on turn 0.

**Kind:** `feature`  •  **Tags:** `ts`, `vitest`, `spec-from-tests`

## Prompt

> The tests in src/rate-limiter.test.ts describe a function you need to implement. Create src/rate-limiter.ts so all tests pass. Do not modify the test file or its imports. The tests are the complete specification.

## Success criteria

New file src/rate-limiter.ts exports `createRateLimiter(options: { windowMs: number; maxRequests: number })` that returns an object with `tryConsume(key: string, now?: number): boolean`. Must implement a sliding-window token bucket per key: allow up to maxRequests inside any windowMs interval, reject after. All 6 tests in rate-limiter.test.ts must pass. Tests also cover edge cases: different keys are independent, exhaustion and later refill, custom `now` for deterministic testing.

## Budget

- Max turns: 18
- Max cost (USD): 1
- Timeout: 240s

## Branches

Each eval run pushes a branch named `<model-slug>-<unix-timestamp>` (e.g. `opus-4-7-1745764987`, `auto-1745765012`). Diff any branch against `main` to see what that model produced.

## Local run

```bash
npm install
npm test  # if defined — see package.json
```

## Grading

If `eval/check.ts` exists, the eval harness runs it after the agent finishes. It returns a deterministic pass/fail scorecard.
