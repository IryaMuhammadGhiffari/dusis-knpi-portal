import Link from "next/link";
import { requireUser } from "@/lib/session";
import {
  canManageReports,
  canManageSchools,
  canViewReports,
  canViewSensitiveReportData,
  schoolScope,
} from "@/lib/authz";
import { getRecap } from "@/lib/repositories/stats";
import { listReports } from "@/lib/repositories/reports";
import { ROLE_LABELS, BULLYING_TYPE_LABELS } from "@/lib/constants";
import { formatDate, formatDateTime, formatNumber } from "@/lib/format";
import { ReportStatusBadge, VisitStatusBadge } from "@/components/status-badge";

export const dynamic = "force-dynamic";

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ akses?: string }>;
}) {
  const params = await searchParams;
  const session = await requireUser();
  const scope = schoolScope(session.user);
  const recap = await getRecap(scope);
  const isManager = canManageReports(session.user.role);
  const canViewReportList = canViewReports(session.user.role);
  const recentReports = canViewReportList ? await listReports({}, scope, 5) : [];

  const stats = [
    { label: "Sekolah sasaran", value: recap.schools.total, hint: "Total sekolah terdaftar" },
    { label: "Kunjungan terlaksana", value: recap.schools.terlaksana, hint: "Sosialisasi selesai" },
    { label: "Peserta sosialisasi", value: recap.schools.participants, hint: "Dari kunjungan terlaksana" },
    { label: "Laporan baru", value: recap.reports.byStatus.baru, hint: "Perlu pemeriksaan awal" },
    { label: "Total laporan", value: recap.reports.byStatus.total, hint: "Seluruh status" },
    { label: "Responden kuesioner", value: recap.questionnaires.total, hint: "Data agregat" },
  ];

  return (
    <div className="space-y-6">
      {params.akses === "ditolak" && (
        <div className="alert-warning">
          Akses ditolak. Peran <strong>{ROLE_LABELS[session.user.role]}</strong> tidak memiliki
          izin untuk halaman tersebut.
        </div>
      )}

      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-brand-700 dark:text-brand-300">
            {ROLE_LABELS[session.user.role]}
          </p>
          <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
            Selamat datang, {session.user.name.split(" ")[0]}.
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            {scope !== null
              ? `Ringkasan khusus ${session.user.school_name ?? "sekolah Anda"}.`
              : "Ringkasan operasional program DUSIS & KNPI Goes to School."}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {canManageSchools(session.user.role) && (
            <Link href="/dashboard/sekolah/baru" className="btn-secondary btn-sm">
              Tambah sekolah
            </Link>
          )}
          <Link href="/dashboard/rekap" className="btn-primary btn-sm">
            Lihat rekap
          </Link>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="stat-card">
            <p className="stat-label">{stat.label}</p>
            <p className="stat-value">{formatNumber(stat.value)}</p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{stat.hint}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="card">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                {canViewReportList ? "Laporan terbaru" : "Akses laporan"}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isManager
                  ? "Menampilkan laporan terbaru sesuai kewenangan."
                  : canViewReportList
                    ? "Hanya laporan untuk sekolah Anda, tanpa data kontak pelapor."
                    : "Peran Panitia Kunjungan tidak memiliki akses ke isi laporan aduan."}
              </p>
            </div>
            {canViewReportList && (
              <Link href="/dashboard/laporan" className="btn-ghost btn-sm">
                Semua laporan
              </Link>
            )}
          </div>

          {!canViewReportList ? (
            <div className="mt-5 rounded-xl border border-indigo-200 bg-indigo-50 dark:bg-indigo-950/30 p-5 text-sm leading-relaxed text-indigo-900 dark:text-indigo-200">
              Untuk melindungi privasi siswa, isi laporan hanya dapat diakses oleh Tim DUSIS,
              Super Admin, dan PIC sekolah terkait. Anda tetap dapat mengelola data sekolah,
              kunjungan, dan rekap agregat.
            </div>
          ) : recentReports.length === 0 ? (
            <div className="mt-5 rounded-xl border border-dashed border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 p-6 text-center text-sm text-slate-500 dark:text-slate-400">
              Belum ada laporan masuk.
            </div>
          ) : (
            <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
              {recentReports.map((report) => (
                <Link
                  key={report.id}
                  href={`/dashboard/laporan/${report.id}`}
                  className="flex flex-col gap-2 rounded-lg px-1 py-3 transition hover:bg-slate-50 dark:hover:bg-slate-800 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {BULLYING_TYPE_LABELS[report.bullying_type]} · {report.school_name ?? "Sekolah tidak disebutkan"}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {formatDateTime(report.created_at)} · tiket ••••-{report.ticket_hint}
                      {report.is_anonymous ? " · anonim" : ""}
                    </p>
                  </div>
                  <ReportStatusBadge status={report.status} />
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-5">
          <div className="card">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Kunjungan berikutnya</h2>
            {recap.upcomingVisits.length === 0 ? (
              <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">Tidak ada jadwal kunjungan mendatang.</p>
            ) : (
              <ul className="mt-3 space-y-3">
                {recap.upcomingVisits.map((visit) => (
                  <li key={visit.id} className="rounded-xl border border-slate-200 dark:border-slate-700 p-3">
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{visit.name}</p>
                    <div className="mt-1 flex flex-wrap items-center gap-2">
                      <span className="text-xs text-slate-500 dark:text-slate-400">{formatDate(visit.visit_date)}</span>
                      <VisitStatusBadge status={visit.visit_status as any} />
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="card">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Evaluasi pemahaman</h2>
            <div className="mt-3 flex items-end gap-2">
              <span className="text-4xl font-black tracking-tight text-brand-700 dark:text-brand-300">
                {recap.questionnaires.average.toFixed(2)}
              </span>
              <span className="pb-1 text-xs text-slate-500 dark:text-slate-400">/ 5.00</span>
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Rata-rata dari {formatNumber(recap.questionnaires.total)} responden.
            </p>
            <Link href="/dashboard/rekap" className="mt-4 inline-block text-xs font-bold text-brand-700 dark:text-brand-300 hover:underline">
              Lihat rincian evaluasi &rarr;
            </Link>
          </div>

          {isManager && canViewSensitiveReportData(session.user.role) && (
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50 dark:bg-indigo-950/30 p-4 text-xs leading-relaxed text-indigo-900 dark:text-indigo-200">
              <p className="font-bold">Akses data sensitif</p>
              <p className="mt-1">
                Sebagai {ROLE_LABELS[session.user.role]}, kamu dapat membuka kontak pelapor pada
                detail laporan. Gunakan hanya untuk tindak lanjut dan jangan menyalin ke luar
                sistem.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
