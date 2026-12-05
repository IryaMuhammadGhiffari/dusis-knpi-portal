import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSchoolBySlug } from "@/lib/repositories/schools";
import { EmergencyCallout } from "@/components/emergency-callout";
import { VisitStatusBadge } from "@/components/status-badge";
import { formatDate } from "@/lib/format";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const school = await getSchoolBySlug(slug);
  return {
    title: school ? `DUSIS ${school.name}` : "Sekolah tidak ditemukan",
    description: school
      ? `Kanal pengaduan perundungan dan edukasi sekolah aman untuk ${school.name}.`
      : undefined,
  };
}

export default async function SchoolPortalPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const school = await getSchoolBySlug(slug);
  if (!school) notFound();

  return (
    <div className="container-page py-8 sm:py-12">
      <div className="mx-auto max-w-3xl">
        <nav className="text-xs text-slate-500" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-brand-700">
            Beranda
          </Link>
          <span className="mx-2">/</span>
          <span className="font-semibold text-slate-700">{school.name}</span>
        </nav>

        <div className="mt-4 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="bg-gradient-to-br from-brand-900 to-brand-600 px-6 py-8 text-white sm:px-8">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-100">
              Portal DUSIS sekolah
            </p>
            <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">{school.name}</h1>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full bg-white/15 px-2.5 py-1 font-semibold">{school.level}</span>
              <VisitStatusBadge status={school.visit_status} />
              {school.visit_date && (
                <span className="rounded-full bg-white/15 px-2.5 py-1 font-semibold">
                  Kunjungan: {formatDate(school.visit_date)}
                </span>
              )}
            </div>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-brand-50/90">
              Kamu berada di kanal aman untuk melapor perundungan dan mengikuti evaluasi
              sosialisasi. Identitas pelapor dirahasiakan.
            </p>
          </div>

          <div className="grid gap-3 p-5 sm:grid-cols-2 sm:p-6">
            <Link
              href={`/lapor?sekolah=${encodeURIComponent(school.slug)}`}
              className="rounded-2xl border border-brand-200 bg-brand-50 p-5 transition hover:border-brand-400 hover:bg-brand-100/60"
            >
              <p className="text-sm font-bold text-brand-900">Lapor perundungan</p>
              <p className="mt-1 text-xs leading-relaxed text-brand-800/80">
                Form singkat, tanpa akun, identitas dirahasiakan, dan mendapat kode tiket untuk memantau status.
              </p>
              <span className="mt-3 inline-block text-xs font-bold text-brand-700">
                Buka form laporan &rarr;
              </span>
            </Link>

            <Link
              href={`/kuesioner?sekolah=${encodeURIComponent(school.slug)}`}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-5 transition hover:border-brand-300 hover:bg-brand-50"
            >
              <p className="text-sm font-bold text-slate-900">Kuesioner evaluasi</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Isi evaluasi pemahaman setelah sosialisasi. Tanpa nama dan hanya data agregat.
              </p>
              <span className="mt-3 inline-block text-xs font-bold text-brand-700">
                Isi kuesioner &rarr;
              </span>
            </Link>

            <Link
              href="/edukasi"
              className="rounded-2xl border border-slate-200 p-5 transition hover:border-brand-300 hover:bg-brand-50"
            >
              <p className="text-sm font-bold text-slate-900">Materi edukasi</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Kenali bentuk perundungan dan langkah aman untuk membantu diri sendiri atau teman.
              </p>
              <span className="mt-3 inline-block text-xs font-bold text-brand-700">
                Baca materi &rarr;
              </span>
            </Link>

            <Link
              href="/lacak"
              className="rounded-2xl border border-slate-200 p-5 transition hover:border-brand-300 hover:bg-brand-50"
            >
              <p className="text-sm font-bold text-slate-900">Lacak tiket</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Sudah pernah melapor? Pantau progres dengan kode tiket rahasiamu.
              </p>
              <span className="mt-3 inline-block text-xs font-bold text-brand-700">
                Lacak status &rarr;
              </span>
            </Link>
          </div>

          <div className="border-t border-slate-100 p-5 sm:p-6">
            <EmergencyCallout compact />
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 text-xs leading-relaxed text-slate-600">
          <strong className="text-slate-900">Kerahasiaan:</strong> identitas pelapor tidak
          ditampilkan kepada publik. Kontak dienkripsi dan hanya dapat diakses oleh Tim
          DUSIS berwenang. PIC sekolah hanya melihat laporan untuk sekolahnya sendiri.
        </div>
      </div>
    </div>
  );
}
