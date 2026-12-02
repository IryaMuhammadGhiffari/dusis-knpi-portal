"use client";

import Link from "next/link";
import { useActionState } from "react";
import { trackReportAction, type TrackState } from "@/actions/reports";
import {
  BULLYING_TYPE_LABELS,
  REPORT_STATUS_LABELS,
  type BullyingType,
  type ReportStatus,
} from "@/lib/constants";
import { formatDate, formatDateTime } from "@/lib/format";
import { ReportStatusBadge } from "@/components/status-badge";

const initialState: TrackState = {};

export function LacakForm({ initialTicket = "" }: { initialTicket?: string }) {
  const [state, formAction, pending] = useActionState(trackReportAction, initialState);

  return (
    <div className="space-y-6">
      <form action={formAction} className="card">
        <label className="label" htmlFor="ticket">
          Kode tiket
        </label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            id="ticket"
            name="ticket"
            className="input font-mono uppercase tracking-wider"
            placeholder="DUS-AB12-CD34"
            defaultValue={initialTicket}
            maxLength={20}
            autoComplete="off"
            required
          />
          <button type="submit" className="btn-primary shrink-0" disabled={pending}>
            {pending ? "Mencari..." : "Lacak status"}
          </button>
        </div>
        <p className="field-hint">
          Gunakan kode yang kamu terima setelah mengirim laporan. Kode bersifat rahasia.
        </p>
        {state.error && <div className="alert-error mt-4">{state.error}</div>}
      </form>

      {state.ok && state.result && (
        <div className="card">
          <div className="flex flex-col gap-3 border-b border-slate-100 pb-5 dark:border-slate-800 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Status laporan
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <ReportStatusBadge status={state.result.status as ReportStatus} />
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Diperbarui {formatDateTime(state.result.updatedAt)}
                </span>
              </div>
            </div>
            <Link href="/lapor" className="btn-secondary btn-sm">
              Buat laporan baru
            </Link>
          </div>

          <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Tiket</dt>
              <dd className="mt-1 font-mono font-bold text-slate-900 dark:text-slate-100">••••-{state.result.ticketHint}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Sekolah</dt>
              <dd className="mt-1 font-medium text-slate-900 dark:text-slate-100">
                {state.result.schoolName ?? "Tidak disebutkan"}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Jenis perundungan
              </dt>
              <dd className="mt-1 font-medium text-slate-900 dark:text-slate-100">
                {BULLYING_TYPE_LABELS[state.result.type as BullyingType] ?? state.result.type}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Tanggal kejadian
              </dt>
              <dd className="mt-1 font-medium text-slate-900 dark:text-slate-100">
                {formatDate(state.result.incidentDate)}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Dikirim
              </dt>
              <dd className="mt-1 font-medium text-slate-900 dark:text-slate-100">{formatDateTime(state.result.createdAt)}</dd>
            </div>
          </dl>

          <div className="mt-6">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Riwayat status
            </p>
            <ol className="mt-3 space-y-3">
              {state.result.timeline.map((entry, index) => (
                <li key={`${entry.status}-${index}`} className="flex gap-3">
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-100 text-[10px] font-black text-brand-700 dark:bg-brand-950/60 dark:text-brand-300">
                    {index + 1}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {REPORT_STATUS_LABELS[entry.status as ReportStatus] ?? entry.status}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{formatDateTime(entry.createdAt)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="alert-info mt-6">
            Halaman ini hanya menampilkan status umum. Catatan pemeriksaan internal tidak
            ditampilkan untuk melindungi proses penanganan dan privasi pihak terkait.
          </div>
        </div>
      )}
    </div>
  );
}
