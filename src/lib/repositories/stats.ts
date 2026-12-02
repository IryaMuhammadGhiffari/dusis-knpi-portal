import { query, queryOne } from "../db";
import { BULLYING_TYPES, type BullyingType, type ReportStatus } from "../constants";
import { countReportsByStatus, countReportsByType } from "./reports";
import { countSchoolsByVisitStatus } from "./schools";
import { getQuestionnaireSummary } from "./questionnaires";

export type RecapData = {
  schools: Awaited<ReturnType<typeof countSchoolsByVisitStatus>> & { participants: number };
  reports: {
    byStatus: Record<ReportStatus | "total", number>;
    byType: Record<BullyingType, number>;
  };
  questionnaires: Awaited<ReturnType<typeof getQuestionnaireSummary>>;
  reportsBySchool: { school_id: number | null; school_name: string | null; total: number }[];
  monthlyReports: { month: string; total: number }[];
  upcomingVisits: {
    id: number;
    name: string;
    visit_date: string;
    visit_status: string;
  }[];
};

export async function getRecap(scopeSchoolId: number | null = null): Promise<RecapData> {
  const dbSchools = await countSchoolsByVisitStatus();
  const schools =
    scopeSchoolId === null
      ? dbSchools
      : (() => {
          // placeholder; filled below
          return dbSchools;
        })();

  // For scoped, recompute school counts for that school only.
  let scopedSchools = dbSchools;
  if (scopeSchoolId !== null) {
    const rows = await query<{ visit_status: string; total: number }>(
      "SELECT visit_status, COUNT(*)::int AS total FROM schools WHERE id = $1 GROUP BY visit_status",
      [scopeSchoolId],
    );
    const result = { belum_dikonfirmasi: 0, terkonfirmasi: 0, terlaksana: 0, total: 0 };
    for (const row of rows) {
      if (row.visit_status in result) {
        (result as any)[row.visit_status] = row.total;
      }
      result.total += row.total;
    }
    scopedSchools = result as any;
  }

  const participantRow = scopeSchoolId === null
    ? await queryOne<{ participants: number }>("SELECT COALESCE(SUM(participant_count), 0)::int AS participants FROM schools WHERE visit_status = 'terlaksana'")
    : await queryOne<{ participants: number }>("SELECT COALESCE(SUM(participant_count), 0)::int AS participants FROM schools WHERE visit_status = 'terlaksana' AND id = $1", [scopeSchoolId]);

  const reportsBySchool = scopeSchoolId === null
    ? await query<{ school_id: number | null; school_name: string | null; total: number }>(
        `SELECT r.school_id, s.name AS school_name, COUNT(*)::int AS total
         FROM reports r LEFT JOIN schools s ON s.id = r.school_id
         GROUP BY r.school_id, s.name ORDER BY total DESC LIMIT 22`,
      )
    : await query<{ school_id: number | null; school_name: string | null; total: number }>(
        `SELECT r.school_id, s.name AS school_name, COUNT(*)::int AS total
         FROM reports r LEFT JOIN schools s ON s.id = r.school_id
         WHERE r.school_id = $1 GROUP BY r.school_id, s.name`,
        [scopeSchoolId],
      );

  const monthlyReports = scopeSchoolId === null
    ? await query<{ month: string; total: number }>(
        `SELECT to_char(created_at, 'YYYY-MM') AS month, COUNT(*)::int AS total
         FROM reports GROUP BY month ORDER BY month DESC LIMIT 6`,
      )
    : await query<{ month: string; total: number }>(
        `SELECT to_char(created_at, 'YYYY-MM') AS month, COUNT(*)::int AS total
         FROM reports WHERE school_id = $1 GROUP BY month ORDER BY month DESC LIMIT 6`,
        [scopeSchoolId],
      );

  const upcomingVisits = scopeSchoolId === null
    ? await query<{ id: number; name: string; visit_date: string; visit_status: string }>(
        `SELECT id, name, visit_date, visit_status FROM schools
         WHERE visit_date IS NOT NULL AND visit_status != 'terlaksana'
         ORDER BY visit_date ASC LIMIT 6`,
      )
    : await query<{ id: number; name: string; visit_date: string; visit_status: string }>(
        `SELECT id, name, visit_date, visit_status FROM schools
         WHERE id = $1 AND visit_date IS NOT NULL AND visit_status != 'terlaksana'`,
        [scopeSchoolId],
      );

  return {
    schools: { ...scopedSchools, participants: participantRow?.participants ?? 0 },
    reports: {
      byStatus: await countReportsByStatus(scopeSchoolId),
      byType: await countReportsByType(scopeSchoolId),
    },
    questionnaires: await getQuestionnaireSummary(scopeSchoolId),
    reportsBySchool,
    monthlyReports: monthlyReports.reverse(),
    upcomingVisits,
  };
}

export async function getSchoolLevelSummary(scopeSchoolId: number | null = null): Promise<{
  level: string;
  total: number;
  visited: number;
  participants: number;
}[]> {
  const rows = scopeSchoolId === null
    ? await query<{ level: string; total: number; visited: number; participants: number }>(
        `SELECT level, COUNT(*)::int AS total,
                SUM(CASE WHEN visit_status = 'terlaksana' THEN 1 ELSE 0 END)::int AS visited,
                COALESCE(SUM(CASE WHEN visit_status = 'terlaksana' THEN participant_count ELSE 0 END), 0)::int AS participants
         FROM schools GROUP BY level ORDER BY level`,
      )
    : await query<{ level: string; total: number; visited: number; participants: number }>(
        `SELECT level, COUNT(*)::int AS total,
                SUM(CASE WHEN visit_status = 'terlaksana' THEN 1 ELSE 0 END)::int AS visited,
                COALESCE(SUM(CASE WHEN visit_status = 'terlaksana' THEN participant_count ELSE 0 END), 0)::int AS participants
         FROM schools WHERE id = $1 GROUP BY level`,
        [scopeSchoolId],
      );

  return rows.map((row) => ({
    ...row,
    visited: Number(row.visited ?? 0),
    participants: Number(row.participants ?? 0),
  }));
}
