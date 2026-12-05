import type { Pool } from "pg";
import { encryptSecret, sha256Hex } from "./crypto";
import { hashPassword } from "./password";

type SeedSchool = {
  name: string;
  slug: string;
  level: "SMP/MTs" | "SMA/SMK/MA";
  address: string;
  picName: string;
  picPhone: string;
  picEmail: string;
  visitDate: string | null;
  visitStatus: "belum_dikonfirmasi" | "terkonfirmasi" | "terlaksana";
  participantCount: number;
};

const schools: SeedSchool[] = [
  { name: "SMP Negeri 1 Pasirjambu", slug: "smpn-1-pasirjambu", level: "SMP/MTs", address: "Jl. Raya Pasirjambu No. 1, Kec. Pasirjambu, Kab. Bandung", picName: "Ibu Rina Kusumawati, S.Pd.", picPhone: "0812-0000-1001", picEmail: "bk@smpn1pasirjambu.sch.id", visitDate: "2026-10-14", visitStatus: "terlaksana", participantCount: 180 },
  { name: "SMP Negeri 2 Pasirjambu", slug: "smpn-2-pasirjambu", level: "SMP/MTs", address: "Jl. Cukanggenteng No. 8, Kec. Pasirjambu", picName: "Bapak Dedi Supriatna, S.Pd.", picPhone: "0812-0000-1002", picEmail: "bk@smpn2pasirjambu.sch.id", visitDate: "2026-10-21", visitStatus: "terlaksana", participantCount: 156 },
  { name: "SMP Negeri 3 Pasirjambu", slug: "smpn-3-pasirjambu", level: "SMP/MTs", address: "Jl. Tenjolaya No. 12, Kec. Pasirjambu", picName: "Ibu Siti Nurhaliza, S.Pd.", picPhone: "0812-0000-1003", picEmail: "bk@smpn3pasirjambu.sch.id", visitDate: "2026-11-04", visitStatus: "terlaksana", participantCount: 142 },
  { name: "SMP PGRI Pasirjambu", slug: "smp-pgri-pasirjambu", level: "SMP/MTs", address: "Jl. Cibiru No. 21, Kec. Pasirjambu", picName: "Bapak Asep Saepudin, S.Pd.", picPhone: "0812-0000-1004", picEmail: "bk@smppgripasirjambu.sch.id", visitDate: "2026-11-11", visitStatus: "terlaksana", participantCount: 98 },
  { name: "MTs Al-Hidayah Pasirjambu", slug: "mts-al-hidayah-pasirjambu", level: "SMP/MTs", address: "Jl. Sukamaju No. 5, Kec. Pasirjambu", picName: "Bapak Ust. Ahmad Fauzi", picPhone: "0812-0000-1005", picEmail: "bk@mtsalhidayah.sch.id", visitDate: "2026-11-18", visitStatus: "terlaksana", participantCount: 110 },
  { name: "MTs Darul Falah", slug: "mts-darul-falah", level: "SMP/MTs", address: "Jl. Cikalong No. 3, Kec. Pasirjambu", picName: "Ibu Ust. Laila Rahmawati", picPhone: "0812-0000-1006", picEmail: "bk@mtsdarfalah.sch.id", visitDate: "2026-12-02", visitStatus: "terkonfirmasi", participantCount: 0 },
  { name: "MTs Nurul Huda", slug: "mts-nurul-huda", level: "SMP/MTs", address: "Jl. Margamulya No. 17, Kec. Pasirjambu", picName: "Bapak Ust. Hilman", picPhone: "0812-0000-1007", picEmail: "bk@mtsnurulhuda.sch.id", visitDate: "2026-12-03", visitStatus: "terkonfirmasi", participantCount: 0 },
  { name: "SMP IT Al-Fikri", slug: "smp-it-al-fikri", level: "SMP/MTs", address: "Jl. Cihanjuang No. 9, Kec. Pasirjambu", picName: "Ibu Dewi Anggraeni, S.Pd.", picPhone: "0812-0000-1008", picEmail: "bk@smpitalfikri.sch.id", visitDate: "2026-12-08", visitStatus: "belum_dikonfirmasi", participantCount: 0 },
  { name: "SMP Bhakti Pertiwi", slug: "smp-bhakti-pertiwi", level: "SMP/MTs", address: "Jl. Raya Pasirjambu No. 88, Kec. Pasirjambu", picName: "Bapak Yudi Hermawan, S.Pd.", picPhone: "0812-0000-1009", picEmail: "bk@smpbhaktipertiwi.sch.id", visitDate: "2026-12-09", visitStatus: "belum_dikonfirmasi", participantCount: 0 },
  { name: "MTs Miftahul Huda", slug: "mts-miftahul-huda", level: "SMP/MTs", address: "Jl. Cukanggenteng No. 44, Kec. Pasirjambu", picName: "Bapak Ust. Syamsudin", picPhone: "0812-0000-1010", picEmail: "bk@mtsmiftahulhuda.sch.id", visitDate: "2026-12-10", visitStatus: "belum_dikonfirmasi", participantCount: 0 },
  { name: "SMP Tunas Harapan", slug: "smp-tunas-harapan", level: "SMP/MTs", address: "Jl. Tenjolaya No. 30, Kec. Pasirjambu", picName: "Ibu Neng Suryani, S.Pd.", picPhone: "0812-0000-1011", picEmail: "bk@smptunasharapan.sch.id", visitDate: "2026-12-15", visitStatus: "belum_dikonfirmasi", participantCount: 0 },
  { name: "MTs Al-Ikhlas", slug: "mts-al-ikhlas", level: "SMP/MTs", address: "Jl. Cibiru No. 55, Kec. Pasirjambu", picName: "Bapak Ust. Ridwan", picPhone: "0812-0000-1012", picEmail: "bk@mtsalikhlas.sch.id", visitDate: "2026-12-16", visitStatus: "belum_dikonfirmasi", participantCount: 0 },
  { name: "SMP Bina Insani", slug: "smp-bina-insani", level: "SMP/MTs", address: "Jl. Margamulya No. 2, Kec. Pasirjambu", picName: "Ibu Lilis Setiawati, S.Pd.", picPhone: "0812-0000-1013", picEmail: "bk@smpbinainsani.sch.id", visitDate: "2027-01-12", visitStatus: "belum_dikonfirmasi", participantCount: 0 },
  { name: "MTs Riyadlul Ulum", slug: "mts-riyadlul-ulum", level: "SMP/MTs", address: "Jl. Sukamaju No. 71, Kec. Pasirjambu", picName: "Bapak Ust. Mansur", picPhone: "0812-0000-1014", picEmail: "bk@mtsriyadlululum.sch.id", visitDate: "2027-01-13", visitStatus: "belum_dikonfirmasi", participantCount: 0 },
  { name: "SMA Negeri 1 Pasirjambu", slug: "sman-1-pasirjambu", level: "SMA/SMK/MA", address: "Jl. Raya Pasirjambu No. 100, Kec. Pasirjambu", picName: "Ibu Dra. Yani Mulyani", picPhone: "0812-0000-1015", picEmail: "bk@sman1pasirjambu.sch.id", visitDate: "2026-10-16", visitStatus: "terlaksana", participantCount: 210 },
  { name: "SMK Negeri 1 Pasirjambu", slug: "smkn-1-pasirjambu", level: "SMA/SMK/MA", address: "Jl. Cikalong No. 50, Kec. Pasirjambu", picName: "Bapak Hendra Gunawan, S.Pd.", picPhone: "0812-0000-1016", picEmail: "bk@smkn1pasirjambu.sch.id", visitDate: "2026-10-23", visitStatus: "terlaksana", participantCount: 240 },
  { name: "SMK PGRI Pasirjambu", slug: "smk-pgri-pasirjambu", level: "SMA/SMK/MA", address: "Jl. Cibiru No. 60, Kec. Pasirjambu", picName: "Ibu Euis Komariah, S.Pd.", picPhone: "0812-0000-1017", picEmail: "bk@smkpgripasirjambu.sch.id", visitDate: "2026-11-06", visitStatus: "terlaksana", participantCount: 165 },
  { name: "SMA Al-Ma'arif", slug: "sma-al-maarif", level: "SMA/SMK/MA", address: "Jl. Cihanjuang No. 33, Kec. Pasirjambu", picName: "Bapak Asep Kurnia, S.Pd.", picPhone: "0812-0000-1018", picEmail: "bk@smaalmaarif.sch.id", visitDate: "2026-11-13", visitStatus: "terlaksana", participantCount: 120 },
  { name: "MA Al-Hidayah", slug: "ma-al-hidayah", level: "SMA/SMK/MA", address: "Jl. Sukamaju No. 7, Kec. Pasirjambu", picName: "Ibu Ust. Nuraeni", picPhone: "0812-0000-1019", picEmail: "bk@maalhidayah.sch.id", visitDate: "2026-11-20", visitStatus: "terlaksana", participantCount: 95 },
  { name: "MA Darul Falah", slug: "ma-darul-falah", level: "SMA/SMK/MA", address: "Jl. Cikalong No. 5, Kec. Pasirjambu", picName: "Bapak Ust. Ihsan", picPhone: "0812-0000-1020", picEmail: "bk@madarfalah.sch.id", visitDate: "2026-12-04", visitStatus: "terkonfirmasi", participantCount: 0 },
  { name: "SMK Teknologi Nusantara", slug: "smk-teknologi-nusantara", level: "SMA/SMK/MA", address: "Jl. Tenjolaya No. 90, Kec. Pasirjambu", picName: "Bapak Rizky Pratama, S.Kom.", picPhone: "0812-0000-1021", picEmail: "bk@smkteknologinusantara.sch.id", visitDate: "2026-12-11", visitStatus: "belum_dikonfirmasi", participantCount: 0 },
  { name: "SMA Bina Insani", slug: "sma-bina-insani", level: "SMA/SMK/MA", address: "Jl. Margamulya No. 10, Kec. Pasirjambu", picName: "Ibu Rani Marlina, S.Pd.", picPhone: "0812-0000-1022", picEmail: "bk@smabinainsani.sch.id", visitDate: "2027-01-14", visitStatus: "belum_dikonfirmasi", participantCount: 0 },
];

export async function seedDatabase(pool: any): Promise<void> {
  for (const school of schools) {
    await pool.query(
      `INSERT INTO schools (name, slug, level, address, pic_name, pic_phone, pic_email, visit_date, visit_status, participant_count)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
       ON CONFLICT (slug) DO NOTHING`,
      [school.name, school.slug, school.level, school.address, school.picName, school.picPhone, school.picEmail, school.visitDate, school.visitStatus, school.participantCount],
    );
  }

  const schoolRows = await pool.query("SELECT id, slug FROM schools");
  const schoolIds = new Map(schoolRows.rows.map((row: any) => [row.slug, row.id]));

  const users = [
    { name: "Super Admin DUSIS", email: "superadmin@dusis.local", role: "super_admin", schoolSlug: null as string | null, password: "Admin#Dusis2026" },
    { name: "Tim DUSIS KNPI", email: "timdusis@dusis.local", role: "tim_dusis", schoolSlug: null, password: "TimDusis#2026" },
    { name: "Panitia Kunjungan", email: "panitia@dusis.local", role: "panitia_kunjungan", schoolSlug: null, password: "Panitia#2026" },
    { name: "PIC SMPN 1 Pasirjambu", email: "pic.smpn1@dusis.local", role: "pic_sekolah", schoolSlug: "smpn-1-pasirjambu", password: "PicSekolah#2026" },
  ];

  for (const user of users) {
    await pool.query(
      `INSERT INTO users (name, email, role, school_id, password_hash)
       VALUES ($1,$2,$3,$4,$5)
       ON CONFLICT (email) DO NOTHING`,
      [user.name, user.email, user.role, user.schoolSlug ? (schoolIds.get(user.schoolSlug) ?? null) : null, hashPassword(user.password)],
    );
  }

  const userRows = await pool.query("SELECT id, email FROM users");
  const userIds = new Map(userRows.rows.map((row: any) => [row.email, row.id]));

  const reportCountResult = await pool.query("SELECT COUNT(*)::int AS total FROM reports");
  const reportCount = reportCountResult.rows[0].total;

  if (reportCount === 0) {
    const demoReports = [
      { ticket: "DUS-DEMO-0001", schoolSlug: "smpn-1-pasirjambu", anonymous: 0, name: "Siswa Demo 1" as string | null, contact: "081200001001" as string | null, type: "verbal", date: "2026-11-25", time: "10:30", location: "Koridor kelas 8", description: "Saya sering diejek dengan julukan yang menyakitkan oleh kakak kelas saat jam istirahat. Saya sudah meminta mereka berhenti tetapi terus diulangi.", status: "baru", review: null as string | null, referral: null as string | null, referralNotes: null as string | null, daysAgo: 2, source: "qr" },
      { ticket: "DUS-DEMO-0002", schoolSlug: "smkn-1-pasirjambu", anonymous: 0, name: "Pelapor Demo 2", contact: "pelapor.demo@example.com", type: "fisik", date: "2026-11-22", time: "12:15", location: "Kantin belakang", description: "Teman sekelas saya didorong dan dipukul saat jam istirahat. Kami sudah melapor ke wali kelas, tetapi ingin ada pendampingan lanjutan.", status: "dalam_pemeriksaan", review: "Laporan telah diverifikasi dengan wali kelas. Korban dalam pendampingan awal dan tidak berada dalam bahaya langsung.", referral: null, referralNotes: null, daysAgo: 5, source: "web" },
      { ticket: "DUS-DEMO-0003", schoolSlug: "sman-1-pasirjambu", anonymous: 0, name: "Siswa Demo 3", contact: "siswa.demo3@example.com", type: "cyberbullying", date: "2026-11-18", time: "20:00", location: "Media sosial", description: "Ada akun yang menyebarkan foto teman saya dengan komentar merendahkan. Teman saya sangat tertekan dan tidak mau masuk sekolah.", status: "dirujuk", review: "Bukti tangkapan layar telah dicatat dan korban bersedia didampingi.", referral: "Guru BK dan Wali Kelas", referralNotes: "Dirujuk untuk pendampingan psikologis serta koordinasi dengan orang tua korban.", daysAgo: 8, source: "qr" },
      { ticket: "DUS-DEMO-0004", schoolSlug: "mts-al-hidayah-pasirjambu", anonymous: 0, name: "Siswa Demo 4", contact: "081200001004", type: "pengucilan", date: "2026-11-12", time: "09:00", location: "Ruang kelas 9A", description: "Saya dan dua teman dikucilkan dari kelompok belajar dan tidak diajak dalam kegiatan kelas. Sudah berlangsung beberapa minggu.", status: "selesai", review: "Wali kelas memfasilitasi mediasi dan kegiatan kelompok baru.", referral: "Wali Kelas", referralNotes: "Pemantauan dua minggu selesai. Situasi kelas membaik.", daysAgo: 12, source: "web" },
      { ticket: "DUS-DEMO-0005", schoolSlug: "smpn-2-pasirjambu", anonymous: 0, name: "Siswa Demo 5", contact: "081200001005", type: "intimidasi", date: "2026-11-26", time: "14:00", location: "Gerbang sekolah", description: "Ada kelompok yang mengancam akan menunggu saya di luar sekolah jika saya melaporkan mereka. Saya takut pulang sendiri.", status: "baru", review: null, referral: null, referralNotes: null, daysAgo: 1, source: "qr" },
      { ticket: "DUS-DEMO-0006", schoolSlug: "smp-pgri-pasirjambu", anonymous: 0, name: "Pelapor Demo 6", contact: "081200001999", type: "verbal", date: "2026-11-10", time: "08:30", location: "Lapangan upacara", description: "Ada siswa yang meneriakkan julukan kasar kepada teman saya di depan banyak orang. Guru piket sudah menegur.", status: "selesai", review: "Sudah ditangani guru piket dan wali kelas.", referral: "Wali Kelas", referralNotes: "Pembinaan selesai, pelaku meminta maaf.", daysAgo: 15, source: "web" },
    ];

    const timId = userIds.get("timdusis@dusis.local") ?? null;

    for (const report of demoReports) {
      const schoolId = schoolIds.get(report.schoolSlug) ?? null;
      const result = await pool.query(
        `INSERT INTO reports
          (ticket_hash, ticket_hint, school_id, is_anonymous, reporter_name_enc, contact_enc,
           bullying_type, incident_date, incident_time, location, description, status,
           initial_review, referral_target, referral_notes, handled_by, source, created_at, updated_at)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17, NOW() - ($18 || ' days')::interval, NOW() - ($18 || ' days')::interval)
         RETURNING id`,
        [
          sha256Hex(report.ticket),
          report.ticket.slice(-4),
          schoolId,
          report.anonymous,
          report.name ? encryptSecret(report.name) : null,
          report.contact ? encryptSecret(report.contact) : null,
          report.type,
          report.date,
          report.time,
          report.location,
          report.description,
          report.status,
          report.review,
          report.referral,
          report.referralNotes,
          report.status === "baru" ? null : timId,
          report.source,
          report.daysAgo,
        ],
      );
      const reportId = result.rows[0].id;

      await pool.query(
        `INSERT INTO report_updates (report_id, user_id, status, note, created_at)
         VALUES ($1, $2, $3, $4, NOW() - ($5 || ' days')::interval)`,
        [reportId, null, "baru", "Laporan diterima melalui portal DUSIS.", report.daysAgo],
      );

      if (report.status !== "baru") {
        await pool.query(
          `INSERT INTO report_updates (report_id, user_id, status, note, created_at)
           VALUES ($1, $2, $3, $4, NOW() - ($5 || ' days')::interval)`,
          [reportId, timId, report.status, report.review ?? "Status laporan diperbarui oleh Tim DUSIS.", Math.max(report.daysAgo - 1, 0)],
        );
      }
    }
  }

  const questionnaireCountResult = await pool.query("SELECT COUNT(*)::int AS total FROM questionnaires");
  const questionnaireCount = questionnaireCountResult.rows[0].total;

  if (questionnaireCount === 0) {
    const seedSchools = ["smpn-1-pasirjambu", "smpn-2-pasirjambu", "smpn-3-pasirjambu", "smp-pgri-pasirjambu", "mts-al-hidayah-pasirjambu", "sman-1-pasirjambu", "smkn-1-pasirjambu", "smk-pgri-pasirjambu", "sma-al-maarif", "ma-al-hidayah"];
    const grades = ["7", "8", "9", "10", "11", "12"];

    for (let index = 0; index < 40; index += 1) {
      const schoolSlug = seedSchools[index % seedSchools.length];
      const answers = {
        q1: 4 + (index % 2),
        q2: 3 + ((index + 1) % 3),
        q3: 3 + ((index + 2) % 3),
        q4: 4 + ((index + 1) % 2),
        q5: 3 + (index % 3),
      };
      const avg = Object.values(answers).reduce((sum, value) => sum + value, 0) / Object.values(answers).length;

      await pool.query(
        `INSERT INTO questionnaires (school_id, grade, answers, understanding_avg, feedback, created_at)
         VALUES ($1, $2, $3, $4, $5, NOW() - ($6 || ' days')::interval)`,
        [
          schoolIds.get(schoolSlug) ?? null,
          grades[index % grades.length],
          JSON.stringify(answers),
          Math.round(avg * 100) / 100,
          index % 5 === 0 ? "Sosialisasi bermanfaat, semoga ada sesi lanjutan." : null,
          (index % 14) + 1,
        ],
      );
    }
  }
}
