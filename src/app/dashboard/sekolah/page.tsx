import Link from "next/link";
import { requireUser } from "@/lib/session";
import { canManageSchools, schoolScope } from "@/lib/authz";
import { getSchoolById, listSchools } from "@/lib/repositories/schools";
import {
  LEVELS,
  VISIT_STATUSES,
  VISIT_STATUS_LABELS,
  type Level,
  type VisitStatus,
} from "@/lib/constants";
import { formatDate, formatNumber } from "@/lib/format";
import { VisitStatusBadge } from "@/components/status-badge";
import type { School } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function SchoolsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; level?: string; q?: string; pesan?: string }>;
}) {
  const params = await searchParams;
  const session = await requireUser();
  const scope = schoolScope(session.user);
  const canManage = canManageSchools(session.user.role);

  let schools: School[];
  if (scope !== null) {
    const own = await getSchoolById(scope);
    schools = own ? [own] : [];
  } else {
    schools = await listSchools({
      status: VISIT_STATUSES.includes(params.status as VisitStatus)
        ? (params.status as VisitStatus)
        : "semua",
      level: LEVELS.includes(params.level as Level) ? (params.level as Level) : "semua",
      search: params.q ?? "",
    });
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-brand-700 dark:text-brand-300">Manajemen</p>
          <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
            Sekolah sasaran
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            {scope !== null
              ? "Data sekolah yang terhubung dengan akun PIC Anda."
              : "Kelola 22 sekolah sasaran, jadwal kunjungan, PIC, dan tautan QR."}
          </p>
        </div>
        {canManage && (
          <Link href="/dashboard/sekolah/baru" className="btn-primary btn-sm">
            Tambah sekolah
          </Link>
        )}
      </div>

      {params.pesan === "dihapus" && (
        <div className="alert-success">Data sekolah berhasil dihapus.</div>
      )}

      {scope === null && (
        <form className="card grid gap-3 sm:grid-cols-[1fr_180px_180px_auto]" method="get">
          <div>
            <label className="label" htmlFor="q">
              Cari sekolah / PIC
            </label>
            <input
              id="q"
              name="q"
              className="input"
              defaultValue={params.q ?? ""}
              placeholder="Nama sekolah, PIC, atau alamat"
            />
          </div>
          <div>
            <label className="label" htmlFor="status">
              Status kunjungan
            </label>
            <select id="status" name="status" className="select" defaultValue={params.status ?? "semua"}>
              <option value="semua">Semua status</option>
              {VISIT_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {VISIT_STATUS_LABELS[status]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="level">
              Jenjang
            </label>
            <select id="level" name="level" className="select" defaultValue={params.level ?? "semua"}>
              <option value="semua">Semua jenjang</option>
              {LEVELS.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-end">
            <button type="submit" className="btn-secondary w-full">
              Terapkan
            </button>
          </div>
        </form>
      )}

      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <span>
          Menampilkan <strong>{schools.length}</strong> sekolah
        </span>
        <span>Total peserta terlaksana: {formatNumber(schools.reduce((sum, school) => sum + (school.visit_status === "terlaksana" ? school.participant_count : 0), 0))}</span>
      </div>

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Sekolah</th>
              <th>Jenjang</th>
              <th>PIC / Guru BK</th>
              <th>Kunjungan</th>
              <th>Status</th>
              <th>Peserta</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {schools.map((school) => (
              <tr key={school.id}>
                <td>
                  <Link
                    href={`/dashboard/sekolah/${school.id}`}
                    className="font-semibold text-slate-900 dark:text-slate-100 hover:text-brand-700 dark:hover:text-brand-300"
                  >
                    {school.name}
                  </Link>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">/s/{school.slug}</p>
                </td>
                <td className="whitespace-nowrap text-xs">{school.level}</td>
                <td>
                  <p className="text-sm">{school.pic_name ?? "-"}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{school.pic_phone ?? ""}</p>
                </td>
                <td className="whitespace-nowrap text-xs">{formatDate(school.visit_date)}</td>
                <td>
                  <VisitStatusBadge status={school.visit_status} />
                </td>
                <td className="whitespace-nowrap text-sm">{formatNumber(school.participant_count)}</td>
                <td>
                  <div className="flex flex-wrap gap-1.5">
                    <Link href={`/dashboard/sekolah/${school.id}`} className="btn-secondary btn-sm">
                      Detail
                    </Link>
                    <a
                      href={`/api/qr/${school.slug}`}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-secondary btn-sm"
                    >
                      QR
                    </a>
                  </div>
                </td>
              </tr>
            ))}
            {schools.length === 0 && (
              <tr>
                <td colSpan={7} className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
                  Tidak ada sekolah yang cocok dengan filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {scope !== null && schools.length === 0 && (
        <div className="alert-warning">
          Akun PIC belum terhubung ke sekolah. Hubungi Super Admin untuk memperbarui data akun.
        </div>
      )}
    </div>
  );
}
