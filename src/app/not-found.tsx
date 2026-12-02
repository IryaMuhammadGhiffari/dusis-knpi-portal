import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 dark:bg-slate-950 px-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-8 text-center shadow-sm">
        <p className="text-xs font-bold uppercase tracking-wider text-brand-700 dark:text-brand-300">404</p>
        <h1 className="mt-2 text-2xl font-black tracking-tight text-slate-900 dark:text-slate-100">
          Halaman tidak ditemukan.
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Tautan mungkin salah, sudah dihapus, atau kamu tidak memiliki akses ke halaman ini.
        </p>
        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
          <Link href="/" className="btn-primary">
            Kembali ke beranda
          </Link>
          <Link href="/lapor" className="btn-secondary">
            Buka form laporan
          </Link>
        </div>
      </div>
    </div>
  );
}
