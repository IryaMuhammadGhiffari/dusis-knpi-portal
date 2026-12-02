import Link from "next/link";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/session";
import { canManageSchools } from "@/lib/authz";
import { SchoolForm } from "../school-form";

export const dynamic = "force-dynamic";

export default async function NewSchoolPage() {
  const session = await requireUser();
  if (!canManageSchools(session.user.role)) redirect("/dashboard?akses=ditolak");

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div>
        <nav className="text-xs text-slate-500 dark:text-slate-400" aria-label="Breadcrumb">
          <Link href="/dashboard/sekolah" className="hover:text-brand-700 dark:hover:text-brand-300">
            Sekolah
          </Link>
          <span className="mx-2">/</span>
          <span className="font-semibold text-slate-700 dark:text-slate-200">Tambah</span>
        </nav>
        <h1 className="mt-2 text-2xl font-black tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
          Tambah sekolah sasaran
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          Lengkapi data sekolah, PIC, dan jadwal kunjungan. Tautan QR dibuat otomatis dari slug.
        </p>
      </div>

      <SchoolForm mode="create" csrf={session.csrfToken} />
    </div>
  );
}
