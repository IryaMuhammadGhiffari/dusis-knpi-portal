import { execSync } from "node:child_process";

process.env.DATABASE_PATH = "data/dusis.db";

execSync("npx tsx scripts/migrate.ts", { stdio: "inherit" });
execSync("npx tsx scripts/seed.ts", { stdio: "inherit" });
execSync("next build", { stdio: "inherit" });
