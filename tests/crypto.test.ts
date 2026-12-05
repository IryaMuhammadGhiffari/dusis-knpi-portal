import { describe, expect, it } from "vitest";
import {
  decryptSecret,
  encryptSecret,
  generateTicket,
  isValidTicket,
  normalizeTicket,
  sha256Hex,
} from "../src/lib/crypto";

describe("enkripsi data sensitif", () => {
  it("mengenkripsi dan mendekripsi kontak", () => {
    const plain = "pelapor@example.com";
    const encrypted = encryptSecret(plain);
    expect(encrypted).not.toContain(plain);
    expect(decryptSecret(encrypted)).toBe(plain);
  });

  it("menghasilkan ciphertext berbeda untuk data yang sama", () => {
    const first = encryptSecret("08123456789");
    const second = encryptSecret("08123456789");
    expect(first).not.toBe(second);
    expect(decryptSecret(first)).toBe("08123456789");
    expect(decryptSecret(second)).toBe("08123456789");
  });

  it("mengembalikan null untuk ciphertext rusak", () => {
    expect(decryptSecret("v1.payload-rusak")).toBeNull();
    expect(decryptSecret(null)).toBeNull();
  });
});

describe("tiket laporan", () => {
  it("membuat tiket dengan format yang valid", () => {
    const ticket = generateTicket();
    expect(isValidTicket(ticket)).toBe(true);
    expect(ticket).toMatch(/^DUS-[A-Z0-9]{4}-[A-Z0-9]{4}$/);
  });

  it("menormalisasi input tiket", () => {
    expect(normalizeTicket("  dus-ab12-cd34 ")).toBe("DUS-AB12-CD34");
    expect(isValidTicket("dus-ab12-cd34")).toBe(true);
  });

  it("menolak format tiket yang salah", () => {
    expect(isValidTicket("DUS-123")).toBe(false);
    expect(isValidTicket("bukan-tiket")).toBe(false);
  });

  it("menghasilkan hash yang deterministik", () => {
    expect(sha256Hex("DUS-AB12-CD34")).toBe(sha256Hex("DUS-AB12-CD34"));
    expect(sha256Hex("DUS-AB12-CD34")).not.toBe(sha256Hex("DUS-AB12-CD35"));
  });
});

