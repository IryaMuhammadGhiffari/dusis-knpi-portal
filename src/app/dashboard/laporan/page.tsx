import Link from "next/link";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/session";
import { canManageReports, canViewReports, schoolScope } from "@/lib/authz";
import { listReports, countReportsByStatus } from "@/lib/repositories/reports";
import { listSchoolsForSelect } from "@/lib/repositories/schools";
import {
  BULLYING_TYPES,
  BULLYING_TYPE_LABELS,
  REPORT_STATUSES,
  REPORT_STATUS_LABELS,
  type BullyingType,
  type ReportStatus,
} from "@/lib/constants";
import { formatDateTime, formatNumber } from "@/lib/format";
import { ReportStatusBadge } from "@/components/status-badge";

export const dynamic = "force-dynamic";

export default async function ReportsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; sekolah?: string; jenis?: string }>;
}) {
  const params = await searchParams;
  const session = await requireUser();
  if (!canViewReports(session.user.role)) redirect("/dashboard?akses=ditolak");
  const scope = schoolScope(session.user);
  const isManager = canManageReports(session.user.role);

  const filters = {
    status: REPORT_STATUSES.includes(params.status as ReportStatus)
      ? (params.status as ReportStatus)
      : ("semua" as const),
    type: BULLYING_TYPES.includes(params.jenis as BullyingType)
      ? (params.jenis as BullyingType)
      : ("semua" as const),
    schoolId: scope === null && params.sekolah ? Number(params.sekolah) || null : null,
  };

  const reports = await listReports(filters, scope, 300);
  const counts = await countReportsByStatus(scope);
  const schools = scope === null ? await listSchoolsForSelect() : [];

  return (
    <div className="space-y-5">
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-brand-700 dark:text-brand-300">Tindak lanjut</p>
        <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
          Laporan aduan
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          {isManager
            ? "Periksa laporan, catat rujukan, dan perbarui status penanganan."
            : "Anda hanya dapat melihat laporan untuk sekolah Anda. Data kontak pelapor disembunyikan."}
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {REPORT_STATUSES.map((status) => (
          <div key={status} className="stat-card">
            <p className="stat-label">{REPORT_STATUS_LABELS[status]}</p>
            <p className="stat-value">{formatNumber(counts[status])}</p>
          </div>
        ))}
      </div>

      <form className="card grid gap-3 sm:grid-cols-3 lg:grid-cols-[1fr_1fr_1fr_auto]" method="get">
        <div>
          <label className="label" htmlFor="status">
            Status
          </label>
          <select id="status" name="status" className="select" defaultValue={params.status ?? "semua"}>
            <option value="semua">Semua status</option>
            {REPORT_STATUSES.map((status) => (
              <option key={status} value={status}>
                {REPORT_STATUS_LABELS[status]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="label" htmlFor="jenis">
            Kategori
          </label>
          <select id="jenis" name="jenis" className="select" defaultValue={params.jenis ?? "semua"}>
            <option value="semua">Semua kategori</option>
            {BULLYING_TYPES.map((type) => (
              <option key={type} value={type}>
                {BULLYING_TYPE_LABELS[type]}
              </option>
            ))}
          </select>
        </div>

        {scope === null ? (
          <div>
            <label className="label" htmlFor="sekolah">
              Sekolah
            </label>
            <select id="sekolah" name="sekolah" className="select" defaultValue={params.sekolah ?? ""}>
              <option value="">Semua sekolah</option>
              {schools.map((school) => (
                <option key={school.id} value={school.id}>
                  {school.name}
                </option>
              ))}
            </select>
          </div>
        ) : (
          <div className="flex items-end">
            <div className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm text-slate-600 dark:text-slate-300">
              {session.user.school_name ?? "Sekolah Anda"}
            </div>
          </div>
        )}

        <div className="flex items-end">
          <button type="submit" className="btn-secondary w-full">
            Terapkan filter
          </button>
        </div>
      </form>

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Diterima</th>
              <th>Tiket</th>
              <th>Sekolah</th>
              <th>Kategori</th>
              <th>Pelapor</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((report) => (
              <tr key={report.id}>
                <td className="whitespace-nowrap text-xs">{formatDateTime(report.created_at)}</td>
                <td className="whitespace-nowrap font-mono text-xs text-slate-500 dark:text-slate-400">
                  ••••-{report.ticket_hint}
                </td>
                <td className="min-w-[180px] text-sm">{report.school_name ?? "Tidak disebutkan"}</td>
                <td className="whitespace-nowrap text-xs">{BULLYING_TYPE_LABELS[report.bullying_type]}</td>
                <td className="whitespace-nowrap text-xs">
                  {report.is_anonymous ? (
                    <span className="badge bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">Anonim</span>
                  ) : (
                    <span className="badge bg-sky-100 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300">Dengan identitas</span>
                  )}
                </td>
                <td>
                  <ReportStatusBadge status={report.status} />
                </td>
                <td>
                  <Link href={`/dashboard/laporan/${report.id}`} className="btn-secondary btn-sm">
                    Periksa
                  </Link>
                </td>
              </tr>
            ))}
            {reports.length === 0 && (
              <tr>
                <td colSpan={7} className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
                  Tidak ada laporan yang cocok dengan filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
        Menampilkan maksimal 300 laporan terbaru. Kode tiket hanya ditampilkan sebagian untuk
        mengurangi risiko penyalahgunaan.
      </p>
    </div>
  );
}
