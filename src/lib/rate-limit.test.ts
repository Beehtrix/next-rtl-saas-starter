import { describe, expect, it } from "vitest";
import { createRateLimiter } from "./rate-limit";

describe("createRateLimiter", () => {
  it("allows requests up to the limit within a window", () => {
    const check = createRateLimiter({ limit: 2, windowMs: 1000 });
    expect(check("u", 0).ok).toBe(true);
    expect(check("u", 10).ok).toBe(true);
    expect(check("u", 20)).toEqual({ ok: false, remaining: 0, retryAfterMs: 980 });
  });

  it("resets after the window and tracks keys separately", () => {
    const check = createRateLimiter({ limit: 1, windowMs: 1000 });
    expect(check("a", 0).ok).toBe(true);
    expect(check("b", 0).ok).toBe(true);
    expect(check("a", 500).ok).toBe(false);
    expect(check("a", 1000).ok).toBe(true);
  });
});
