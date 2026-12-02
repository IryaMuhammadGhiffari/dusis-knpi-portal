import { query, queryOne, execute } from "../db";
import type { Level, VisitStatus } from "../constants";
import type { School } from "../types";
import type { SchoolInput } from "../validation";

export type SchoolFilters = {
  status?: VisitStatus | "semua";
  level?: Level | "semua";
  search?: string;
};

export async function listSchools(filters: SchoolFilters = {}): Promise<School[]> {
  const where: string[] = [];
  const params: any[] = [];
  let index = 1;

  if (filters.status && filters.status !== "semua") {
    where.push(`visit_status = $${index++}`);
    params.push(filters.status);
  }
  if (filters.level && filters.level !== "semua") {
    where.push(`level = $${index++}`);
    params.push(filters.level);
  }
  if (filters.search?.trim()) {
    where.push(`(name ILIKE $${index} OR pic_name ILIKE $${index} OR address ILIKE $${index})`);
    params.push(`%${filters.search.trim()}%`);
    index += 1;
  }

  const clause = where.length > 0 ? `WHERE ${where.join(" AND ")}` : "";
  return query<School>(`SELECT * FROM schools ${clause} ORDER BY level, name`, params);
}

export async function listSchoolsForSelect(): Promise<Pick<School, "id" | "name" | "slug" | "level">[]> {
  return query(`SELECT id, name, slug, level FROM schools ORDER BY level, name`);
}

export async function getSchoolById(id: number): Promise<School | null> {
  return queryOne<School>("SELECT * FROM schools WHERE id = $1", [id]);
}

export async function getSchoolBySlug(slug: string): Promise<School | null> {
  return queryOne<School>("SELECT * FROM schools WHERE slug = $1", [slug]);
}

export async function isSlugTaken(slug: string, excludeId?: number): Promise<boolean> {
  const row = excludeId
    ? await queryOne("SELECT id FROM schools WHERE slug = $1 AND id != $2", [slug, excludeId])
    : await queryOne("SELECT id FROM schools WHERE slug = $1", [slug]);
  return Boolean(row);
}

export async function createSchool(input: SchoolInput): Promise<number> {
  const result = await query<{ id: number }>(
    `INSERT INTO schools
      (name, slug, level, address, pic_name, pic_phone, pic_email, visit_date,
       visit_status, participant_count, notes)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
     RETURNING id`,
    [input.name, input.slug, input.level, input.address, input.picName, input.picPhone, input.picEmail, input.visitDate, input.visitStatus, input.participantCount, input.notes],
  );
  return result[0].id;
}

export async function updateSchool(id: number, input: SchoolInput): Promise<void> {
  await execute(
    `UPDATE schools SET
      name = $1, slug = $2, level = $3, address = $4, pic_name = $5, pic_phone = $6,
      pic_email = $7, visit_date = $8, visit_status = $9, participant_count = $10, notes = $11,
      updated_at = NOW()
     WHERE id = $12`,
    [input.name, input.slug, input.level, input.address, input.picName, input.picPhone, input.picEmail, input.visitDate, input.visitStatus, input.participantCount, input.notes, id],
  );
}

export async function updateVisitStatus(id: number, status: VisitStatus): Promise<void> {
  await execute("UPDATE schools SET visit_status = $1, updated_at = NOW() WHERE id = $2", [status, id]);
}

export async function deleteSchool(id: number): Promise<void> {
  await execute("DELETE FROM schools WHERE id = $1", [id]);
}

export async function countSchoolsByVisitStatus(): Promise<Record<VisitStatus | "total", number>> {
  const rows = await query<{ visit_status: VisitStatus; total: number }>(
    "SELECT visit_status, COUNT(*)::int AS total FROM schools GROUP BY visit_status",
  );

  const result: Record<VisitStatus | "total", number> = {
    belum_dikonfirmasi: 0,
    terkonfirmasi: 0,
    terlaksana: 0,
    total: 0,
  };
  for (const row of rows) {
    result[row.visit_status] = row.total;
    result.total += row.total;
  }
  return result;
}
