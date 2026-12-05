import type { Metadata } from "next";
import Link from "next/link";
import { BULLYING_TYPES, BULLYING_TYPE_LABELS } from "@/lib/constants";
import { EmergencyCallout } from "@/components/emergency-callout";

export const metadata: Metadata = {
  title: "Edukasi Anti-Bullying",
  description:
    "Materi singkat mengenali perundungan, cara membantu teman, dan langkah aman melapor melalui DUSIS.",
};

const victimSteps = [
  "Jangan menghadapi pelaku sendirian. Cari orang dewasa yang kamu percaya.",
  "Simpan bukti jika perundungan terjadi secara daring: tangkapan layar, tanggal, dan nama akun.",
  "Tulis apa yang terjadi dengan bahasa sendiri. Kamu tidak perlu membuktikan semuanya sendiri.",
  "Lapor melalui DUSIS, guru BK, wali kelas, atau orang tua. Identitasmu akan dirahasiakan.",
  "Jaga jarak aman dan hindari membalas dengan kekerasan atau ancaman.",
];

const witnessSteps = [
  "Jangan tertawa dan jangan menyebarkan video atau foto ke media sosial atau grup chat. Jika perlu bukti, simpan rekaman atau tangkapan layar dengan aman, tanpa membahayakan dirimu. Serahkan hanya lewat form laporan, guru BK, atau orang dewasa tepercaya. Diam bisa memperkuat pelaku.",
  "Dekati korban setelah situasi aman dan tanyakan apakah ia butuh bantuan.",
  "Laporkan apa yang kamu lihat kepada guru, BK, atau melalui DUSIS.",
  "Dukung korban dengan tetap berteman dan tidak menyalahkannya.",
  "Jangan sebar identitas korban atau detail kejadian di media sosial.",
];

export default function EdukasiPage() {
  return (
    <div className="container-page py-8 sm:py-12">
      <div className="mx-auto max-w-4xl">
        <nav className="text-xs text-slate-500 dark:text-slate-400" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-brand-700 dark:hover:text-brand-300">
            Beranda
          </Link>
          <span className="mx-2">/</span>
          <span className="font-semibold text-slate-700 dark:text-slate-200">Edukasi</span>
        </nav>

        <div className="mt-4 rounded-3xl bg-gradient-to-br from-brand-900 to-brand-600 p-6 text-white sm:p-10">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-100">
            Materi singkat anti-bullying
          </p>
          <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
            Sekolah aman dimulai dari hal kecil yang kita lakukan.
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-brand-50/90 sm:text-base">
            Perundungan bukan sekadar bercanda. Jika dilakukan berulang, menyakiti, dan membuat
            seseorang merasa tidak aman, itu perlu dihentikan. Kamu bisa menjadi bagian dari
            perubahan.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href="/lapor" className="btn bg-white text-brand-800 shadow-sm hover:bg-brand-50 dark:bg-brand-600 dark:text-white dark:hover:bg-brand-500">
              Lapor perundungan
            </Link>
            <Link
              href="/kuesioner"
              className="btn border border-white/30 bg-white/10 text-white hover:bg-white/20"
            >
              Isi kuesioner evaluasi
            </Link>
          </div>
        </div>

        <section className="mt-10">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Apa yang dimaksud perundungan?
          </h2>
          <div className="mt-4 card">
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
              Perundungan (bullying) adalah perilaku yang disengaja untuk menyakiti, merendahkan,
              atau mengintimidasi orang lain, biasanya terjadi berulang dan melibatkan
              ketidakseimbangan kekuatan. Bisa berupa kekerasan fisik, kata-kata, pengucilan
              sosial, ancaman, atau tindakan di dunia digital.
            </p>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {BULLYING_TYPES.map((type) => (
                <div
                  key={type}
                  className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-3 text-sm font-medium text-slate-700 dark:text-slate-200"
                >
                  {BULLYING_TYPE_LABELS[type]}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-10 grid gap-5 lg:grid-cols-2">
          <div className="card">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-700 dark:text-brand-300">
              Jika kamu menjadi korban
            </p>
            <h2 className="mt-2 text-xl font-bold text-slate-900 dark:text-slate-100">Kamu tidak salah.</h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
              {victimSteps.map((step) => (
                <li key={step} className="flex gap-3">
                  <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-brand-500" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-700 dark:text-brand-300">
              Jika kamu menjadi saksi
            </p>
            <h2 className="mt-2 text-xl font-bold text-slate-900 dark:text-slate-100">Bystander bisa jadi pembela.</h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
              {witnessSteps.map((step) => (
                <li key={step} className="flex gap-3">
                  <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-brand-500" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mt-10 card">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-700 dark:text-brand-300">
            Aman di dunia digital
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Jaga jejak digitalmu dan orang lain.
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              "Jangan menyebarkan foto, video, atau tangkapan layar yang mempermalukan orang lain.",
              "Blokir dan laporkan akun yang mengancam atau melecehkan.",
              "Simpan bukti sebelum memblokir agar proses tindak lanjut lebih mudah.",
              "Ceritakan kepada orang dewasa jika merasa takut atau terus diteror.",
            ].map((item) => (
              <div key={item} className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-3.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                {item}
              </div>
            ))}
          </div>
        </section>

        <div className="mt-10">
          <EmergencyCallout />
        </div>

        <section className="mt-10 rounded-3xl border border-brand-200 bg-brand-50 p-6 sm:p-8 dark:border-brand-900/60 dark:bg-brand-950/40">
          <h2 className="text-2xl font-bold tracking-tight text-brand-950 dark:text-brand-50">
            Sudah ikut sosialisasi? Bantu kami mengevaluasi.
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-brand-900/80 dark:text-brand-100/80">
            Kuesioner singkat ini membantu PK KNPI dan sekolah mengukur pemahaman siswa setelah
            sosialisasi. Jawaban dikumpulkan sebagai data agregat tanpa identitas.
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <Link href="/kuesioner" className="btn-primary">
              Isi kuesioner evaluasi
            </Link>
            <Link href="/lapor" className="btn-secondary">
              Laporkan perundungan
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
