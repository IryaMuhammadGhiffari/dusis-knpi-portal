import Link from "next/link";
import { requireUser } from "@/lib/session";
import { schoolScope } from "@/lib/authz";
import { getRecap, getSchoolLevelSummary } from "@/lib/repositories/stats";
import {
  BULLYING_TYPES,
  BULLYING_TYPE_LABELS,
  REPORT_STATUSES,
  REPORT_STATUS_LABELS,
} from "@/lib/constants";
import { formatDate, formatDateTime, formatDecimal, formatNumber } from "@/lib/format";
import { PrintButton } from "@/components/print-button";

export const dynamic = "force-dynamic";

export default async function PrintRecapPage() {
  const session = await requireUser();
  const scope = schoolScope(session.user);
  const recap = await getRecap(scope);
  const levels = await getSchoolLevelSummary(scope);

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-800 py-6 print:bg-white dark:bg-slate-900 print:py-0">
      <div className="mx-auto max-w-4xl px-4 print:max-w-none print:px-0">
        <div className="no-print mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3">
          <Link href="/dashboard/rekap" className="btn-secondary btn-sm">
            Kembali ke rekap
          </Link>
          <div className="flex gap-2">
            <PrintButton />
          </div>
        </div>

        <div className="print-page rounded-2xl bg-white dark:bg-slate-900 p-8 shadow-sm print:rounded-none print:p-0 print:shadow-none">
          <div className="border-b-2 border-slate-900 pb-4">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              PK KNPI Kecamatan Pasirjambu
            </p>
            <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-900 dark:text-slate-100">
              Rekap Agregat DUSIS &amp; KNPI Pasirjambu Goes to School
            </h1>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              Dicetak {formatDateTime(new Date().toISOString())} oleh {session.user.name} (
              {session.user.school_name ?? "lingkup kecamatan"})
            </p>
          </div>

          <section className="mt-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
              Ringkasan sekolah
            </h2>
            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: "Total sekolah", value: recap.schools.total },
                { label: "Belum konfirmasi", value: recap.schools.belum_dikonfirmasi },
                { label: "Terkonfirmasi", value: recap.schools.terkonfirmasi },
                { label: "Terlaksana", value: recap.schools.terlaksana },
                { label: "Total peserta", value: recap.schools.participants },
                { label: "Total laporan", value: recap.reports.byStatus.total },
                { label: "Laporan baru", value: recap.reports.byStatus.baru },
                { label: "Responden kuesioner", value: recap.questionnaires.total },
              ].map((item) => (
                <div key={item.label} className="rounded-lg border border-slate-200 dark:border-slate-700 p-3">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {item.label}
                  </p>
                  <p className="mt-1 text-xl font-bold text-slate-900 dark:text-slate-100">{formatNumber(item.value)}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                Status laporan
              </h2>
              <table className="mt-2 w-full text-xs">
                <tbody>
                  {REPORT_STATUSES.map((status) => (
                    <tr key={status} className="border-b border-slate-100 dark:border-slate-800">
                      <td className="py-1.5 text-slate-600 dark:text-slate-300">{REPORT_STATUS_LABELS[status]}</td>
                      <td className="py-1.5 text-right font-semibold text-slate-900 dark:text-slate-100">
                        {formatNumber(recap.reports.byStatus[status])}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                Kategori perundungan
              </h2>
              <table className="mt-2 w-full text-xs">
                <tbody>
                  {BULLYING_TYPES.map((type) => (
                    <tr key={type} className="border-b border-slate-100 dark:border-slate-800">
                      <td className="py-1.5 text-slate-600 dark:text-slate-300">{BULLYING_TYPE_LABELS[type]}</td>
                      <td className="py-1.5 text-right font-semibold text-slate-900 dark:text-slate-100">
                        {formatNumber(recap.reports.byType[type])}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
              Rekap per jenjang
            </h2>
            <table className="mt-2 w-full text-xs">
              <thead>
                <tr className="border-b border-slate-300 dark:border-slate-600 text-left text-slate-500 dark:text-slate-400">
                  <th className="py-1.5">Jenjang</th>
                  <th className="py-1.5 text-right">Sekolah</th>
                  <th className="py-1.5 text-right">Terlaksana</th>
                  <th className="py-1.5 text-right">Peserta</th>
                </tr>
              </thead>
              <tbody>
                {levels.map((level) => (
                  <tr key={level.level} className="border-b border-slate-100 dark:border-slate-800">
                    <td className="py-1.5">{level.level}</td>
                    <td className="py-1.5 text-right">{formatNumber(level.total)}</td>
                    <td className="py-1.5 text-right">{formatNumber(level.visited)}</td>
                    <td className="py-1.5 text-right">{formatNumber(level.participants)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section className="mt-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
              Laporan per sekolah
            </h2>
            <table className="mt-2 w-full text-xs">
              <thead>
                <tr className="border-b border-slate-300 dark:border-slate-600 text-left text-slate-500 dark:text-slate-400">
                  <th className="py-1.5">Sekolah</th>
                  <th className="py-1.5 text-right">Laporan</th>
                </tr>
              </thead>
              <tbody>
                {recap.reportsBySchool.map((row) => (
                  <tr key={`${row.school_id}-${row.school_name}`} className="border-b border-slate-100 dark:border-slate-800">
                    <td className="py-1.5">{row.school_name ?? "Tidak diketahui"}</td>
                    <td className="py-1.5 text-right">{formatNumber(row.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section className="mt-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
              Kuesioner per sekolah
            </h2>
            <table className="mt-2 w-full text-xs">
              <thead>
                <tr className="border-b border-slate-300 dark:border-slate-600 text-left text-slate-500 dark:text-slate-400">
                  <th className="py-1.5">Sekolah</th>
                  <th className="py-1.5 text-right">Responden</th>
                  <th className="py-1.5 text-right">Rata-rata</th>
                </tr>
              </thead>
              <tbody>
                {recap.questionnaires.bySchool.map((row) => (
                  <tr key={`${row.school_id}-${row.school_name}`} className="border-b border-slate-100 dark:border-slate-800">
                    <td className="py-1.5">{row.school_name ?? "Tidak diketahui"}</td>
                    <td className="py-1.5 text-right">{formatNumber(row.total)}</td>
                    <td className="py-1.5 text-right">{formatDecimal(row.average)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <div className="mt-8 grid gap-6 text-xs text-slate-600 dark:text-slate-300 sm:grid-cols-2">
            <div>
              <p className="font-semibold text-slate-800 dark:text-slate-200">Catatan privasi</p>
              <p className="mt-1 leading-relaxed">
                Dokumen ini hanya memuat data agregat. Tidak ada nama, kontak, atau identitas
                pelapor yang dicantumkan. Gunakan untuk laporan pertanggungjawaban program.
              </p>
            </div>
            <div className="sm:text-right">
              <p>Pasirjambu, {formatDate(new Date().toISOString())}</p>
              <p className="mt-12 border-t border-slate-300 dark:border-slate-600 pt-1">Tim DUSIS PK KNPI</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

