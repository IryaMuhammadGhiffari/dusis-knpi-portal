import { beforeEach, describe, expect, it } from "vitest";
import { checkRateLimit, resetRateLimits } from "../src/lib/rate-limit";

describe("rate limiting", () => {
  beforeEach(() => {
    resetRateLimits();
  });

  it("mengizinkan permintaan di bawah batas", () => {
    expect(checkRateLimit("uji:1", 2, 60_000).ok).toBe(true);
    expect(checkRateLimit("uji:1", 2, 60_000).ok).toBe(true);
  });

  it("memblokir permintaan setelah batas tercapai", () => {
    checkRateLimit("uji:2", 1, 60_000);
    const blocked = checkRateLimit("uji:2", 1, 60_000);
    expect(blocked.ok).toBe(false);
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);
  });

  it("memisahkan bucket berdasarkan kunci", () => {
    checkRateLimit("uji:3", 1, 60_000);
    expect(checkRateLimit("uji:4", 1, 60_000).ok).toBe(true);
  });
});
