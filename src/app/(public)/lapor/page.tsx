import type { Metadata } from "next";
import Link from "next/link";
import { listSchoolsForSelect } from "@/lib/repositories/schools";
import { EmergencyCallout } from "@/components/emergency-callout";
import { LaporForm } from "./lapor-form";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Lapor Perundungan",
  description:
    "Form pengaduan perundungan DUSIS. Tanpa akun, identitas dirahasiakan, dan aman untuk siswa sekolah sasaran di Kecamatan Pasirjambu.",
};

export default async function LaporPage({
  searchParams,
}: {
  searchParams: Promise<{ sekolah?: string }>;
}) {
  const params = await searchParams;
  const schools = await listSchoolsForSelect();
  const preselected = params.sekolah && schools.some((school) => school.slug === params.sekolah)
    ? params.sekolah
    : undefined;

  return (
    <div className="container-page py-8 sm:py-12">
      <div className="mx-auto max-w-3xl">
        <nav className="text-xs text-slate-500 dark:text-slate-400" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-brand-700 dark:hover:text-brand-300">
            Beranda
          </Link>
          <span className="mx-2">/</span>
          <span className="font-semibold text-slate-700 dark:text-slate-200">Lapor</span>
        </nav>

        <div className="mt-4">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-700 dark:text-brand-300">
            Form pengaduan DUSIS
          </p>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
            Ceritakan, kami dengarkan.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
            Isi form ini dengan tenang. Tanpa perlu membuat akun. Nama dan kontak wajib diisi agar
            Tim DUSIS dapat menindaklanjuti laporan, namun identitasmu tetap dirahasiakan.
          </p>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            <strong className="block text-slate-900 dark:text-slate-100">Identitas dirahasiakan</strong>
            Hanya Tim DUSIS berwenang yang dapat melihatnya.
          </div>
          <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            <strong className="block text-slate-900 dark:text-slate-100">Data terlindungi</strong>
            Kontak disimpan terenkripsi.
          </div>
          <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            <strong className="block text-slate-900 dark:text-slate-100">Ada tiket</strong>
            Pantau progres tanpa membuka identitas.
          </div>
        </div>

        <div className="mt-6">
          <EmergencyCallout />
        </div>

        <div className="mt-6">
          <LaporForm schools={schools} preselectedSlug={preselected} />
        </div>
      </div>
    </div>
  );
}
