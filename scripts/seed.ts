import "dotenv/config";
import { getPool } from "../src/lib/db";
import { seedDatabase } from "../src/lib/seed";

async function main() {
  const pool = getPool();
  await seedDatabase(pool);
  await pool.end();
  console.log("[seed] selesai.");
  console.log("[seed] 22 sekolah contoh siap digunakan.");
  console.log("[seed] Akun uji coba:");
  console.log("  superadmin@dusis.local / Admin#Dusis2026 (super_admin)");
  console.log("  timdusis@dusis.local / TimDusis#2026 (tim_dusis)");
  console.log("  panitia@dusis.local / Panitia#2026 (panitia_kunjungan)");
  console.log("  pic.smpn1@dusis.local / PicSekolah#2026 (pic_sekolah)");
  console.log("[seed] Tiket demo pelacakan: DUS-DEMO-0001 s.d. DUS-DEMO-0006");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
