type Window = { count: number; resetAt: number };

/**
 * Fixed-window, in-memory rate limiter. Fine for a single instance or a demo;
 * use Redis or Upstash when running multiple serverless instances.
 */
export function createRateLimiter({ limit, windowMs }: { limit: number; windowMs: number }) {
  const windows = new Map<string, Window>();

  return function check(key: string, now = Date.now()) {
    const current = windows.get(key);
    if (!current || current.resetAt <= now) {
      windows.set(key, { count: 1, resetAt: now + windowMs });
      return { ok: true, remaining: limit - 1, retryAfterMs: 0 };
    }
    if (current.count >= limit) {
      return { ok: false, remaining: 0, retryAfterMs: current.resetAt - now };
    }
    current.count += 1;
    return { ok: true, remaining: limit - current.count, retryAfterMs: 0 };
  };
}
