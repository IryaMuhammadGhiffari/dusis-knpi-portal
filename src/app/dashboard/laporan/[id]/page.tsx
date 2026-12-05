import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { requireUser } from "@/lib/session";
import {
  canManageReports,
  canViewReports,
  canViewSensitiveReportData,
  schoolScope,
} from "@/lib/authz";
import { getReportById, getReportTimeline } from "@/lib/repositories/reports";
import { decryptSecret } from "@/lib/crypto";
import {
  BULLYING_TYPE_LABELS,
  REPORT_STATUS_LABELS,
  type ReportStatus,
} from "@/lib/constants";
import { formatDate, formatDateTime } from "@/lib/format";
import { ReportStatusBadge } from "@/components/status-badge";
import { ReportUpdateForm } from "./report-update-form";

export const dynamic = "force-dynamic";

export default async function ReportDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: idParam } = await params;
  const id = Number(idParam);
  if (!Number.isInteger(id) || id <= 0) notFound();

  const session = await requireUser();
  if (!canViewReports(session.user.role)) redirect("/dashboard?akses=ditolak");
  const scope = schoolScope(session.user);
  const report = await getReportById(id);
  if (!report) notFound();
  if (scope !== null && report.school_id !== scope) notFound();

  const isManager = canManageReports(session.user.role);
  const canSensitive = canViewSensitiveReportData(session.user.role);
  const timeline = await getReportTimeline(report.id);

  const reporterName = canSensitive ? decryptSecret(report.reporter_name_enc) : null;
  const contact = canSensitive ? decryptSecret(report.contact_enc) : null;

  return (
    <div className="space-y-5">
      <div>
        <nav className="text-xs text-slate-500 dark:text-slate-400" aria-label="Breadcrumb">
          <Link href="/dashboard/laporan" className="hover:text-brand-700 dark:hover:text-brand-300">
            Laporan
          </Link>
          <span className="mx-2">/</span>
          <span className="font-semibold text-slate-700 dark:text-slate-200">#{report.id}</span>
        </nav>

        <div className="mt-2 flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
          <div>
            <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
              {BULLYING_TYPE_LABELS[report.bullying_type]}
            </h1>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
              <ReportStatusBadge status={report.status} />
              <span className="badge bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">Tiket ••••-{report.ticket_hint}</span>
              <span className="text-slate-500 dark:text-slate-400">Diterima {formatDateTime(report.created_at)}</span>
              <span className="badge bg-sky-100 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300">
                Identitas terlindungi
              </span>
            </div>
          </div>
          <Link href="/dashboard/laporan" className="btn-secondary btn-sm">
            Kembali ke daftar
          </Link>
        </div>
      </div>

      <div className="alert-warning">
        <strong>Kerahasiaan:</strong> jangan menyalin identitas atau isi laporan ke luar sistem.
        Gunakan informasi ini hanya untuk pemeriksaan dan tindak lanjut.
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="space-y-5">
          <div className="card">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Detail laporan</h2>
            <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Sekolah</dt>
                <dd className="mt-1 font-medium text-slate-900 dark:text-slate-100">
                  {report.school_name ?? "Tidak disebutkan"}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Sumber</dt>
                <dd className="mt-1 font-medium text-slate-900 dark:text-slate-100">
                  {report.source === "qr" ? "Tautan/QR sekolah" : "Portal web"}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Tanggal kejadian</dt>
                <dd className="mt-1 font-medium text-slate-900 dark:text-slate-100">{formatDate(report.incident_date)}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Waktu</dt>
                <dd className="mt-1 font-medium text-slate-900 dark:text-slate-100">{report.incident_time ?? "-"}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Lokasi</dt>
                <dd className="mt-1 font-medium text-slate-900 dark:text-slate-100">{report.location ?? "-"}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Uraian pelapor</dt>
                <dd className="mt-1 whitespace-pre-wrap rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-4 leading-relaxed text-slate-800 dark:text-slate-200">
                  {report.description}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Bukti yang dimiliki pelapor</dt>
                <dd className="mt-1 whitespace-pre-wrap rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-4 leading-relaxed text-slate-800 dark:text-slate-200">
                  {report.evidence_note ?? "-"}
                </dd>
              </div>
            </dl>
          </div>

          <div className="card">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Catatan penanganan</h2>
            <dl className="mt-4 space-y-4 text-sm">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Pemeriksaan awal
                </dt>
                <dd className="mt-1 whitespace-pre-wrap text-slate-800 dark:text-slate-200">{report.initial_review ?? "-"}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Rujukan
                </dt>
                <dd className="mt-1 text-slate-800 dark:text-slate-200">{report.referral_target ?? "-"}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Catatan rujukan
                </dt>
                <dd className="mt-1 whitespace-pre-wrap text-slate-800 dark:text-slate-200">{report.referral_notes ?? "-"}</dd>
              </div>
            </dl>
          </div>

          {isManager && <ReportUpdateForm report={report} csrf={session.csrfToken} />}
        </div>

        <div className="space-y-5">
          <div className="card">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Identitas &amp; kontak</h2>
            {canSensitive ? (
              <dl className="mt-3 space-y-3 text-sm">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Nama pelapor</dt>
                  <dd className="mt-1 text-slate-800 dark:text-slate-200">
                    {reporterName ?? "-"}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Kontak tindak lanjut
                  </dt>
                  <dd className="mt-1 break-all text-slate-800 dark:text-slate-200">{contact ?? "Tidak diisi"}</dd>
                </div>
                <div className="rounded-xl border border-indigo-200 bg-indigo-50 dark:bg-indigo-950/30 p-3 text-xs leading-relaxed text-indigo-900 dark:text-indigo-200">
                  Data ini terenkripsi di database dan hanya dibuka untuk peran berwenang. Jangan
                  dibagikan ke pihak yang tidak berkepentingan.
                </div>
              </dl>
            ) : (
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Identitas dan kontak pelapor disembunyikan sesuai kebijakan privasi. Hanya Tim
                DUSIS dan Super Admin yang dapat membuka data ini.
              </p>
            )}
          </div>

          <div className="card">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Riwayat status</h2>
            <ol className="mt-4 space-y-4">
              {timeline.map((entry) => (
                <li key={entry.id} className="flex gap-3">
                  <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-brand-500" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {REPORT_STATUS_LABELS[entry.status as ReportStatus] ?? entry.status}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {formatDateTime(entry.created_at)}
                      {entry.user_name ? ` · ${entry.user_name}` : " · sistem"}
                    </p>
                    {isManager && entry.note && (
                      <p className="mt-1 whitespace-pre-wrap text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {entry.note}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {!isManager && (
            <div className="alert-info">
              Anda dapat memantau laporan sekolah ini, tetapi perubahan status hanya dapat
              dilakukan oleh Tim DUSIS atau Super Admin.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
