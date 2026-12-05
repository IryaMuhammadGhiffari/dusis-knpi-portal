import Link from "next/link";
import { BULLYING_TYPES, BULLYING_TYPE_LABELS } from "@/lib/constants";
import { EmergencyCallout } from "@/components/emergency-callout";

const steps = [
  {
    title: "Ceritakan yang terjadi",
    body: "Isi form singkat. Tanpa perlu membuat akun, dengan identitas yang dirahasiakan.",
  },
  {
    title: "Tim DUSIS memeriksa",
    body: "Laporan diperiksa secara terbatas oleh Tim DUSIS. Identitas dan kontak tidak ditampilkan ke publik.",
  },
  {
    title: "Tindak lanjut terkoordinasi",
    body: "Jika diperlukan, laporan dirujuk ke guru BK, wali kelas, orang tua, atau lembaga terkait.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-slate-200 dark:border-slate-700 bg-gradient-to-br from-blue-950 via-blue-800 to-blue-600">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
        <div className="absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-brand-300/20 blur-3xl" />
        <div className="container-page relative grid gap-10 py-14 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-50">
              PK KNPI Kecamatan Pasirjambu
            </p>
            <h1 className="mt-5 text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Berani Melapor,
              <br />
              Berani Peduli.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-brand-50/90 sm:text-lg">
              Wujudkan sekolah aman tanpa bullying. Suaramu penting, keselamatanmu prioritas.
              Laporkan perundungan secara aman, rahasia, dan tanpa akun.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/lapor"
                className="btn bg-white px-5 py-3 text-brand-800 shadow-lg shadow-brand-950/20 hover:bg-brand-50 dark:bg-brand-600 dark:text-white dark:hover:bg-brand-500"
              >
                Lapor Sekarang
              </Link>
              <Link
                href="/lacak"
                className="btn border border-white/30 bg-white/10 px-5 py-3 text-white hover:bg-white/20"
              >
                Lacak Tiket
              </Link>
            </div>
            <p className="mt-4 text-xs font-medium text-brand-100/80">
              Tanpa akun &middot; Identitas dirahasiakan &middot; Data pelapor dilindungi
            </p>
          </div>

          <div className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm sm:p-7">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-100">
              Komitmen layanan
            </p>
            <div className="mt-4 space-y-4">
              <div className="rounded-2xl bg-white dark:bg-slate-900 p-4">
                <p className="text-sm font-bold text-slate-900 dark:text-slate-100">Kerahasiaan lebih dulu</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  Identitasmu dirahasiakan: hanya Tim DUSIS yang berwenang yang dapat melihatnya.
                  Kontak disimpan terenkripsi.
                </p>
              </div>
              <div className="rounded-2xl bg-white dark:bg-slate-900 p-4">
                <p className="text-sm font-bold text-slate-900 dark:text-slate-100">Akses berbasis peran</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  Panitia kunjungan, PIC sekolah, dan Tim DUSIS memiliki batas akses yang berbeda.
                </p>
              </div>
              <div className="rounded-2xl bg-white dark:bg-slate-900 p-4">
                <p className="text-sm font-bold text-slate-900 dark:text-slate-100">Bisa dipantau tanpa membuka identitas</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  Simpan kode tiket unik untuk melihat progres penanganan kapan saja.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container-page -mt-6 relative z-10">
        <EmergencyCallout />
      </div>

      <section className="container-page py-14 sm:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-700 dark:text-brand-300">Tentang DUSIS</p>
          <h2 className="section-title mt-2">Satu pintu untuk didengar dan dilindungi.</h2>
          <p className="section-subtitle">
            DUSIS adalah kanal pengaduan perundungan yang dikelola PK KNPI Kecamatan Pasirjambu
            bersama sekolah sasaran. Tujuannya sederhana: memastikan setiap siswa punya jalur aman
            untuk bercerita dan mendapat tindak lanjut.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            {
              title: "Dengarkan",
              body: "Setiap laporan diperlakukan serius. Kamu tidak perlu merasa bersalah karena melapor.",
            },
            {
              title: "Lindungi",
              body: "Identitas dan kontak pelapor tidak dipublikasikan. Data disimpan terbatas dan terenkripsi.",
            },
            {
              title: "Tindak lanjuti",
              body: "Laporan dipilah, diperiksa, dan dirujuk ke pihak yang tepat sesuai kebutuhan.",
            },
          ].map((item, index) => (
            <div key={item.title} className="card">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-sm font-black text-brand-700 dark:bg-brand-950/60 dark:text-brand-300">
                0{index + 1}
              </span>
              <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-slate-100">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
        <div className="container-page py-14 sm:py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-700 dark:text-brand-300">
                Jenis perundungan
              </p>
              <h2 className="section-title mt-2">Kenali bentuknya, jangan diamkan.</h2>
              <p className="section-subtitle">
                Perundungan bisa terjadi di kelas, kantin, lapangan, media sosial, atau di luar
                sekolah. Semua bentuk layak dilaporkan.
              </p>
            </div>
            <Link href="/lapor" className="btn-secondary shrink-0">
              Mulai lapor
            </Link>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {BULLYING_TYPES.map((type) => (
              <div
                key={type}
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 transition hover:border-brand-200 hover:bg-brand-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-brand-700 dark:hover:bg-slate-700"
              >
                <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{BULLYING_TYPE_LABELS[type]}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {type === "fisik" && "Dipukul, didorong, ditendang, atau dirusak barangnya."}
                  {type === "verbal" && "Diejek, dihina, dipanggil dengan julukan menyakitkan."}
                  {type === "pengucilan" && "Sengaja dijauhi, tidak diajak, atau dikeluarkan dari kelompok."}
                  {type === "intimidasi" && "Diancam, dipaksa, atau dibuat takut terus-menerus."}
                  {type === "cyberbullying" && "Dihina atau disebarkan di chat, media sosial, atau game."}
                  {type === "lainnya" && "Bentuk lain yang membuatmu tidak aman atau tidak nyaman."}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="kerahasiaan" className="container-page py-14 sm:py-20">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="card">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-700 dark:text-brand-300">
              Kerahasiaan data
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Kamu tetap punya kendali atas ceritamu.
            </h2>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
              {[
                "Identitasmu dirahasiakan: hanya Tim DUSIS yang berwenang yang dapat melihatnya.",
                "Kontak dienkripsi dan hanya dapat dibuka oleh Tim DUSIS yang berwenang.",
                "PIC sekolah hanya melihat laporan untuk sekolahnya sendiri, tanpa data kontak pelapor.",
                "Rekap dan ekspor laporan hanya memuat data agregat, bukan identitas siswa.",
                "Kode tiket disimpan dalam bentuk hash, sehingga tidak bisa dibaca dari database.",
                "Akses dashboard dibatasi login, peran, sesi kedaluwarsa, dan proteksi CSRF.",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-[11px] font-black text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div id="batasan" className="card">
            <p className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
              Batasan layanan
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              DUSIS membantu, bukan menggantikan layanan darurat.
            </h2>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
              {[
                "DUSIS bukan layanan darurat. Jika ada ancaman langsung, hubungi 112 atau pihak berwenang.",
                "DUSIS bukan pengganti pendampingan psikologis, hukum, atau medis profesional.",
                "Laporan ditindaklanjuti pada hari kerja sesuai kapasitas Tim DUSIS dan sekolah.",
                "Laporan tanpa informasi yang cukup dapat memerlukan klarifikasi tambahan.",
                "Pelapor yang memberikan kontak akan dihubungi secara terbatas untuk tindak lanjut.",
                "Dalam situasi berisiko tinggi, tim dapat melibatkan orang tua, guru BK, atau lembaga terkait.",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-100 text-[11px] font-black text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                    !
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
        <div className="container-page py-14 sm:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-700 dark:text-brand-300">
              Cara melapor
            </p>
            <h2 className="section-title mt-2">Tiga langkah, tanpa ribet.</h2>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {steps.map((step, index) => (
              <div key={step.title} className="relative rounded-2xl border border-slate-200 dark:border-slate-700 p-5">
                <span className="absolute -top-3 left-5 rounded-full bg-brand-600 px-3 py-1 text-xs font-black text-white">
                  Langkah {index + 1}
                </span>
                <h3 className="mt-3 text-lg font-bold text-slate-900 dark:text-slate-100">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{step.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/lapor" className="btn-primary px-5 py-3">
              Isi form pengaduan
            </Link>
            <Link href="/edukasi" className="btn-secondary px-5 py-3">
              Baca materi edukasi
            </Link>
          </div>
        </div>
      </section>

      <section className="container-page py-14 sm:py-20">
        <div className="rounded-3xl bg-blue-950 px-6 py-10 sm:px-10 sm:py-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-300">
                Untuk sekolah &amp; panitia
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Kelola 22 sekolah sasaran dalam satu dashboard.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Pantau status kunjungan, tautan QR per sekolah, laporan aduan, dan rekap evaluasi
                tanpa membuka identitas siswa.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/masuk" className="btn bg-white px-5 py-3 text-slate-900 hover:bg-slate-100 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200">
                Masuk dashboard
              </Link>
              <Link
                href="/kuesioner"
                className="btn border border-white/20 bg-white/5 px-5 py-3 text-white hover:bg-white/10"
              >
                Isi kuesioner
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
