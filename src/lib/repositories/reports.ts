import { query, queryOne, execute } from "../db";
import type { BullyingType, ReportStatus } from "../constants";
import type { Report, ReportUpdate } from "../types";

export type ReportFilters = {
  status?: ReportStatus | "semua";
  schoolId?: number | null;
  type?: BullyingType | "semua";
};

export async function createReport(params: {
  ticketHash: string;
  ticketHint: string;
  schoolId: number | null;
  isAnonymous: boolean;
  reporterNameEnc: string | null;
  contactEnc: string | null;
  bullyingType: BullyingType;
  incidentDate: string | null;
  incidentTime: string | null;
  location: string | null;
  description: string;
  evidenceNote: string | null;
  source: "web" | "qr";
}): Promise<number> {
  const result = await query<{ id: number }>(
    `INSERT INTO reports
      (ticket_hash, ticket_hint, school_id, is_anonymous, reporter_name_enc, contact_enc,
       bullying_type, incident_date, incident_time, location, description, evidence_note, source)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)
     RETURNING id`,
    [params.ticketHash, params.ticketHint, params.schoolId, params.isAnonymous ? 1 : 0, params.reporterNameEnc, params.contactEnc, params.bullyingType, params.incidentDate, params.incidentTime, params.location, params.description, params.evidenceNote, params.source],
  );

  const reportId = result[0].id;
  await execute(
    `INSERT INTO report_updates (report_id, user_id, status, note)
     VALUES ($1, NULL, 'baru', 'Laporan diterima melalui portal DUSIS.')`,
    [reportId],
  );

  return reportId;
}

export async function getReportById(id: number): Promise<Report | null> {
  return queryOne<Report>(
    `SELECT r.*, s.name AS school_name, s.slug AS school_slug, u.name AS handler_name
     FROM reports r
     LEFT JOIN schools s ON s.id = r.school_id
     LEFT JOIN users u ON u.id = r.handled_by
     WHERE r.id = $1`,
    [id],
  );
}

export async function getReportByTicketHash(ticketHash: string): Promise<Report | null> {
  return queryOne<Report>(
    `SELECT r.*, s.name AS school_name, s.slug AS school_slug
     FROM reports r
     LEFT JOIN schools s ON s.id = r.school_id
     WHERE r.ticket_hash = $1`,
    [ticketHash],
  );
}

export async function listReports(
  filters: ReportFilters = {},
  scopeSchoolId: number | null = null,
  limit = 200,
): Promise<Report[]> {
  const where: string[] = [];
  const params: any[] = [];
  let index = 1;

  if (scopeSchoolId !== null) {
    where.push(`r.school_id = $${index++}`);
    params.push(scopeSchoolId);
  }
  if (filters.status && filters.status !== "semua") {
    where.push(`r.status = $${index++}`);
    params.push(filters.status);
  }
  if (filters.schoolId) {
    where.push(`r.school_id = $${index++}`);
    params.push(filters.schoolId);
  }
  if (filters.type && filters.type !== "semua") {
    where.push(`r.bullying_type = $${index++}`);
    params.push(filters.type);
  }

  const clause = where.length > 0 ? `WHERE ${where.join(" AND ")}` : "";
  params.push(limit);

  return query<Report>(
    `SELECT r.*, s.name AS school_name, s.slug AS school_slug, u.name AS handler_name
     FROM reports r
     LEFT JOIN schools s ON s.id = r.school_id
     LEFT JOIN users u ON u.id = r.handled_by
     ${clause}
     ORDER BY r.created_at DESC, r.id DESC
     LIMIT $${index}`,
    params,
  );
}

export async function getReportTimeline(reportId: number): Promise<ReportUpdate[]> {
  return query<ReportUpdate>(
    `SELECT ru.*, u.name AS user_name
     FROM report_updates ru
     LEFT JOIN users u ON u.id = ru.user_id
     WHERE ru.report_id = $1
     ORDER BY ru.created_at ASC, ru.id ASC`,
    [reportId],
  );
}

export async function updateReport(
  reportId: number,
  params: {
    status: ReportStatus;
    initialReview: string | null;
    referralTarget: string | null;
    referralNotes: string | null;
    updateNote: string | null;
    userId: number;
  },
): Promise<void> {
  await execute(
    `UPDATE reports SET
      status = $1, initial_review = $2, referral_target = $3, referral_notes = $4,
      handled_by = $5, updated_at = NOW()
     WHERE id = $6`,
    [params.status, params.initialReview, params.referralTarget, params.referralNotes, params.userId, reportId],
  );

  await execute(
    `INSERT INTO report_updates (report_id, user_id, status, note)
     VALUES ($1, $2, $3, $4)`,
    [reportId, params.userId, params.status, params.updateNote],
  );
}

export async function countReportsByStatus(scopeSchoolId: number | null = null): Promise<Record<ReportStatus | "total", number>> {
  const rows = scopeSchoolId === null
    ? await query<{ status: ReportStatus; total: number }>("SELECT status, COUNT(*)::int AS total FROM reports GROUP BY status")
    : await query<{ status: ReportStatus; total: number }>("SELECT status, COUNT(*)::int AS total FROM reports WHERE school_id = $1 GROUP BY status", [scopeSchoolId]);

  const result: Record<ReportStatus | "total", number> = {
    baru: 0,
    dalam_pemeriksaan: 0,
    dirujuk: 0,
    selesai: 0,
    total: 0,
  };
  for (const row of rows) {
    result[row.status] = row.total;
    result.total += row.total;
  }
  return result;
}

export async function countReportsByType(scopeSchoolId: number | null = null): Promise<Record<BullyingType, number>> {
  const rows = scopeSchoolId === null
    ? await query<{ bullying_type: BullyingType; total: number }>("SELECT bullying_type, COUNT(*)::int AS total FROM reports GROUP BY bullying_type")
    : await query<{ bullying_type: BullyingType; total: number }>("SELECT bullying_type, COUNT(*)::int AS total FROM reports WHERE school_id = $1 GROUP BY bullying_type", [scopeSchoolId]);

  const result: Record<BullyingType, number> = {
    fisik: 0,
    verbal: 0,
    pengucilan: 0,
    intimidasi: 0,
    cyberbullying: 0,
    lainnya: 0,
  };
  for (const row of rows) {
    result[row.bullying_type] = row.total;
  }
  return result;
}
