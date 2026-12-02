import { headers } from "next/headers";
import { safeEqual } from "./crypto";
import { formString } from "./validation";

export class SecurityError extends Error {
  constructor(message = "Permintaan tidak dapat diverifikasi.") {
    super(message);
    this.name = "SecurityError";
  }
}

export async function assertSameOrigin(): Promise<void> {
  const headerStore = await headers();
  const origin = headerStore.get("origin");
  if (!origin) return;

  let originHost: string;
  try {
    originHost = new URL(origin).host;
  } catch {
    throw new SecurityError("Origin permintaan tidak valid.");
  }

  const forwardedHost = headerStore.get("x-forwarded-host");
  const host = forwardedHost?.split(",")[0].trim() || headerStore.get("host");
  if (!host || originHost !== host) {
    throw new SecurityError("Permintaan lintas situs ditolak.");
  }
}

export async function requireCsrf(formData: FormData, expectedToken: string): Promise<void> {
  await assertSameOrigin();
  const provided = formString(formData, "_csrf");
  if (!provided || !safeEqual(provided, expectedToken)) {
    throw new SecurityError("Token CSRF tidak valid. Muat ulang halaman.");
  }
}
