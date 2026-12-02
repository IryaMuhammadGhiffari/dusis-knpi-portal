import { query, queryOne, execute } from "../db";
import type { Role } from "../constants";
import type { UserRow } from "../types";

type UserWithPassword = UserRow & { password_hash: string };

export async function findUserByEmail(email: string): Promise<UserWithPassword | null> {
  return queryOne<UserWithPassword>(
    `SELECT u.id, u.name, u.email, u.password_hash, u.role, u.school_id, u.is_active,
            u.created_at, s.name AS school_name
     FROM users u
     LEFT JOIN schools s ON s.id = u.school_id
     WHERE u.email = $1`,
    [email],
  );
}

export async function getUserById(id: number): Promise<UserRow | null> {
  return queryOne<UserRow>(
    `SELECT u.id, u.name, u.email, u.role, u.school_id, u.is_active, u.created_at,
            s.name AS school_name
     FROM users u
     LEFT JOIN schools s ON s.id = u.school_id
     WHERE u.id = $1`,
    [id],
  );
}

export async function listUsers(): Promise<UserRow[]> {
  return query<UserRow>(
    `SELECT u.id, u.name, u.email, u.role, u.school_id, u.is_active, u.created_at,
            s.name AS school_name
     FROM users u
     LEFT JOIN schools s ON s.id = u.school_id
     ORDER BY u.role, u.name`,
  );
}

export async function createUser(params: {
  name: string;
  email: string;
  role: Role;
  schoolId: number | null;
  passwordHash: string;
}): Promise<number> {
  const result = await query<{ id: number }>(
    `INSERT INTO users (name, email, role, school_id, password_hash)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id`,
    [params.name, params.email, params.role, params.schoolId, params.passwordHash],
  );
  return result[0].id;
}

export async function setUserActive(id: number, active: boolean): Promise<void> {
  await execute("UPDATE users SET is_active = $1, updated_at = NOW() WHERE id = $2", [active ? 1 : 0, id]);
}

export async function updateUserPassword(id: number, passwordHash: string): Promise<void> {
  await execute("UPDATE users SET password_hash = $1, updated_at = NOW() WHERE id = $2", [passwordHash, id]);
}

export async function countActiveUsersByRole(): Promise<Record<Role, number>> {
  const rows = await query<{ role: Role; total: number }>(
    "SELECT role, COUNT(*)::int AS total FROM users WHERE is_active = 1 GROUP BY role",
  );

  const result: Record<Role, number> = {
    super_admin: 0,
    tim_dusis: 0,
    panitia_kunjungan: 0,
    pic_sekolah: 0,
  };
  for (const row of rows) result[row.role] = row.total;
  return result;
}

export async function countActiveSuperAdmins(): Promise<number> {
  const row = await queryOne<{ total: number }>(
    "SELECT COUNT(*)::int AS total FROM users WHERE role = 'super_admin' AND is_active = 1",
  );
  return row?.total ?? 0;
}
