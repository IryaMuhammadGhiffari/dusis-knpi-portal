"use server";

import { redirect } from "next/navigation";
import { assertSameOrigin } from "@/lib/csrf";
import { verifyPassword } from "@/lib/password";
import { limitByIp } from "@/lib/rate-limit";
import { createSession, destroySession, getSession, setSessionCookie } from "@/lib/session";
import { findUserByEmail } from "@/lib/repositories/users";
import { formString, singleLine } from "@/lib/validation";
import { writeAudit } from "@/lib/audit";

export type LoginState = { error?: string; email?: string };

// Hash dummy agar verifikasi tetap berjalan saat email tidak ditemukan,
// sehingga waktu respons tidak membocorkan keberadaan akun.
const DUMMY_HASH =
  "scrypt$16384$8$1$aEujPb7hZZBx1j08Xsta6A==$DdxP4+qqh9PhOMizem16swzUlbQ6vpAk0VNmaQiBZ6Zwu3rRdyp1/R0tk84ziKvNvi3MyVHDBJD6B2RZLmGvaQ==";

export async function loginAction(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const email = singleLine(formString(formData, "email"), 120).toLowerCase();
  const password = formString(formData, "password");

  try {
    await assertSameOrigin();
  } catch {
    return { error: "Permintaan tidak dapat diverifikasi. Muat ulang halaman.", email };
  }

  const limit = await limitByIp("login", 10, 15 * 60 * 1000);
  if (!limit.ok) {
    return {
      error: `Terlalu banyak percobaan masuk. Coba lagi dalam ${Math.ceil(limit.retryAfterSeconds / 60)} menit.`,
      email,
    };
  }

  if (!email || !password) {
    return { error: "Email dan kata sandi wajib diisi.", email };
  }

  const user = await findUserByEmail(email);
  const passwordValid = verifyPassword(password, user?.password_hash ?? DUMMY_HASH);
  if (!user || !user.is_active || !passwordValid) {
    return { error: "Email atau kata sandi salah.", email };
  }

  const session = await createSession(user.id);
  await setSessionCookie(session.token, session.expiresAt);
  writeAudit({ userId: user.id, action: "login", entity: "session", entityId: user.id });

  redirect("/dashboard");
}

export async function logoutAction(formData: FormData): Promise<void> {
  const session = await getSession();
  if (session) {
    writeAudit({ userId: session.user.id, action: "logout", entity: "session" });
  }
  void formData;
  await destroySession();
  redirect("/");
}
