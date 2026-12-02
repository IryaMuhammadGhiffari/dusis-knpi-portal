"use client";

import { useActionState } from "react";
import { updateReportAction, type UpdateReportState } from "@/actions/reports";
import { REPORT_STATUSES, REPORT_STATUS_LABELS } from "@/lib/constants";
import type { Report } from "@/lib/types";

const initialState: UpdateReportState = {};

export function ReportUpdateForm({ report, csrf }: { report: Report; csrf: string }) {
  const [state, formAction, pending] = useActionState(updateReportAction, initialState);
  const errors = state.errors ?? {};

  return (
    <form action={formAction} className="card space-y-4">
      <input type="hidden" name="_csrf" value={csrf} />
      <input type="hidden" name="report_id" value={report.id} />

      <div>
        <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Perbarui penanganan</h2>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Perubahan akan tercatat pada riwayat dan jejak audit. Hanya Tim DUSIS dan Super Admin
          yang dapat mengubah status.
        </p>
      </div>

      {state.error && <div className="alert-error">{state.error}</div>}
      {state.ok && state.message && <div className="alert-success">{state.message}</div>}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="status">
            Status penanganan
          </label>
          <select id="status" name="status" className="select" defaultValue={report.status}>
            {REPORT_STATUSES.map((status) => (
              <option key={status} value={status}>
                {REPORT_STATUS_LABELS[status]}
              </option>
            ))}
          </select>
          {errors.status && <p className="field-error">{errors.status}</p>}
        </div>

        <div>
          <label className="label" htmlFor="referral_target">
            Tujuan rujukan
          </label>
          <input
            id="referral_target"
            name="referral_target"
            className="input"
            list="referral-options"
            defaultValue={report.referral_target ?? ""}
            maxLength={150}
            placeholder="Contoh: Guru BK"
          />
          <datalist id="referral-options">
            <option value="Guru BK" />
            <option value="Wali Kelas" />
            <option value="Kepala Sekolah" />
            <option value="Orang Tua / Wali" />
            <option value="Lembaga Perlindungan Anak" />
            <option value="Pihak Berwenang" />
          </datalist>
          {errors.referral_target && <p className="field-error">{errors.referral_target}</p>}
        </div>
      </div>

      <div>
        <label className="label" htmlFor="initial_review">
          Catatan pemeriksaan awal
        </label>
        <textarea
          id="initial_review"
          name="initial_review"
          className="textarea min-h-[100px]"
          maxLength={1000}
          defaultValue={report.initial_review ?? ""}
          placeholder="Ringkasan verifikasi, kebutuhan korban, risiko, dan langkah awal."
        />
        {errors.initial_review && <p className="field-error">{errors.initial_review}</p>}
      </div>

      <div>
        <label className="label" htmlFor="referral_notes">
          Catatan rujukan
        </label>
        <textarea
          id="referral_notes"
          name="referral_notes"
          className="textarea min-h-[90px]"
          maxLength={1000}
          defaultValue={report.referral_notes ?? ""}
          placeholder="Pihak yang dihubungi, hasil koordinasi, dan rencana pemantauan."
        />
        {errors.referral_notes && <p className="field-error">{errors.referral_notes}</p>}
      </div>

      <div>
        <label className="label" htmlFor="update_note">
          Catatan pembaruan (masuk riwayat)
        </label>
        <input
          id="update_note"
          name="update_note"
          className="input"
          maxLength={1000}
          placeholder="Contoh: Dihubungi wali kelas, korban bersedia didampingi."
        />
        {errors.update_note && <p className="field-error">{errors.update_note}</p>}
      </div>

      <button type="submit" className="btn-primary" disabled={pending}>
        {pending ? "Menyimpan..." : "Simpan pembaruan"}
      </button>
    </form>
  );
}
