"use server";

import { revalidatePath } from "next/cache";
import { requireCsrf } from "@/lib/csrf";
import { requireActionUser } from "@/lib/session";
import { writeAudit } from "@/lib/audit";
import { hashPassword, passwordIssues } from "@/lib/password";
import { execute } from "@/lib/db";
import {
  countActiveSuperAdmins,
  createUser,
  findUserByEmail,
  getUserById,
  setUserActive,
  updateUserPassword,
} from "@/lib/repositories/users";
import { formString, validateUserInput, type FieldErrors } from "@/lib/validation";

export type UserFormState = {
  ok?: boolean;
  error?: string;
  errors?: FieldErrors;
  message?: string;
};

export async function createUserAction(
  _prev: UserFormState,
  formData: FormData,
): Promise<UserFormState> {
  let session;
  try {
    session = await requireActionUser(["super_admin"]);
    await requireCsrf(formData, session.csrfToken);
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Akses ditolak." };
  }

  const validation = validateUserInput(formData);
  if (!validation.ok) return { errors: validation.errors };

  if (await findUserByEmail(validation.data.email)) {
    return { errors: { email: "Email sudah terdaftar." } };
  }

  try {
    const id = await createUser({
      name: validation.data.name,
      email: validation.data.email,
      role: validation.data.role,
      schoolId: validation.data.schoolId,
      passwordHash: hashPassword(validation.data.password),
    });
    writeAudit({
      userId: session.user.id,
      action: "user.create",
      entity: "user",
      entityId: id,
      meta: { role: validation.data.role },
    });
  } catch {
    return { error: "Pengguna gagal dibuat." };
  }

  revalidatePath("/dashboard/pengguna");
  return { ok: true, message: "Pengguna baru berhasil dibuat." };
}

export async function toggleUserAction(formData: FormData): Promise<void> {
  const session = await requireActionUser(["super_admin"]);
  await requireCsrf(formData, session.csrfToken);

  const id = Number(formString(formData, "id"));
  const activate = formString(formData, "activate") === "1";
  if (!Number.isInteger(id) || id <= 0) return;
  if (id === session.user.id) return;

  const target = await getUserById(id);
  if (!target) return;

  if (!activate && target.role === "super_admin" && (await countActiveSuperAdmins()) <= 1) {
    return;
  }

  await setUserActive(id, activate);
  writeAudit({
    userId: session.user.id,
    action: activate ? "user.activate" : "user.deactivate",
    entity: "user",
    entityId: id,
  });
  revalidatePath("/dashboard/pengguna");
}

export async function resetPasswordAction(
  _prev: UserFormState,
  formData: FormData,
): Promise<UserFormState> {
  let session;
  try {
    session = await requireActionUser(["super_admin"]);
    await requireCsrf(formData, session.csrfToken);
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Akses ditolak." };
  }

  const id = Number(formString(formData, "id"));
  const password = formString(formData, "password");
  if (!Number.isInteger(id) || id <= 0) return { error: "Pengguna tidak valid." };
  if (!(await getUserById(id))) return { error: "Pengguna tidak ditemukan." };

  const issue = passwordIssues(password);
  if (issue) return { errors: { password: issue } };

  await updateUserPassword(id, hashPassword(password));
  await execute("DELETE FROM sessions WHERE user_id = $1", [id]);

  writeAudit({
    userId: session.user.id,
    action: "user.reset_password",
    entity: "user",
    entityId: id,
  });

  return { ok: true, message: "Kata sandi diperbarui. Semua sesi pengguna tersebut telah diakhiri." };
}
