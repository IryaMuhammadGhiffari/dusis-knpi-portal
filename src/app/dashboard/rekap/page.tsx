import Link from "next/link";
import { requireUser } from "@/lib/session";
import { canExportRecap, schoolScope } from "@/lib/authz";
import { getRecap, getSchoolLevelSummary } from "@/lib/repositories/stats";
import {
  BULLYING_TYPES,
  BULLYING_TYPE_LABELS,
  REPORT_STATUSES,
  REPORT_STATUS_LABELS,
} from "@/lib/constants";
import { formatDecimal, formatNumber } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function RecapPage() {
  const session = await requireUser();
  const scope = schoolScope(session.user);
  const recap = await getRecap(scope);
  const levels = await getSchoolLevelSummary(scope);
  const canExport = canExportRecap(session.user.role);

  const maxType = Math.max(1, ...Object.values(recap.reports.byType));
  const maxStatus = Math.max(1, ...REPORT_STATUSES.map((status) => recap.reports.byStatus[status]));
  const maxMonth = Math.max(1, ...recap.monthlyReports.map((month) => month.total));

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-brand-700 dark:text-brand-300">
            Rekap &amp; evaluasi
          </p>
          <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
            Ringkasan agregat program
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Data agregat tanpa identitas siswa.{" "}
            {scope !== null ? "Ditampilkan khusus untuk sekolah Anda." : "Mencakup seluruh sekolah sasaran."}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/cetak/rekap" target="_blank" className="btn-secondary btn-sm">
            Versi cetak / PDF
          </Link>
          {canExport && (
            <a href="/api/rekap/export?jenis=ringkasan" className="btn-primary btn-sm">
              Ekspor CSV
            </a>
          )}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <div className="stat-card">
          <p className="stat-label">Sekolah terlaksana</p>
          <p className="stat-value">
            {formatNumber(recap.schools.terlaksana)}
            <span className="text-base font-semibold text-slate-400"> / {formatNumber(recap.schools.total)}</span>
          </p>
        </div>
        <div className="stat-card">
          <p className="stat-label">Total peserta</p>
          <p className="stat-value">{formatNumber(recap.schools.participants)}</p>
        </div>
        <div className="stat-card">
          <p className="stat-label">Total laporan</p>
          <p className="stat-value">{formatNumber(recap.reports.byStatus.total)}</p>
        </div>
        <div className="stat-card">
          <p className="stat-label">Rata-rata pemahaman</p>
          <p className="stat-value">{formatDecimal(recap.questionnaires.average)}</p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {formatNumber(recap.questionnaires.total)} responden kuesioner
          </p>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="card">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Laporan per status</h2>
          <div className="mt-4 space-y-3">
            {REPORT_STATUSES.map((status) => {
              const value = recap.reports.byStatus[status];
              return (
                <div key={status}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">{REPORT_STATUS_LABELS[status]}</span>
                    <span className="text-slate-500 dark:text-slate-400">{formatNumber(value)}</span>
                  </div>
                  <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-brand-500"
                      style={{ width: `${Math.max(2, (value / maxStatus) * 100)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="card">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Laporan per kategori</h2>
          <div className="mt-4 space-y-3">
            {BULLYING_TYPES.map((type) => {
              const value = recap.reports.byType[type];
              return (
                <div key={type}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">{BULLYING_TYPE_LABELS[type]}</span>
                    <span className="text-slate-500 dark:text-slate-400">{formatNumber(value)}</span>
                  </div>
                  <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-indigo-500"
                      style={{ width: `${Math.max(2, (value / maxType) * 100)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="card">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Rekap per jenjang</h2>
          <div className="mt-4 table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Jenjang</th>
                  <th>Sekolah</th>
                  <th>Terlaksana</th>
                  <th>Peserta</th>
                </tr>
              </thead>
              <tbody>
                {levels.map((level) => (
                  <tr key={level.level}>
                    <td className="font-medium">{level.level}</td>
                    <td>{formatNumber(level.total)}</td>
                    <td>{formatNumber(level.visited)}</td>
                    <td>{formatNumber(level.participants)}</td>
                  </tr>
                ))}
                {levels.length === 0 && (
                  <tr>
                    <td colSpan={4} className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">
                      Belum ada data.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Tren laporan 6 bulan</h2>
          {recap.monthlyReports.length === 0 ? (
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">Belum ada data laporan.</p>
          ) : (
            <div className="mt-5 flex h-40 items-end gap-3">
              {recap.monthlyReports.map((month) => (
                <div key={month.month} className="flex flex-1 flex-col items-center gap-2">
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">{month.total}</span>
                  <div
                    className="w-full rounded-t-lg bg-brand-500"
                    style={{ height: `${Math.max(8, (month.total / maxMonth) * 120)}px` }}
                  />
                  <span className="text-[10px] text-slate-500 dark:text-slate-400">{month.month.slice(2)}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="card">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Laporan per sekolah</h2>
          <div className="mt-4 table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Sekolah</th>
                  <th>Laporan</th>
                </tr>
              </thead>
              <tbody>
                {recap.reportsBySchool.map((row) => (
                  <tr key={`${row.school_id}-${row.school_name}`}>
                    <td>{row.school_name ?? "Tidak diketahui"}</td>
                    <td>{formatNumber(row.total)}</td>
                  </tr>
                ))}
                {recap.reportsBySchool.length === 0 && (
                  <tr>
                    <td colSpan={2} className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">
                      Belum ada laporan.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Kuesioner per sekolah</h2>
          <div className="mt-4 table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Sekolah</th>
                  <th>Responden</th>
                  <th>Rata-rata</th>
                </tr>
              </thead>
              <tbody>
                {recap.questionnaires.bySchool.map((row) => (
                  <tr key={`${row.school_id}-${row.school_name}`}>
                    <td>{row.school_name ?? "Tidak diketahui"}</td>
                    <td>{formatNumber(row.total)}</td>
                    <td>{formatDecimal(row.average)}</td>
                  </tr>
                ))}
                {recap.questionnaires.bySchool.length === 0 && (
                  <tr>
                    <td colSpan={3} className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">
                      Belum ada kuesioner.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {canExport && (
        <div className="card">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Ekspor agregat</h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            Semua berkas CSV hanya memuat data agregat dan tidak memuat identitas pelapor. Aman
            untuk lampiran laporan pertanggungjawaban.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <a href="/api/rekap/export?jenis=ringkasan" className="btn-secondary btn-sm">
              Ringkasan lengkap
            </a>
            <a href="/api/rekap/export?jenis=sekolah" className="btn-secondary btn-sm">
              Data sekolah &amp; kunjungan
            </a>
            <a href="/api/rekap/export?jenis=laporan" className="btn-secondary btn-sm">
              Status &amp; kategori laporan
            </a>
            <a href="/api/rekap/export?jenis=kuesioner" className="btn-secondary btn-sm">
              Rekap kuesioner
            </a>
          </div>
        </div>
      )}

      {!canExport && (
        <div className="alert-info">
          Ekspor CSV tersedia untuk Super Admin, Tim DUSIS, dan Panitia Kunjungan. Anda tetap dapat
          melihat rekap sesuai cakupan sekolah.
        </div>
      )}
    </div>
  );
}
