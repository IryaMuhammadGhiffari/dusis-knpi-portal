import type { Metadata } from "next";
import Link from "next/link";
import { listSchoolsForSelect } from "@/lib/repositories/schools";
import { KuesionerForm } from "./kuesioner-form";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Kuesioner Evaluasi Sosialisasi",
  description:
    "Kuesioner evaluasi pemahaman siswa pasca-sosialisasi anti-bullying DUSIS KNPI Pasirjambu.",
};

export default async function KuesionerPage({
  searchParams,
}: {
  searchParams: Promise<{ sekolah?: string }>;
}) {
  const params = await searchParams;
  const schools = await listSchoolsForSelect();
  const preselected =
    params.sekolah && schools.some((school) => school.slug === params.sekolah)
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
          <span className="font-semibold text-slate-700 dark:text-slate-200">Kuesioner</span>
        </nav>

        <div className="mt-4">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-700 dark:text-brand-300">
            Evaluasi pasca-sosialisasi
          </p>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
            Bantu kami membuat sosialisasi berikutnya lebih baik.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
            Isi lima pernyataan singkat tentang pemahaman dan rasa amanmu di sekolah. Tidak perlu
            nama, dan jawaban dilaporkan sebagai data agregat.
          </p>
        </div>

        <div className="mt-6">
          <KuesionerForm schools={schools} preselectedSlug={preselected} />
        </div>
      </div>
    </div>
  );
}
