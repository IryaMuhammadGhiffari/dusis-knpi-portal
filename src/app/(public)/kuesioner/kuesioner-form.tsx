"use client";

import Link from "next/link";
import { useActionState } from "react";
import { submitQuestionnaireAction, type QuestionnaireState } from "@/actions/questionnaire";
import { QUESTIONNAIRE_ITEMS } from "@/lib/constants";

type SchoolOption = { id: number; name: string; slug: string; level: string };

const initialState: QuestionnaireState = {};

const scale = [
  { value: 1, label: "Sangat tidak setuju" },
  { value: 2, label: "Tidak setuju" },
  { value: 3, label: "Cukup" },
  { value: 4, label: "Setuju" },
  { value: 5, label: "Sangat setuju" },
];

export function KuesionerForm({
  schools,
  preselectedSlug,
}: {
  schools: SchoolOption[];
  preselectedSlug?: string;
}) {
  const [state, formAction, pending] = useActionState(submitQuestionnaireAction, initialState);

  if (state.ok) {
    return (
      <div className="card border-emerald-200 bg-emerald-50/60">
        <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
          Kuesioner terkirim
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
          Terima kasih sudah berpartisipasi.
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">
          Jawabanmu membantu sekolah dan PK KNPI mengevaluasi sosialisasi. Data disimpan sebagai
          agregat dan tidak menampilkan identitasmu.
        </p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <Link href="/edukasi" className="btn-primary">
            Baca materi edukasi
          </Link>
          <Link href="/" className="btn-secondary">
            Kembali ke beranda
          </Link>
        </div>
      </div>
    );
  }

  const errors = state.errors ?? {};

  return (
    <form action={formAction} className="space-y-6">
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
          <p className="text-xs font-bold uppercase tracking-wider text-brand-700">
            Data responden
          </p>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900">
            Tanpa nama, hanya konteks sekolah.
          </h2>
        </div>

        <div>
          <label className="label" htmlFor="school_slug">
            Asal sekolah
          </label>
          <select
            id="school_slug"
            name="school_slug"
            className="select"
            defaultValue={preselectedSlug ?? ""}
            required
          >
            <option value="">Pilih sekolah</option>
            {schools.map((school) => (
              <option key={school.id} value={school.slug}>
                {school.name} ({school.level})
              </option>
            ))}
          </select>
          {errors.school_slug && <p className="field-error">{errors.school_slug}</p>}
        </div>

        <div>
          <label className="label" htmlFor="grade">
            Kelas (opsional)
          </label>
          <input
            id="grade"
            name="grade"
            className="input"
            maxLength={30}
            placeholder="Contoh: 8A / XI IPA 2"
          />
        </div>
      </div>

      <div className="card space-y-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-brand-700">
            Evaluasi pemahaman
          </p>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900">
            Pilih jawaban yang paling sesuai.
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Skala 1 = sangat tidak setuju, 5 = sangat setuju.
          </p>
        </div>

        {QUESTIONNAIRE_ITEMS.map((item, index) => (
          <fieldset key={item.key} className="border-t border-slate-100 pt-5 first:border-t-0 first:pt-0">
            <legend className="text-sm font-semibold leading-relaxed text-slate-800">
              {index + 1}. {item.label}
            </legend>
            <div className="mt-3 grid gap-2 sm:grid-cols-5">
              {scale.map((option) => (
                <label
                  key={option.value}
                  className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-xs transition hover:border-brand-300 hover:bg-brand-50/50 has-[:checked]:border-brand-500 has-[:checked]:bg-brand-50 sm:flex-col sm:gap-1 sm:py-3 sm:text-center"
                >
                  <input
                    type="radio"
                    name={item.key}
                    value={option.value}
                    required
                    className="h-4 w-4 border-slate-300 text-brand-600 focus:ring-brand-500"
                  />
                  <span>
                    <span className="block font-black text-slate-900">{option.value}</span>
                    <span className="block text-[10px] leading-tight text-slate-500">
                      {option.label}
                    </span>
                  </span>
                </label>
              ))}
            </div>
            {errors[item.key] && <p className="field-error">{errors[item.key]}</p>}
          </fieldset>
        ))}

        <div className="border-t border-slate-100 pt-5">
          <label className="label" htmlFor="feedback">
            Masukan untuk sosialisasi (opsional)
          </label>
          <textarea
            id="feedback"
            name="feedback"
            className="textarea min-h-[90px]"
            maxLength={500}
            placeholder="Apa yang paling bermanfaat? Apa yang bisa diperbaiki?"
          />
        </div>
      </div>

      <div className="alert-info">
        Kuesioner ini tidak meminta nama atau kontak. Hasil hanya digunakan untuk evaluasi program
        dan dilaporkan dalam bentuk agregat.
      </div>

      <button type="submit" className="btn-primary px-5 py-3" disabled={pending}>
        {pending ? "Mengirim..." : "Kirim kuesioner"}
      </button>
    </form>
  );
}
