import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import { getPool } from "../src/lib/db";
import { runMigrations } from "../src/lib/migrate";

async function main() {
  const pool = getPool();
  const migrationsDir = path.join(process.cwd(), "migrations");
  const count = await runMigrations(pool, migrationsDir);
  await pool.end();
  console.log(`[migrate] selesai. ${count} migrasi baru.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
