import {
  createCipheriv,
  createDecipheriv,
  createHash,
  randomBytes,
  timingSafeEqual,
} from "node:crypto";

const TICKET_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function appKey(): Buffer {
  const secret = process.env.APP_SECRET;
  if (!secret && process.env.NODE_ENV === "production") {
    throw new Error("APP_SECRET wajib diatur pada lingkungan produksi.");
  }
  return createHash("sha256")
    .update(secret || "dusis-dev-only-secret-change-me")
    .digest();
}

export function sha256Hex(value: string): string {
  return createHash("sha256").update(value, "utf8").digest("hex");
}

export function randomToken(bytes = 32): string {
  return randomBytes(bytes).toString("base64url");
}

export function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

export function encryptSecret(plainText: string): string {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", appKey(), iv);
  const encrypted = Buffer.concat([cipher.update(plainText, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `v1.${Buffer.concat([iv, tag, encrypted]).toString("base64url")}`;
}

export function decryptSecret(payload: string | null | undefined): string | null {
  if (!payload) return null;
  try {
    const [version, data] = payload.split(".");
    if (version !== "v1" || !data) return null;

    const raw = Buffer.from(data, "base64url");
    const iv = raw.subarray(0, 12);
    const tag = raw.subarray(12, 28);
    const encrypted = raw.subarray(28);

    const decipher = createDecipheriv("aes-256-gcm", appKey(), iv);
    decipher.setAuthTag(tag);
    return Buffer.concat([decipher.update(encrypted), decipher.final()]).toString("utf8");
  } catch {
    return null;
  }
}

export function generateTicket(): string {
  const pick = () =>
    Array.from({ length: 4 }, () => TICKET_ALPHABET[randomBytes(1)[0] % TICKET_ALPHABET.length]).join("");
  return `DUS-${pick()}-${pick()}`;
}

export function normalizeTicket(input: string): string {
  return input.trim().toUpperCase().replace(/\s+/g, "");
}

export function isValidTicket(input: string): boolean {
  return /^DUS-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(normalizeTicket(input));
}
