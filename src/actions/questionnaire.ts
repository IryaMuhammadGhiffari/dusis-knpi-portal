"use server";

import { assertSameOrigin } from "@/lib/csrf";
import { limitByIp } from "@/lib/rate-limit";
import { getSchoolBySlug } from "@/lib/repositories/schools";
import { createQuestionnaire } from "@/lib/repositories/questionnaires";
import { QUESTIONNAIRE_ITEMS } from "@/lib/constants";
import { formString, cleanMultiline, singleLine } from "@/lib/validation";
import type { FieldErrors } from "@/lib/validation";

export type QuestionnaireState = {
  ok?: boolean;
  error?: string;
  errors?: FieldErrors;
};

export async function submitQuestionnaireAction(
  _prev: QuestionnaireState,
  formData: FormData,
): Promise<QuestionnaireState> {
  try {
    await assertSameOrigin();
  } catch {
    return { error: "Permintaan tidak dapat diverifikasi." };
  }

  const limit = await limitByIp("questionnaire", 10, 60 * 60 * 1000);
  if (!limit.ok) {
    return { error: "Batas pengiriman kuesioner tercapai. Coba lagi nanti." };
  }

  const errors: FieldErrors = {};
  const schoolSlug = singleLine(formString(formData, "school_slug"), 100);
  const grade = singleLine(formString(formData, "grade"), 30) || null;
  const feedback = cleanMultiline(formString(formData, "feedback"), 500) || null;
  const honeypot = formString(formData, "website");

  if (honeypot) errors.form = "Pengiriman tidak valid.";
  if (!schoolSlug) errors.school_slug = "Pilih sekolahmu.";

  const answers: Record<string, number> = {};
  for (const item of QUESTIONNAIRE_ITEMS) {
    const value = Number(formString(formData, item.key));
    if (!Number.isInteger(value) || value < 1 || value > 5) {
      errors[item.key] = "Pilih jawaban 1 sampai 5.";
    } else {
      answers[item.key] = value;
    }
  }

  if (Object.keys(errors).length > 0) return { errors };

  const school = await getSchoolBySlug(schoolSlug);
  if (!school) return { errors: { school_slug: "Sekolah tidak ditemukan." } };

  await createQuestionnaire({
    schoolId: school.id,
    grade,
    answers,
    feedback,
  });

  return { ok: true };
}
