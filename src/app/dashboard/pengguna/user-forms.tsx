"use client";

import { useActionState } from "react";
import {
  createUserAction,
  resetPasswordAction,
  type UserFormState,
} from "@/actions/users";
import { ROLES, ROLE_LABELS } from "@/lib/constants";

const initialState: UserFormState = {};

type SchoolOption = { id: number; name: string; level: string };

export function CreateUserForm({
  csrf,
  schools,
}: {
  csrf: string;
  schools: SchoolOption[];
}) {
  const [state, formAction, pending] = useActionState(createUserAction, initialState);
  const errors = state.errors ?? {};

  return (
    <form action={formAction} className="space-y-4" noValidate>
      <input type="hidden" name="_csrf" value={csrf} />
      {state.error && <div className="alert-error">{state.error}</div>}
      {state.ok && state.message && <div className="alert-success">{state.message}</div>}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="name">
            Nama lengkap
          </label>
          <input id="name" name="name" className="input" maxLength={100} required />
          {errors.name && <p className="field-error">{errors.name}</p>}
        </div>
        <div>
          <label className="label" htmlFor="email">
            Email
          </label>
          <input id="email" name="email" type="email" className="input" maxLength={120} required />
          {errors.email && <p className="field-error">{errors.email}</p>}
        </div>
        <div>
          <label className="label" htmlFor="role">
            Role
          </label>
          <select id="role" name="role" className="select" defaultValue="tim_dusis">
            {ROLES.map((role) => (
              <option key={role} value={role}>
                {ROLE_LABELS[role]}
              </option>
            ))}
          </select>
          {errors.role && <p className="field-error">{errors.role}</p>}
        </div>
        <div>
          <label className="label" htmlFor="school_id">
            Sekolah (wajib untuk PIC sekolah)
          </label>
          <select id="school_id" name="school_id" className="select" defaultValue="">
            <option value="">Tidak terhubung sekolah</option>
            {schools.map((school) => (
              <option key={school.id} value={school.id}>
                {school.name} ({school.level})
              </option>
            ))}
          </select>
          {errors.school_id && <p className="field-error">{errors.school_id}</p>}
        </div>
        <div className="sm:col-span-2">
          <label className="label" htmlFor="password">
            Kata sandi awal
          </label>
          <input
            id="password"
            name="password"
            type="password"
            className="input"
            autoComplete="new-password"
            required
          />
          {errors.password && <p className="field-error">{errors.password}</p>}
          <p className="field-hint">
            Minimal 10 karakter, memuat huruf dan angka. Minta pengguna mengganti kata sandi
            secara berkala.
          </p>
        </div>
      </div>

      <button type="submit" className="btn-primary" disabled={pending}>
        {pending ? "Membuat..." : "Buat pengguna"}
      </button>
    </form>
  );
}

export function ResetPasswordForm({ userId, csrf }: { userId: number; csrf: string }) {
  const [state, formAction, pending] = useActionState(resetPasswordAction, initialState);
  const errors = state.errors ?? {};

  return (
    <form action={formAction} className="mt-2 space-y-2">
      <input type="hidden" name="_csrf" value={csrf} />
      <input type="hidden" name="id" value={userId} />
      {state.error && <div className="alert-error text-xs">{state.error}</div>}
      {state.ok && state.message && <div className="alert-success text-xs">{state.message}</div>}
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          name="password"
          type="password"
          className="input py-1.5 text-xs"
          placeholder="Kata sandi baru"
          autoComplete="new-password"
          required
        />
        <button type="submit" className="btn-secondary btn-sm shrink-0" disabled={pending}>
          {pending ? "Menyimpan..." : "Reset sandi"}
        </button>
      </div>
      {errors.password && <p className="field-error">{errors.password}</p>}
    </form>
  );
}
