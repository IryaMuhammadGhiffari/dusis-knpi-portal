"use client";

import { useActionState } from "react";
import {
  createSchoolAction,
  updateSchoolAction,
  type SchoolFormState,
} from "@/actions/schools";
import {
  LEVELS,
  VISIT_STATUSES,
  VISIT_STATUS_LABELS,
} from "@/lib/constants";
import type { School } from "@/lib/types";
import { toDateInput } from "@/lib/format";

const initialState: SchoolFormState = {};

export function SchoolForm({
  mode,
  csrf,
  school,
}: {
  mode: "create" | "edit";
  csrf: string;
  school?: School;
}) {
  const action = mode === "create" ? createSchoolAction : updateSchoolAction;
  const [state, formAction, pending] = useActionState(action, initialState);
  const errors = state.errors ?? {};

  return (
    <form action={formAction} className="space-y-5" noValidate>
      <input type="hidden" name="_csrf" value={csrf} />
      {school && <input type="hidden" name="id" value={school.id} />}

      {state.error && <div className="alert-error">{state.error}</div>}

      <div className="card space-y-4">
        <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Identitas sekolah</h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="label" htmlFor="name">
              Nama sekolah <span className="text-rose-500">*</span>
            </label>
            <input
              id="name"
              name="name"
              className="input"
              defaultValue={school?.name ?? ""}
              maxLength={120}
              required
              placeholder="Contoh: SMP Negeri 1 Pasirjambu"
            />
            {errors.name && <p className="field-error">{errors.name}</p>}
          </div>

          <div>
            <label className="label" htmlFor="level">
              Jenjang <span className="text-rose-500">*</span>
            </label>
            <select id="level" name="level" className="select" defaultValue={school?.level ?? "SMP/MTs"} required>
              {LEVELS.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
            {errors.level && <p className="field-error">{errors.level}</p>}
          </div>

          <div>
            <label className="label" htmlFor="slug">
              Slug tautan publik
            </label>
            <input
              id="slug"
              name="slug"
              className="input font-mono text-xs"
              defaultValue={school?.slug ?? ""}
              maxLength={80}
              placeholder="otomatis dari nama"
            />
            {errors.slug && <p className="field-error">{errors.slug}</p>}
            <p className="field-hint">Tautan: /s/&lt;slug&gt;. Kosongkan untuk dibuat otomatis.</p>
          </div>

          <div className="sm:col-span-2">
            <label className="label" htmlFor="address">
              Alamat
            </label>
            <input
              id="address"
              name="address"
              className="input"
              defaultValue={school?.address ?? ""}
              maxLength={200}
            />
            {errors.address && <p className="field-error">{errors.address}</p>}
          </div>
        </div>
      </div>

      <div className="card space-y-4">
        <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">PIC / Guru BK</h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="pic_name">
              Nama PIC
            </label>
            <input
              id="pic_name"
              name="pic_name"
              className="input"
              defaultValue={school?.pic_name ?? ""}
              maxLength={100}
            />
            {errors.pic_name && <p className="field-error">{errors.pic_name}</p>}
          </div>
          <div>
            <label className="label" htmlFor="pic_phone">
              Telepon PIC
            </label>
            <input
              id="pic_phone"
              name="pic_phone"
              className="input"
              defaultValue={school?.pic_phone ?? ""}
              maxLength={30}
              placeholder="08xx-xxxx-xxxx"
            />
            {errors.pic_phone && <p className="field-error">{errors.pic_phone}</p>}
          </div>
          <div className="sm:col-span-2">
            <label className="label" htmlFor="pic_email">
              Email PIC
            </label>
            <input
              id="pic_email"
              name="pic_email"
              type="email"
              className="input"
              defaultValue={school?.pic_email ?? ""}
              maxLength={120}
            />
            {errors.pic_email && <p className="field-error">{errors.pic_email}</p>}
          </div>
        </div>
      </div>

      <div className="card space-y-4">
        <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Kunjungan &amp; sosialisasi</h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="visit_date">
              Tanggal kunjungan
            </label>
            <input
              id="visit_date"
              name="visit_date"
              type="date"
              className="input"
              defaultValue={toDateInput(school?.visit_date)}
            />
            {errors.visit_date && <p className="field-error">{errors.visit_date}</p>}
          </div>

          <div>
            <label className="label" htmlFor="visit_status">
              Status kunjungan
            </label>
            <select
              id="visit_status"
              name="visit_status"
              className="select"
              defaultValue={school?.visit_status ?? "belum_dikonfirmasi"}
            >
              {VISIT_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {VISIT_STATUS_LABELS[status]}
                </option>
              ))}
            </select>
            {errors.visit_status && <p className="field-error">{errors.visit_status}</p>}
          </div>

          <div>
            <label className="label" htmlFor="participant_count">
              Jumlah peserta
            </label>
            <input
              id="participant_count"
              name="participant_count"
              type="number"
              min={0}
              max={20000}
              className="input"
              defaultValue={school?.participant_count ?? 0}
            />
            {errors.participant_count && <p className="field-error">{errors.participant_count}</p>}
            <p className="field-hint">Isi setelah sosialisasi terlaksana.</p>
          </div>

          <div className="sm:col-span-2">
            <label className="label" htmlFor="notes">
              Catatan internal
            </label>
            <textarea
              id="notes"
              name="notes"
              className="textarea"
              maxLength={1000}
              defaultValue={school?.notes ?? ""}
              placeholder="Catatan koordinasi, kebutuhan khusus, atau kendala kunjungan."
            />
            {errors.notes && <p className="field-error">{errors.notes}</p>}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="submit" className="btn-primary px-5 py-3" disabled={pending}>
          {pending
            ? "Menyimpan..."
            : mode === "create"
              ? "Simpan sekolah baru"
              : "Simpan perubahan"}
        </button>
      </div>
    </form>
  );
}
