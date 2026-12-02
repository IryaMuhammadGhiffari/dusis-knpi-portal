import { redirect } from "next/navigation";
import { requireUser } from "@/lib/session";
import { canManageUsers } from "@/lib/authz";
import { listUsers } from "@/lib/repositories/users";
import { listSchoolsForSelect } from "@/lib/repositories/schools";
import { toggleUserAction } from "@/actions/users";
import { ROLE_LABELS } from "@/lib/constants";
import { formatDate } from "@/lib/format";
import { CreateUserForm, ResetPasswordForm } from "./user-forms";

export const dynamic = "force-dynamic";

export default async function UsersPage() {
  const session = await requireUser();
  if (!canManageUsers(session.user.role)) redirect("/dashboard?akses=ditolak");

  const users = await listUsers();
  const schools = await listSchoolsForSelect();

  return (
    <div className="space-y-5">
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-brand-700 dark:text-brand-300">Administrasi</p>
        <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
          Pengguna &amp; peran
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          Kelola akun panitia dan PIC sekolah. Setiap peran memiliki batas akses berbeda.
        </p>
      </div>

      <div className="card">
        <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Tambah pengguna</h2>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Akun PIC sekolah harus terhubung ke satu sekolah agar cakupan datanya terbatas.
        </p>
        <div className="mt-4">
          <CreateUserForm csrf={session.csrfToken} schools={schools} />
        </div>
      </div>

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Nama</th>
              <th>Email</th>
              <th>Role</th>
              <th>Sekolah</th>
              <th>Status</th>
              <th>Dibuat</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td className="font-semibold text-slate-900 dark:text-slate-100">{user.name}</td>
                <td className="break-all text-xs">{user.email}</td>
                <td className="whitespace-nowrap text-xs">{ROLE_LABELS[user.role]}</td>
                <td className="text-xs">{user.school_name ?? "-"}</td>
                <td>
                  <span
                    className={`badge ${
                      user.is_active ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                    }`}
                  >
                    {user.is_active ? "Aktif" : "Nonaktif"}
                  </span>
                </td>
                <td className="whitespace-nowrap text-xs">{formatDate(user.created_at)}</td>
                <td>
                  <div className="flex min-w-[220px] flex-col gap-2">
                    <form action={toggleUserAction}>
                      <input type="hidden" name="_csrf" value={session.csrfToken} />
                      <input type="hidden" name="id" value={user.id} />
                      <input type="hidden" name="activate" value={user.is_active ? "0" : "1"} />
                      <button
                        type="submit"
                        className={`btn-sm ${user.is_active ? "btn-danger" : "btn-secondary"}`}
                        disabled={user.id === session.user.id}
                      >
                        {user.is_active ? "Nonaktifkan" : "Aktifkan"}
                      </button>
                    </form>
                    <details>
                      <summary className="cursor-pointer text-xs font-semibold text-brand-700 dark:text-brand-300">
                        Reset kata sandi
                      </summary>
                      <ResetPasswordForm userId={user.id} csrf={session.csrfToken} />
                    </details>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="alert-info text-xs leading-relaxed">
        Menonaktifkan pengguna langsung memblokir sesi baru. Reset kata sandi juga menghapus semua
        sesi aktif pengguna tersebut. Super Admin terakhir tidak dapat dinonaktifkan.
      </div>
    </div>
  );
}
