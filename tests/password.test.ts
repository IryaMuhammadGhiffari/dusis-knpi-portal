import { describe, expect, it } from "vitest";
import { hashPassword, passwordIssues, verifyPassword } from "../src/lib/password";

describe("password hashing", () => {
  it("memverifikasi kata sandi yang benar", () => {
    const hash = hashPassword("Rahasia#2026");
    expect(hash.startsWith("scrypt$")).toBe(true);
    expect(verifyPassword("Rahasia#2026", hash)).toBe(true);
  });

  it("menolak kata sandi yang salah", () => {
    const hash = hashPassword("Rahasia#2026");
    expect(verifyPassword("Salah#2026", hash)).toBe(false);
  });

  it("menolak hash yang rusak", () => {
    expect(verifyPassword("apa saja", "bukan-format-hash")).toBe(false);
  });

  it("memvalidasi kekuatan kata sandi", () => {
    expect(passwordIssues("pendek")).toMatch(/minimal 10/);
    expect(passwordIssues("hanyahurufpanjang")).toMatch(/angka/);
    expect(passwordIssues("1234567890123")).toMatch(/huruf/);
    expect(passwordIssues("KataSandi2026")).toBeNull();
  });
});
