import { Pool } from "pg";

const globalForDb = globalThis as unknown as { __dusisPool?: Pool };

export function getPool(): Pool {
  if (globalForDb.__dusisPool) return globalForDb.__dusisPool;

  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL wajib diatur untuk PostgreSQL.");
  }

  const pool = new Pool({
    connectionString,
    ssl: process.env.DATABASE_SSL === "false" ? false : { rejectUnauthorized: false },
    max: 10,
  });

  globalForDb.__dusisPool = pool;
  return pool;
}

export async function query<T = any>(text: string, params: any[] = []): Promise<T[]> {
  const result = await getPool().query(text, params);
  return result.rows as T[];
}

export async function queryOne<T = any>(text: string, params: any[] = []): Promise<T | null> {
  const rows = await query<T>(text, params);
  return rows[0] ?? null;
}

export async function execute(text: string, params: any[] = []): Promise<number> {
  const result = await getPool().query(text, params);
  return result.rowCount ?? 0;
}

export async function closeDb(): Promise<void> {
  if (globalForDb.__dusisPool) {
    await globalForDb.__dusisPool.end();
    globalForDb.__dusisPool = undefined;
  }
}
