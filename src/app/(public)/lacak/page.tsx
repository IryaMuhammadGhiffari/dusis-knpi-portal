import type { Metadata } from "next";
import Link from "next/link";
import { LacakForm } from "./lacak-form";

export const metadata: Metadata = {
  title: "Lacak Tiket Laporan",
  description:
    "Pantau status tindak lanjut laporan DUSIS menggunakan kode tiket anonim tanpa membuka identitas.",
};

export default async function LacakPage({
  searchParams,
}: {
  searchParams: Promise<{ tiket?: string }>;
}) {
  const params = await searchParams;
  const initialTicket = typeof params.tiket === "string" ? params.tiket.slice(0, 20) : "";

  return (
    <div className="container-page py-8 sm:py-12">
      <div className="mx-auto max-w-2xl">
        <nav className="text-xs text-slate-500 dark:text-slate-400" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-brand-700 dark:hover:text-brand-300">
            Beranda
          </Link>
          <span className="mx-2">/</span>
          <span className="font-semibold text-slate-700 dark:text-slate-200">Lacak Tiket</span>
        </nav>

        <div className="mt-4">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-700 dark:text-brand-300">
            Pantau tindak lanjut
          </p>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
            Lacak laporanmu tanpa membuka identitas.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
            Masukkan kode tiket yang kamu simpan setelah mengirim laporan. Sistem hanya
            menampilkan status umum, bukan isi catatan internal.
          </p>
        </div>

        <div className="mt-6">
          <LacakForm initialTicket={initialTicket} />
        </div>

        <div className="mt-6 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          <strong className="text-slate-900 dark:text-slate-100">Tiket hilang?</strong> Demi privasi, kode tiket tidak
          dapat dipulihkan. Jika laporan mendesak, silakan hubungi guru BK atau kirim laporan baru
          dengan informasi yang sama.
        </div>
      </div>
    </div>
  );
}
