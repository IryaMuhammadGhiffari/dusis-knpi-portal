import type { Metadata } from "next";
import Link from "next/link";
import { BULLYING_TYPES, BULLYING_TYPE_LABELS } from "@/lib/constants";
import { EmergencyCallout } from "@/components/emergency-callout";
import { SloganBanner } from "@/components/slogan-banner";

export const metadata: Metadata = {
  title: "Edukasi Anti-Bullying",
  description:
    "Materi singkat mengenali perundungan, cara membantu teman, dan langkah aman melapor melalui DUSIS.",
  alternates: { canonical: "/edukasi" },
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
        <nav className="text-xs text-slate-500" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-brand-700">
            Beranda
          </Link>
          <span className="mx-2">/</span>
          <span className="font-semibold text-slate-700">Edukasi</span>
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
            <Link href="/lapor" className="btn bg-white text-brand-800 shadow-sm hover:bg-brand-50">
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

        <SloganBanner />

        <section className="mt-10" data-reveal>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Apa yang dimaksud perundungan?
          </h2>
          <div className="mt-4 card">
            <p className="text-sm leading-relaxed text-slate-700">
              Perundungan (bullying) adalah perilaku yang disengaja untuk menyakiti, merendahkan,
              atau mengintimidasi orang lain, biasanya terjadi berulang dan melibatkan
              ketidakseimbangan kekuatan. Bisa berupa kekerasan fisik, kata-kata, pengucilan
              sosial, ancaman, atau tindakan di dunia digital.
            </p>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {BULLYING_TYPES.map((type) => (
                <div
                  key={type}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm font-medium text-slate-700"
                >
                  {BULLYING_TYPE_LABELS[type]}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-10 grid gap-5 lg:grid-cols-2" data-reveal>
          <div className="card">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-700">
              Jika kamu menjadi korban
            </p>
            <h2 className="mt-2 text-xl font-bold text-slate-900">Kamu tidak salah.</h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-700">
              {victimSteps.map((step) => (
                <li key={step} className="flex gap-3">
                  <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-brand-500" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-700">
              Jika kamu menjadi saksi
            </p>
            <h2 className="mt-2 text-xl font-bold text-slate-900">Bystander bisa jadi pembela.</h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-700">
              {witnessSteps.map((step) => (
                <li key={step} className="flex gap-3">
                  <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-brand-500" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mt-10 card" data-reveal>
          <p className="text-xs font-bold uppercase tracking-wider text-brand-700">
            Aman di dunia digital
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            Jaga jejak digitalmu dan orang lain.
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              "Jangan menyebarkan foto, video, atau tangkapan layar yang mempermalukan orang lain.",
              "Blokir dan laporkan akun yang mengancam atau melecehkan.",
              "Simpan bukti sebelum memblokir agar proses tindak lanjut lebih mudah.",
              "Ceritakan kepada orang dewasa jika merasa takut atau terus diteror.",
            ].map((item) => (
              <div key={item} className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm leading-relaxed text-slate-700">
                {item}
              </div>
            ))}
          </div>
        </section>

        <div className="mt-10">
          <EmergencyCallout />
        </div>

        <section className="mt-10 rounded-3xl border border-brand-200 bg-gradient-to-br from-brand-50 via-white to-amber-50 p-6 sm:p-8" data-reveal>
          <h2 className="text-2xl font-bold tracking-tight text-brand-950">
            Sudah ikut sosialisasi? Bantu kami mengevaluasi.
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-brand-900/80">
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
