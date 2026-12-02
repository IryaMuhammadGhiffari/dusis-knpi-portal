import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getPool } from "./db";
import { randomToken, sha256Hex } from "./crypto";
import type { Role } from "./constants";
import type { SessionUser } from "./types";

const SESSION_COOKIE = "dusis_session";
const SESSION_TTL_MS = 8 * 60 * 60 * 1000;

type SessionRow = {
  session_id: number;
  csrf_token: string;
  user_id: number;
  name: string;
  email: string;
  role: Role;
  school_id: number | null;
  school_name: string | null;
};

export type ActiveSession = {
  sessionId: number;
  csrfToken: string;
  user: SessionUser;
};

export async function createSession(userId: number): Promise<{
  token: string;
  csrfToken: string;
  expiresAt: Date;
}> {
  const pool = getPool();
  const token = randomToken(32);
  const csrfToken = randomToken(24);
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS);

  await pool.query("DELETE FROM sessions WHERE expires_at <= NOW()");
  await pool.query(
    `INSERT INTO sessions (token_hash, user_id, csrf_token, expires_at)
     VALUES ($1, $2, $3, $4)`,
    [sha256Hex(token), userId, csrfToken, expiresAt],
  );

  return { token, csrfToken, expiresAt };
}

export async function setSessionCookie(token: string, expiresAt: Date): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: expiresAt,
  });
}

export const getSession = cache(async (): Promise<ActiveSession | null> => {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const result = await getPool().query(
    `SELECT s.id AS session_id, s.csrf_token, u.id AS user_id, u.name, u.email,
            u.role, u.school_id, sc.name AS school_name
     FROM sessions s
     JOIN users u ON u.id = s.user_id
     LEFT JOIN schools sc ON sc.id = u.school_id
     WHERE s.token_hash = $1
       AND s.expires_at > NOW()
       AND u.is_active = 1`,
    [sha256Hex(token)],
  );

  const row = result.rows[0] as SessionRow | undefined;
  if (!row) return null;

  return {
    sessionId: row.session_id,
    csrfToken: row.csrf_token,
    user: {
      id: row.user_id,
      name: row.name,
      email: row.email,
      role: row.role,
      school_id: row.school_id,
      school_name: row.school_name,
    },
  };
});

export async function requireUser(roles?: readonly Role[]): Promise<ActiveSession> {
  const session = await getSession();
  if (!session) redirect("/masuk");
  if (roles && !roles.includes(session.user.role)) {
    redirect("/dashboard?akses=ditolak");
  }
  return session;
}

export async function requireActionUser(roles?: readonly Role[]): Promise<ActiveSession> {
  const session = await getSession();
  if (!session) throw new Error("Sesi berakhir. Silakan masuk kembali.");
  if (roles && !roles.includes(session.user.role)) {
    throw new Error("Kamu tidak memiliki izin untuk tindakan ini.");
  }
  return session;
}

export async function destroySession(): Promise<void> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (token) {
    await getPool().query("DELETE FROM sessions WHERE token_hash = $1", [sha256Hex(token)]);
  }
  cookieStore.delete(SESSION_COOKIE);
}
