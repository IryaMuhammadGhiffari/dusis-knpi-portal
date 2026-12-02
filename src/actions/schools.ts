"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { assertSameOrigin, requireCsrf } from "@/lib/csrf";
import { requireActionUser } from "@/lib/session";
import { writeAudit } from "@/lib/audit";
import {
  createSchool,
  deleteSchool,
  getSchoolById,
  isSlugTaken,
  updateSchool,
} from "@/lib/repositories/schools";
import { formString, validateSchoolInput, type FieldErrors } from "@/lib/validation";

export type SchoolFormState = {
  ok?: boolean;
  error?: string;
  errors?: FieldErrors;
  values?: Record<string, string>;
};

export async function createSchoolAction(
  _prev: SchoolFormState,
  formData: FormData,
): Promise<SchoolFormState> {
  let session;
  try {
    session = await requireActionUser(["super_admin", "panitia_kunjungan"]);
    await requireCsrf(formData, session.csrfToken);
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Akses ditolak." };
  }

  const validation = validateSchoolInput(formData);
  if (!validation.ok) return { errors: validation.errors };

  if (await isSlugTaken(validation.data.slug)) {
    return { errors: { slug: "Slug sudah dipakai sekolah lain." } };
  }

  let newId: number;
  try {
    newId = await createSchool(validation.data);
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    if (message.includes("UNIQUE")) {
      return { errors: { slug: "Slug sudah dipakai sekolah lain." } };
    }
    return { error: "Sekolah gagal disimpan." };
  }

  writeAudit({
    userId: session.user.id,
    action: "school.create",
    entity: "school",
    entityId: newId,
  });

  revalidatePath("/dashboard/sekolah");
  revalidatePath("/dashboard");
  redirect(`/dashboard/sekolah/${newId}?status=dibuat`);
}

export async function updateSchoolAction(
  _prev: SchoolFormState,
  formData: FormData,
): Promise<SchoolFormState> {
  let session;
  try {
    session = await requireActionUser(["super_admin", "panitia_kunjungan"]);
    await requireCsrf(formData, session.csrfToken);
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Akses ditolak." };
  }

  const id = Number(formString(formData, "id"));
  if (!Number.isInteger(id) || id <= 0) return { error: "Sekolah tidak valid." };
  const existing = await getSchoolById(id);
  if (!existing) return { error: "Sekolah tidak ditemukan." };

  const validation = validateSchoolInput(formData);
  if (!validation.ok) return { errors: validation.errors };

  if (await isSlugTaken(validation.data.slug, id)) {
    return { errors: { slug: "Slug sudah dipakai sekolah lain." } };
  }

  try {
    await updateSchool(id, validation.data);
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    if (message.includes("UNIQUE")) {
      return { errors: { slug: "Slug sudah dipakai sekolah lain." } };
    }
    return { error: "Perubahan gagal disimpan." };
  }

  writeAudit({
    userId: session.user.id,
    action: "school.update",
    entity: "school",
    entityId: id,
  });

  revalidatePath(`/dashboard/sekolah/${id}`);
  revalidatePath("/dashboard/sekolah");
  revalidatePath("/dashboard");
  redirect(`/dashboard/sekolah/${id}?status=disimpan`);
}

export async function deleteSchoolAction(formData: FormData): Promise<void> {
  const session = await requireActionUser(["super_admin"]);
  await requireCsrf(formData, session.csrfToken);
  await assertSameOrigin();

  const id = Number(formString(formData, "id"));
  if (!Number.isInteger(id) || id <= 0) return;

  const existing = await getSchoolById(id);
  if (!existing) return;

  await deleteSchool(id);
  writeAudit({
    userId: session.user.id,
    action: "school.delete",
    entity: "school",
    entityId: id,
    meta: { name: existing.name },
  });

  revalidatePath("/dashboard/sekolah");
  revalidatePath("/dashboard");
  redirect("/dashboard/sekolah?status=dihapus");
}
