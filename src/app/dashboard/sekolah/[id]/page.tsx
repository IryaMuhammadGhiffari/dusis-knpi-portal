import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { requireUser } from "@/lib/session";
import { canDeleteSchools, canManageSchools, canViewReports, schoolScope } from "@/lib/authz";
import { getSchoolById } from "@/lib/repositories/schools";
import { listReports } from "@/lib/repositories/reports";
import { BULLYING_TYPE_LABELS } from "@/lib/constants";
import { formatDate, formatDateTime, formatNumber } from "@/lib/format";
import { VisitStatusBadge, ReportStatusBadge } from "@/components/status-badge";
import { CopyButton } from "@/components/copy-button";
import { SchoolForm } from "../school-form";
import { DeleteSchoolForm } from "../delete-school-form";

export const dynamic = "force-dynamic";

export default async function SchoolDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ status?: string }>;
}) {
  const { id: idParam } = await params;
  const query = await searchParams;
  const id = Number(idParam);
  if (!Number.isInteger(id) || id <= 0) notFound();

  const session = await requireUser();
  const scope = schoolScope(session.user);
  if (scope !== null && scope !== id) redirect("/dashboard?akses=ditolak");

  const school = await getSchoolById(id);
  if (!school) notFound();

  const canManage = canManageSchools(session.user.role);
  const showReports = canViewReports(session.user.role);
  const reports = showReports ? await listReports({ schoolId: id }, null, 8) : [];
  const publicPath = `/s/${school.slug}`;
  const qrPath = `/api/qr/${school.slug}`;

  return (
    <div className="space-y-5">
      <div>
        <nav className="text-xs text-slate-500 dark:text-slate-400" aria-label="Breadcrumb">
          <Link href="/dashboard/sekolah" className="hover:text-brand-700 dark:hover:text-brand-300">
            Sekolah
          </Link>
          <span className="mx-2">/</span>
          <span className="font-semibold text-slate-700 dark:text-slate-200">{school.name}</span>
        </nav>

        <div className="mt-2 flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
          <div>
            <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
              {school.name}
            </h1>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
              <span className="badge bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">{school.level}</span>
              <VisitStatusBadge status={school.visit_status} />
              <span className="text-slate-500 dark:text-slate-400">Kunjungan: {formatDate(school.visit_date)}</span>
              <span className="text-slate-500 dark:text-slate-400">Peserta: {formatNumber(school.participant_count)}</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <a href={publicPath} target="_blank" rel="noreferrer" className="btn-secondary btn-sm">
              Buka portal publik
            </a>
            <a href={`${qrPath}?download=1`} className="btn-primary btn-sm">
              Unduh QR
            </a>
          </div>
        </div>
      </div>

      {query.status === "dibuat" && <div className="alert-success">Sekolah baru berhasil dibuat.</div>}
      {query.status === "disimpan" && <div className="alert-success">Perubahan sekolah berhasil disimpan.</div>}

      <div className="grid gap-5 lg:grid-cols-[1.3fr_0.7fr]">
        <div>
          {canManage ? (
            <SchoolForm mode="edit" csrf={session.csrfToken} school={school} />
          ) : (
            <div className="card space-y-4">
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Informasi sekolah</h2>
              <dl className="grid gap-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Alamat</dt>
                  <dd className="mt-1 text-slate-800 dark:text-slate-200">{school.address ?? "-"}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">PIC / Guru BK</dt>
                  <dd className="mt-1 text-slate-800 dark:text-slate-200">{school.pic_name ?? "-"}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Telepon PIC</dt>
                  <dd className="mt-1 text-slate-800 dark:text-slate-200">{school.pic_phone ?? "-"}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Email PIC</dt>
                  <dd className="mt-1 break-all text-slate-800 dark:text-slate-200">{school.pic_email ?? "-"}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Catatan internal</dt>
                  <dd className="mt-1 whitespace-pre-wrap text-slate-800 dark:text-slate-200">{school.notes ?? "-"}</dd>
                </div>
              </dl>
              <div className="alert-info">
                Peran Anda hanya dapat melihat data sekolah. Perubahan jadwal dan status kunjungan
                dilakukan oleh Panitia Kunjungan atau Super Admin.
              </div>
            </div>
          )}
        </div>

        <div className="space-y-5">
          <div className="card">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Tautan &amp; QR sekolah</h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Tempel QR di papan sekolah agar siswa langsung masuk ke form laporan dengan sekolah
              terpilih.
            </p>
            <div className="mt-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-3">
              <img
                src={qrPath}
                alt={`QR code portal ${school.name}`}
                className="mx-auto h-44 w-44 rounded-lg bg-white dark:bg-slate-900 p-2"
              />
            </div>
            <div className="mt-3 flex items-center justify-between gap-2 rounded-lg bg-slate-100 dark:bg-slate-800 px-3 py-2">
              <code className="min-w-0 truncate text-[11px] text-slate-600 dark:text-slate-300">{publicPath}</code>
              <CopyButton value={publicPath} label="Salin" />
            </div>
            <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
              Tautan penuh mengikuti domain aplikasi (APP_URL).
            </p>
          </div>

          {canDeleteSchools(session.user.role) && (
            <div className="card border-rose-200">
              <h2 className="text-sm font-bold text-rose-800 dark:text-rose-200">Zona berbahaya</h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                Menghapus sekolah tidak menghapus laporan, tetapi laporan akan kehilangan
                keterkaitan sekolah.
              </p>
              <div className="mt-3">
                <DeleteSchoolForm id={school.id} name={school.name} csrf={session.csrfToken} />
              </div>
            </div>
          )}

          <div className="card">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Laporan sekolah</h2>
              {showReports && (
                <Link href={`/dashboard/laporan?sekolah=${school.id}`} className="text-xs font-bold text-brand-700 dark:text-brand-300 hover:underline">
                  Semua
                </Link>
              )}
            </div>
            {!showReports ? (
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Isi laporan aduan tidak ditampilkan untuk peran Panitia Kunjungan. Data agregat
                tersedia di halaman rekap.
              </p>
            ) : reports.length === 0 ? (
              <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">Belum ada laporan untuk sekolah ini.</p>
            ) : (
              <ul className="mt-3 space-y-3">
                {reports.map((report) => (
                  <li key={report.id} className="rounded-xl border border-slate-200 dark:border-slate-700 p-3">
                    <Link
                      href={`/dashboard/laporan/${report.id}`}
                      className="text-sm font-semibold text-slate-900 dark:text-slate-100 hover:text-brand-700 dark:hover:text-brand-300"
                    >
                      {BULLYING_TYPE_LABELS[report.bullying_type]}
                    </Link>
                    <div className="mt-1 flex flex-wrap items-center gap-2">
                      <ReportStatusBadge status={report.status} />
                      <span className="text-[11px] text-slate-500 dark:text-slate-400">{formatDateTime(report.created_at)}</span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
