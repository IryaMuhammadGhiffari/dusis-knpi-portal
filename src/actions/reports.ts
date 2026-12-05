"use server";

import { revalidatePath } from "next/cache";
import { assertSameOrigin, requireCsrf } from "@/lib/csrf";
import { encryptSecret, generateTicket, normalizeTicket, sha256Hex } from "@/lib/crypto";
import { limitByIp } from "@/lib/rate-limit";
import { requireActionUser } from "@/lib/session";
import { writeAudit } from "@/lib/audit";
import { getSchoolBySlug } from "@/lib/repositories/schools";
import {
  createReport,
  getReportById,
  getReportByTicketHash,
  getReportTimeline,
  updateReport,
} from "@/lib/repositories/reports";
import {
  formString,
  parseTrackingCode,
  validateReportInput,
  validateReportUpdate,
  type FieldErrors,
} from "@/lib/validation";

export type SubmitReportState = {
  ok?: boolean;
  ticket?: string;
  error?: string;
  errors?: FieldErrors;
};

export async function submitReportAction(
  _prev: SubmitReportState,
  formData: FormData,
): Promise<SubmitReportState> {
  try {
    await assertSameOrigin();
  } catch {
    return { error: "Permintaan tidak dapat diverifikasi. Muat ulang halaman." };
  }

  const limit = await limitByIp("report-submit", 5, 60 * 60 * 1000);
  if (!limit.ok) {
    return {
      error: `Batas pengiriman tercapai. Coba lagi dalam ${Math.ceil(limit.retryAfterSeconds / 60)} menit.`,
    };
  }

  const validation = validateReportInput(formData);
  if (!validation.ok) return { errors: validation.errors };

  const { data } = validation;
  let schoolId: number | null = null;
  if (data.schoolSlug) {
    const school = await getSchoolBySlug(data.schoolSlug);
    if (!school) {
      return { errors: { school_slug: "Sekolah tidak dikenali. Pilih dari daftar." } };
    }
    schoolId = school.id;
  }

  let ticket = "";
  let reportId: number | null = null;

  for (let attempt = 0; attempt < 3; attempt += 1) {
    ticket = generateTicket();
    try {
      reportId = await createReport({
        ticketHash: sha256Hex(ticket),
        ticketHint: ticket.slice(-4),
        schoolId,
        isAnonymous: data.isAnonymous,
        reporterNameEnc: data.reporterName ? encryptSecret(data.reporterName) : null,
        contactEnc: data.contact ? encryptSecret(data.contact) : null,
        bullyingType: data.bullyingType,
        incidentDate: data.incidentDate,
        incidentTime: data.incidentTime,
        location: data.location,
        description: data.description,
        evidenceNote: data.evidenceNote,
        source: data.source,
      });
      break;
    } catch (error) {
      const message = error instanceof Error ? error.message : "";
      if (!message.includes("UNIQUE") || attempt === 2) {
        return { error: "Laporan gagal disimpan. Silakan coba lagi." };
      }
    }
  }

  if (!reportId) return { error: "Laporan gagal disimpan. Silakan coba lagi." };

  writeAudit({ userId: null, action: "report.create", entity: "report", entityId: reportId });
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/laporan");

  return { ok: true, ticket };
}

export type TrackState = {
  ok?: boolean;
  error?: string;
  result?: {
    ticketHint: string;
    type: string;
    schoolName: string | null;
    status: string;
    createdAt: string;
    updatedAt: string;
    incidentDate: string | null;
    timeline: { status: string; createdAt: string }[];
  };
};

export async function trackReportAction(_prev: TrackState, formData: FormData): Promise<TrackState> {
  try {
    await assertSameOrigin();
  } catch {
    return { error: "Permintaan tidak dapat diverifikasi." };
  }

  const limit = await limitByIp("report-track", 20, 10 * 60 * 1000);
  if (!limit.ok) {
    return { error: "Terlalu banyak percobaan. Coba lagi beberapa saat lagi." };
  }

  const raw = formString(formData, "ticket");
  const code = parseTrackingCode(raw);
  if (!code) {
    return { error: "Format tiket tidak valid. Contoh: DUS-AB12-CD34." };
  }

  const report = await getReportByTicketHash(sha256Hex(normalizeTicket(code)));
  if (!report) {
    return { error: "Tiket tidak ditemukan. Periksa kembali kode unikmu." };
  }

  const timeline = (await getReportTimeline(report.id)).map((entry) => ({
    status: entry.status,
    createdAt: entry.created_at,
  }));

  return {
    ok: true,
    result: {
      ticketHint: report.ticket_hint,
      type: report.bullying_type,
      schoolName: report.school_name ?? null,
      status: report.status,
      createdAt: report.created_at,
      updatedAt: report.updated_at,
      incidentDate: report.incident_date,
      timeline,
    },
  };
}

export type UpdateReportState = {
  ok?: boolean;
  error?: string;
  errors?: FieldErrors;
  message?: string;
};

export async function updateReportAction(
  _prev: UpdateReportState,
  formData: FormData,
): Promise<UpdateReportState> {
  let session;
  try {
    session = await requireActionUser(["super_admin", "tim_dusis"]);
    await requireCsrf(formData, session.csrfToken);
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Akses ditolak." };
  }

  const reportId = Number(formString(formData, "report_id"));
  if (!Number.isInteger(reportId) || reportId <= 0) {
    return { error: "Laporan tidak valid." };
  }

  const report = await getReportById(reportId);
  if (!report) return { error: "Laporan tidak ditemukan." };

  const validation = validateReportUpdate(formData);
  if (!validation.ok) return { errors: validation.errors };

  await updateReport(reportId, {
    status: validation.data.status,
    initialReview: validation.data.initialReview,
    referralTarget: validation.data.referralTarget,
    referralNotes: validation.data.referralNotes,
    updateNote: validation.data.updateNote,
    userId: session.user.id,
  });

  writeAudit({
    userId: session.user.id,
    action: "report.update",
    entity: "report",
    entityId: reportId,
    meta: { status: validation.data.status },
  });

  revalidatePath(`/dashboard/laporan/${reportId}`);
  revalidatePath("/dashboard/laporan");
  revalidatePath("/dashboard");

  return { ok: true, message: "Status dan catatan laporan berhasil diperbarui." };
}
