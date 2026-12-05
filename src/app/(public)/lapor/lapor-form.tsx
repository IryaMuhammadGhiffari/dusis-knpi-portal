"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { submitReportAction, type SubmitReportState } from "@/actions/reports";
import { BULLYING_TYPES, BULLYING_TYPE_LABELS } from "@/lib/constants";
import { CopyButton } from "@/components/copy-button";
import { EmergencyCallout } from "@/components/emergency-callout";

type SchoolOption = {
  id: number;
  name: string;
  slug: string;
  level: string;
};

const initialState: SubmitReportState = {};

export function LaporForm({
  schools,
  preselectedSlug,
}: {
  schools: SchoolOption[];
  preselectedSlug?: string;
}) {
  const [state, formAction, pending] = useActionState(submitReportAction, initialState);
  const [descriptionLength, setDescriptionLength] = useState(0);

  if (state.ok && state.ticket) {
    return (
      <div className="card border-emerald-200 bg-emerald-50/60 dark:border-emerald-900 dark:bg-emerald-950/30">
        <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
          Laporan berhasil dikirim
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Simpan kode tiket ini.
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
          Gunakan kode unik di bawah untuk memantau status penanganan. Demi privasi, kode ini
          hanya ditampilkan satu kali dan tidak bisa dipulihkan jika hilang.
        </p>

        <div className="mt-5 rounded-2xl border border-emerald-200 bg-white dark:bg-slate-900 p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Kode tiket laporan
          </p>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-2xl font-black tracking-widest text-brand-800 dark:text-brand-200 sm:text-3xl">
              {state.ticket}
            </p>
            <CopyButton value={state.ticket} label="Salin kode" copiedLabel="Kode tersalin" />
          </div>
        </div>

        <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 dark:bg-amber-950/30 px-4 py-3 text-xs leading-relaxed text-amber-900 dark:text-amber-200">
          <strong>Penting:</strong> tulis atau screenshot kode ini sekarang. Jangan bagikan kode
          tiket kepada orang lain yang tidak kamu percaya.
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link href={`/lacak?tiket=${encodeURIComponent(state.ticket)}`} className="btn-primary">
            Lacak status laporan
          </Link>
          <Link href="/lapor" className="btn-secondary">
            Kirim laporan lain
          </Link>
          <Link href="/edukasi" className="btn-ghost">
            Baca materi edukasi
          </Link>
        </div>
      </div>
    );
  }

  const errors = state.errors ?? {};
  const selectedSchool = schools.find((school) => school.slug === preselectedSlug);

  return (
    <form action={formAction} className="space-y-6" noValidate>
      {state.error && <div className="alert-error">{state.error}</div>}
      {errors.form && <div className="alert-error">{errors.form}</div>}

      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="card space-y-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-brand-700 dark:text-brand-300">
            Identitas &amp; sekolah
          </p>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Identitasmu dirahasiakan.
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            Nama dan kontak wajib diisi agar Tim DUSIS dapat menindaklanjuti laporan. Data ini
            tidak ditampilkan ke publik dan tidak dapat diakses PIC sekolah.
          </p>
        </div>

        {selectedSchool && (
          <div className="alert-info">
            Laporan ini terhubung dengan <strong>{selectedSchool.name}</strong>. Kamu tetap bisa
            mengganti sekolah pada pilihan di bawah.
          </div>
        )}

        <div>
          <label className="label" htmlFor="school_slug">
            Asal sekolah
          </label>
          <select
            id="school_slug"
            name="school_slug"
            className="select"
            defaultValue={preselectedSlug ?? ""}
          >
            <option value="">Tidak yakin / tidak ingin menyebutkan</option>
            {schools.map((school) => (
              <option key={school.id} value={school.slug}>
                {school.name} ({school.level})
              </option>
            ))}
          </select>
          {errors.school_slug && <p className="field-error">{errors.school_slug}</p>}
          <p className="field-hint">
            Membantu tim mengarahkan laporan ke PIC sekolah yang tepat.
          </p>
        </div>

        <div>
          <label className="label" htmlFor="reporter_name">
            Nama pelapor
          </label>
          <input
            id="reporter_name"
            name="reporter_name"
            className="input"
            maxLength={100}
            required
            placeholder="Nama lengkap atau inisial"
            autoComplete="name"
          />
          {errors.reporter_name && <p className="field-error">{errors.reporter_name}</p>}
        </div>

        <div>
          <label className="label" htmlFor="contact">
            Kontak (WhatsApp atau email)
          </label>
          <input
            id="contact"
            name="contact"
            className="input"
            maxLength={150}
            required
            placeholder="Nomor WhatsApp atau email yang bisa dihubungi"
            autoComplete="off"
          />
          {errors.contact && <p className="field-error">{errors.contact}</p>}
          <p className="field-hint">
            Disimpan terenkripsi. Hanya Tim DUSIS berwenang yang dapat membukanya.
          </p>
        </div>
      </div>

      <div className="card space-y-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-brand-700 dark:text-brand-300">
            Detail kejadian
          </p>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Ceritakan secukupnya. Tidak perlu sempurna.
          </h2>
        </div>

        <fieldset>
          <legend className="label">Jenis perundungan</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {BULLYING_TYPES.map((type) => (
              <label
                key={type}
                className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm transition hover:border-brand-300 hover:bg-brand-50/50 has-[:checked]:border-brand-500 has-[:checked]:bg-brand-50 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-brand-600 dark:hover:bg-slate-800 dark:has-[:checked]:border-brand-500 dark:has-[:checked]:bg-brand-950/50"
              >
                <input
                  type="radio"
                  name="bullying_type"
                  value={type}
                  className="h-4 w-4 border-slate-300 dark:border-slate-600 text-brand-600 focus:ring-brand-500"
                />
                <span className="font-medium text-slate-700 dark:text-slate-200">{BULLYING_TYPE_LABELS[type]}</span>
              </label>
            ))}
          </div>
          {errors.bullying_type && <p className="field-error">{errors.bullying_type}</p>}
        </fieldset>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="incident_date">
              Tanggal kejadian (opsional)
            </label>
            <input id="incident_date" name="incident_date" type="date" className="input" />
            {errors.incident_date && <p className="field-error">{errors.incident_date}</p>}
          </div>
          <div>
            <label className="label" htmlFor="incident_time">
              Perkiraan waktu (opsional)
            </label>
            <input id="incident_time" name="incident_time" type="time" className="input" />
            {errors.incident_time && <p className="field-error">{errors.incident_time}</p>}
          </div>
        </div>

        <div>
          <label className="label" htmlFor="location">
            Lokasi kejadian (opsional)
          </label>
          <input
            id="location"
            name="location"
            className="input"
            maxLength={150}
            placeholder="Contoh: koridor kelas 8, kantin, grup chat kelas"
          />
          {errors.location && <p className="field-error">{errors.location}</p>}
        </div>

        <div>
          <label className="label" htmlFor="description">
            Uraian singkat
          </label>
          <textarea
            id="description"
            name="description"
            className="textarea"
            maxLength={2000}
            minLength={15}
            required
            onChange={(event) => setDescriptionLength(event.target.value.length)}
            placeholder="Apa yang terjadi, siapa yang terlibat (boleh inisial), dan bagaimana dampaknya padamu atau temanmu."
          />
          <div className="flex items-center justify-between">
            {errors.description ? (
              <p className="field-error">{errors.description}</p>
            ) : (
              <p className="field-hint">Minimal 15 karakter. Hindari menulis data yang tidak perlu.</p>
            )}
            <p className="field-hint">{descriptionLength}/2000</p>
          </div>
        </div>

        <div>
          <label className="label" htmlFor="evidence_note">
            Bukti yang kamu miliki (opsional, misalnya tangkapan layar atau rekaman)
          </label>
          <textarea
            id="evidence_note"
            name="evidence_note"
            className="textarea min-h-[90px]"
            maxLength={500}
            placeholder="Contoh: saya punya tangkapan layar chat; ada rekaman dari teman. Jangan kirim file di sini."
          />
          <p className="field-hint">
            Tulis jenis bukti yang kamu miliki. Simpan bukti dengan aman dan serahkan hanya lewat
            guru BK atau saat dihubungi Tim DUSIS melalui kontakmu.
          </p>
        </div>

        <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-4">
          <input
            type="checkbox"
            name="consent"
            required
            className="mt-0.5 h-4 w-4 rounded border-slate-300 dark:border-slate-600 text-brand-600 focus:ring-brand-500"
          />
          <span className="text-xs leading-relaxed text-slate-700 dark:text-slate-200">
            Saya memahami bahwa laporan ini akan diperiksa secara terbatas oleh Tim DUSIS, dapat
            dirujuk ke pihak sekolah atau lembaga terkait, dan bukan merupakan layanan darurat.
          </span>
        </label>
        {errors.consent && <p className="field-error">{errors.consent}</p>}
      </div>

      <EmergencyCallout />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button type="submit" className="btn-primary px-5 py-3" disabled={pending}>
          {pending ? "Mengirim laporan..." : "Kirim laporan dengan aman"}
        </button>
        <Link href="/lacak" className="btn-secondary">
          Sudah punya tiket? Lacak di sini
        </Link>
      </div>
      <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
        Dengan mengirim laporan, kamu membantu menciptakan sekolah yang lebih aman. Kamu tidak
        sendirian.
      </p>
    </form>
  );
}
