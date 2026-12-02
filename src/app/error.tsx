"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 dark:bg-slate-950 px-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-8 text-center shadow-sm">
        <p className="text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">Terjadi kesalahan</p>
        <h1 className="mt-2 text-2xl font-black tracking-tight text-slate-900 dark:text-slate-100">
          Halaman gagal dimuat.
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Silakan coba lagi. Jika masalah berlanjut, hubungi panitia dengan menyertakan kode
          referensi berikut.
        </p>
        {error.digest && (
          <p className="mt-3 rounded-lg bg-slate-100 dark:bg-slate-800 px-3 py-2 font-mono text-xs text-slate-600 dark:text-slate-300">
            {error.digest}
          </p>
        )}
        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
          <button type="button" onClick={reset} className="btn-primary">
            Coba lagi
          </button>
          <Link href="/" className="btn-secondary">
            Ke beranda
          </Link>
        </div>
      </div>
    </div>
  );
}
