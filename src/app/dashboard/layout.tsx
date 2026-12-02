import Link from "next/link";
import { logoutAction } from "@/actions/auth";
import { DashboardNav, type DashboardNavItem } from "@/components/dashboard-nav";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { ROLE_LABELS } from "@/lib/constants";
import { requireUser } from "@/lib/session";
import { canManageUsers, canViewReports } from "@/lib/authz";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await requireUser();
  const { user, csrfToken } = session;

  const items: DashboardNavItem[] = [
    { href: "/dashboard", label: "Ringkasan", description: "Statistik & aktivitas" },
    { href: "/dashboard/sekolah", label: "Sekolah", description: "22 sekolah sasaran" },
    { href: "/dashboard/rekap", label: "Rekap", description: "Evaluasi & ekspor" },
  ];
  if (canViewReports(user.role)) {
    items.splice(2, 0, {
      href: "/dashboard/laporan",
      label: "Laporan",
      description: "Aduan & tindak lanjut",
    });
  }
  if (canManageUsers(user.role)) {
    items.push({ href: "/dashboard/pengguna", label: "Pengguna", description: "Akun & role" });
  }

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-4">
            <Logo href="/dashboard" />
            <span className="hidden rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 sm:inline">
              Dashboard
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold leading-tight text-slate-900 dark:text-slate-100">{user.name}</p>
              <p className="text-[11px] leading-tight text-slate-500 dark:text-slate-400">
                {ROLE_LABELS[user.role]}
                {user.school_name ? ` · ${user.school_name}` : ""}
              </p>
            </div>
            <ThemeToggle />
            <form action={logoutAction}>
              <input type="hidden" name="_csrf" value={csrfToken} />
              <button type="submit" className="btn-secondary btn-sm">
                Keluar
              </button>
            </form>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[230px_1fr]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-2 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <DashboardNav items={items} />
          </div>
          <div className="mt-3 hidden rounded-2xl border border-slate-200/80 bg-white p-4 text-xs leading-relaxed text-slate-600 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 lg:block">
            <p className="font-bold text-slate-900 dark:text-slate-100">Privasi terjaga</p>
            <p className="mt-1">
              Jangan menyalin data identitas pelapor ke luar sistem. Rekap yang diekspor hanya
              memuat data agregat.
            </p>
            <Link href="/" className="mt-3 inline-block font-semibold text-brand-700 dark:text-brand-300 hover:underline">
              Lihat portal publik
            </Link>
          </div>
        </aside>
        <main className="min-w-0">{children}</main>
      </div>
    </div>
  );
}
