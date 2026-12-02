import { query, queryOne, execute } from "../db";
import type { Questionnaire } from "../types";

export async function createQuestionnaire(params: {
  schoolId: number | null;
  grade: string | null;
  answers: Record<string, number>;
  feedback: string | null;
}): Promise<number> {
  const values = Object.values(params.answers);
  const avg = values.reduce((sum, value) => sum + value, 0) / values.length;

  const result = await query<{ id: number }>(
    `INSERT INTO questionnaires (school_id, grade, answers, understanding_avg, feedback)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id`,
    [params.schoolId, params.grade, JSON.stringify(params.answers), Math.round(avg * 100) / 100, params.feedback],
  );

  return result[0].id;
}

export async function getQuestionnaireSummary(scopeSchoolId: number | null = null): Promise<{
  total: number;
  average: number;
  bySchool: { school_id: number | null; school_name: string | null; total: number; average: number }[];
  recent: Questionnaire[];
}> {
  const scoped = scopeSchoolId !== null;
  const where = scoped ? "WHERE q.school_id = $1" : "";
  const params = scoped ? [scopeSchoolId] : [];

  const totals = await queryOne<{ total: number; average: number }>(
    `SELECT COUNT(*)::int AS total, COALESCE(AVG(q.understanding_avg), 0)::float AS average
     FROM questionnaires q ${where}`,
    params,
  );

  const bySchool = await query<{ school_id: number | null; school_name: string | null; total: number; average: number }>(
    `SELECT q.school_id, s.name AS school_name, COUNT(*)::int AS total,
            ROUND(AVG(q.understanding_avg)::numeric, 2)::float AS average
     FROM questionnaires q
     LEFT JOIN schools s ON s.id = q.school_id
     ${where}
     GROUP BY q.school_id, s.name
     ORDER BY total DESC`,
    params,
  );

  const recent = await query<Questionnaire>(
    `SELECT q.*, s.name AS school_name
     FROM questionnaires q
     LEFT JOIN schools s ON s.id = q.school_id
     ${where}
     ORDER BY q.created_at DESC
     LIMIT 10`,
    params,
  );

  return {
    total: totals?.total ?? 0,
    average: totals?.average ?? 0,
    bySchool,
    recent,
  };
}

export async function listQuestionnaires(scopeSchoolId: number | null = null, limit = 100): Promise<Questionnaire[]> {
  if (scopeSchoolId !== null) {
    return query<Questionnaire>(
      `SELECT q.*, s.name AS school_name
       FROM questionnaires q
       LEFT JOIN schools s ON s.id = q.school_id
       WHERE q.school_id = $1
       ORDER BY q.created_at DESC LIMIT $2`,
      [scopeSchoolId, limit],
    );
  }
  return query<Questionnaire>(
    `SELECT q.*, s.name AS school_name
     FROM questionnaires q
     LEFT JOIN schools s ON s.id = q.school_id
     ORDER BY q.created_at DESC LIMIT $1`,
    [limit],
  );
}
