import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { LoginForm } from "./login-form";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Masuk Dashboard",
  description: "Akses terbatas untuk panitia DUSIS dan PIC sekolah sasaran.",
};

const demoAccounts = [
  { role: "Super Admin", email: "superadmin@dusis.local", password: "Admin#Dusis2026" },
  { role: "Tim DUSIS", email: "timdusis@dusis.local", password: "TimDusis#2026" },
  { role: "Panitia Kunjungan", email: "panitia@dusis.local", password: "Panitia#2026" },
  { role: "PIC Sekolah", email: "pic.smpn1@dusis.local", password: "PicSekolah#2026" },
];

export default async function MasukPage() {
  const session = await getSession();
  if (session) redirect("/dashboard");

  const showDemo = process.env.NODE_ENV !== "production";

  return (
    <div className="container-page py-10 sm:py-16">
      <div className="mx-auto grid max-w-4xl gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-brand-700 dark:text-brand-300">
            Akses terbatas
          </p>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
            Dashboard operasional DUSIS.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Khusus Super Admin, Tim DUSIS, Panitia Kunjungan, dan PIC sekolah sasaran. Setiap
            peran memiliki batas akses berbeda untuk melindungi data siswa.
          </p>

          <div className="mt-6 space-y-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3">
              <strong className="text-slate-900 dark:text-slate-100">Sesi aman:</strong> cookie HttpOnly, SameSite,
              dan kedaluwarsa 8 jam.
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3">
              <strong className="text-slate-900 dark:text-slate-100">Rate limiting:</strong> percobaan masuk dibatasi
              untuk mengurangi tebakan kata sandi.
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3">
              <strong className="text-slate-900 dark:text-slate-100">Jejak audit:</strong> perubahan status laporan dan
              data sekolah tercatat.
            </div>
          </div>

          <p className="mt-6 text-xs text-slate-500 dark:text-slate-400">
            Bukan panitia?{" "}
            <Link href="/lapor" className="font-semibold text-brand-700 dark:text-brand-300 hover:underline">
              Kembali ke form pengaduan siswa
            </Link>
            .
          </p>
        </div>

        <div className="card">
          <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">Masuk ke dashboard</h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Gunakan akun yang diberikan panitia.</p>
          <div className="mt-5">
            <LoginForm />
          </div>

          {showDemo && (
            <div className="mt-6 rounded-xl border border-dashed border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Akun uji coba (mode pengembangan)
              </p>
              <div className="mt-3 space-y-2 text-xs">
                {demoAccounts.map((account) => (
                  <div key={account.email} className="flex flex-col gap-0.5">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">{account.role}</span>
                    <code className="break-all text-[11px] text-slate-600 dark:text-slate-300">
                      {account.email} / {account.password}
                    </code>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                Blok ini hanya muncul di luar produksi. Jalankan seeder untuk membuat akun.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
