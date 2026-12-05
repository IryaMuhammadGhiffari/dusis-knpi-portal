import Link from "next/link";
import { BULLYING_TYPES, BULLYING_TYPE_LABELS } from "@/lib/constants";
import { EmergencyCallout } from "@/components/emergency-callout";
import { PengurusCard } from "@/components/pengurus-card";
import { pengurus } from "@/data/pengurus";

const steps = [
  {
    title: "Ceritakan yang terjadi",
    body: "Isi form singkat. Tanpa perlu membuat akun, dengan identitas yang dirahasiakan.",
    color: "from-brand-500 to-sky-400",
  },
  {
    title: "Tim DUSIS memeriksa",
    body: "Laporan diperiksa secara terbatas oleh Tim DUSIS. Identitas dan kontak tidak ditampilkan ke publik.",
    color: "from-amber-400 to-orange-400",
  },
  {
    title: "Tindak lanjut terkoordinasi",
    body: "Jika diperlukan, laporan dirujuk ke guru BK, wali kelas, orang tua, atau lembaga terkait.",
    color: "from-teal-500 to-emerald-400",
  },
];

const typeStyles: Record<string, { border: string; bg: string; dot: string }> = {
  fisik: { border: "border-t-rose-400", bg: "bg-rose-50", dot: "bg-rose-400" },
  verbal: { border: "border-t-amber-400", bg: "bg-amber-50", dot: "bg-amber-400" },
  pengucilan: { border: "border-t-violet-400", bg: "bg-violet-50", dot: "bg-violet-400" },
  intimidasi: { border: "border-t-orange-400", bg: "bg-orange-50", dot: "bg-orange-400" },
  cyberbullying: { border: "border-t-sky-400", bg: "bg-sky-50", dot: "bg-sky-400" },
  lainnya: { border: "border-t-teal-400", bg: "bg-teal-50", dot: "bg-teal-400" },
};

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-brand-200/60 bg-gradient-to-br from-blue-950 via-blue-800 to-sky-600">
        <div className="float-slow pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
        <div className="float-slow-2 pointer-events-none absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-amber-300/20 blur-3xl" />
        <div className="pointer-events-none absolute left-10 top-1/2 h-24 w-24 rounded-full bg-teal-300/15 blur-xl" />
        <div className="container-page relative grid gap-10 py-14 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <p className="hero-rise inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-50">
              PK KNPI Kecamatan Pasirjambu
            </p>
            <h1 className="hero-rise hero-rise-delay-1 mt-5 text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Berani Melapor,
              <br />
              <span className="text-amber-200">Berani Peduli.</span>
            </h1>
            <p className="hero-rise hero-rise-delay-2 mt-5 max-w-xl text-base leading-relaxed text-brand-50/90 sm:text-lg">
              Wujudkan sekolah aman tanpa bullying. Suaramu penting, keselamatanmu prioritas.
              Laporkan perundungan secara aman, rahasia, dan tanpa akun.
            </p>
            <div className="hero-rise hero-rise-delay-3 mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/lapor"
                className="btn bg-amber-400 px-6 py-3 text-slate-900 shadow-lg shadow-amber-900/20 hover:bg-amber-300"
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
            <p className="hero-rise hero-rise-delay-3 mt-4 text-xs font-medium text-brand-100/90">
              Tanpa akun &middot; Identitas dirahasiakan &middot; Data pelapor dilindungi
            </p>
          </div>

          <div className="hero-rise hero-rise-delay-2 rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm sm:p-7">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-100">
              Komitmen layanan
            </p>
            <div className="mt-4 space-y-4">
              <div className="rounded-2xl bg-white p-4 shadow-sm">
                <p className="text-sm font-bold text-slate-900">Kerahasiaan lebih dulu</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Identitasmu dirahasiakan: hanya Tim DUSIS yang berwenang yang dapat melihatnya.
                  Kontak disimpan terenkripsi.
                </p>
              </div>
              <div className="rounded-2xl bg-white p-4 shadow-sm">
                <p className="text-sm font-bold text-slate-900">Akses berbasis peran</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Panitia kunjungan, PIC sekolah, dan Tim DUSIS memiliki batas akses yang berbeda.
                </p>
              </div>
              <div className="rounded-2xl bg-white p-4 shadow-sm">
                <p className="text-sm font-bold text-slate-900">Bisa dipantau tanpa membuka identitas</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Simpan kode tiket unik untuk melihat progres penanganan kapan saja.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container-page relative z-10 -mt-6">
        <EmergencyCallout />
      </div>

      <section className="section-soft-blue border-b border-blue-100/70">
        <div className="container-page py-14 sm:py-20" data-reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-700">Tentang DUSIS</p>
            <h2 className="section-title mt-2">Satu pintu untuk didengar dan dilindungi.</h2>
            <p className="section-subtitle">
              DUSIS adalah kanal pengaduan perundungan yang dikelola PK KNPI Kecamatan Pasirjambu
              bersama sekolah sasaran. Tujuannya sederhana: memastikan setiap siswa punya jalur aman
              untuk bercerita dan mendapat tindak lanjut.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              { title: "Dengarkan", body: "Setiap laporan diperlakukan serius. Kamu tidak perlu merasa bersalah karena melapor.", accent: "bg-brand-50 text-brand-700 ring-brand-100", top: "from-brand-500 to-sky-400" },
              { title: "Lindungi", body: "Identitas dan kontak pelapor tidak dipublikasikan. Data disimpan terbatas dan terenkripsi.", accent: "bg-teal-50 text-teal-700 ring-teal-100", top: "from-teal-500 to-emerald-400" },
              { title: "Tindak lanjuti", body: "Laporan dipilah, diperiksa, dan dirujuk ke pihak yang tepat sesuai kebutuhan.", accent: "bg-amber-50 text-amber-700 ring-amber-100", top: "from-amber-400 to-orange-400" },
            ].map((item, index) => (
              <div key={item.title} className="card relative overflow-hidden">
                <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${item.top}`} />
                <span className={`mt-1 flex h-10 w-10 items-center justify-center rounded-xl text-sm font-black ring-1 ${item.accent}`}>
                  0{index + 1}
                </span>
                <h3 className="mt-4 text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-amber-100/70 bg-white">
        <div className="container-page py-14 sm:py-20" data-reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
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
            {BULLYING_TYPES.map((type) => {
              const s = typeStyles[type];
              return (
                <div
                  key={type}
                  className={`rounded-2xl border border-slate-200 border-t-4 ${s.border} ${s.bg} px-4 py-4 transition-all duration-200 hover:-translate-y-1 hover:shadow-md`}
                >
                  <div className="flex items-center gap-2">
                    <span className={`h-2.5 w-2.5 rounded-full ${s.dot}`} aria-hidden="true" />
                    <p className="text-sm font-bold text-slate-900">{BULLYING_TYPE_LABELS[type]}</p>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {type === "fisik" && "Dipukul, didorong, ditendang, atau dirusak barangnya."}
                    {type === "verbal" && "Diejek, dihina, dipanggil dengan julukan menyakitkan."}
                    {type === "pengucilan" && "Sengaja dijauhi, tidak diajak, atau dikeluarkan dari kelompok."}
                    {type === "intimidasi" && "Diancam, dipaksa, atau dibuat takut terus-menerus."}
                    {type === "cyberbullying" && "Dihina atau disebarkan di chat, media sosial, atau game."}
                    {type === "lainnya" && "Bentuk lain yang membuatmu tidak aman atau tidak nyaman."}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="kerahasiaan" className="section-soft-teal border-b border-teal-100/70">
        <div className="container-page py-14 sm:py-20" data-reveal>
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="card">
              <p className="text-xs font-bold uppercase tracking-wider text-teal-700">
                Kerahasiaan data
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
                Kamu tetap punya kendali atas ceritamu.
              </h2>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-slate-700">
                {[
                  "Identitasmu dirahasiakan: hanya Tim DUSIS yang berwenang yang dapat melihatnya.",
                  "Kontak dienkripsi dan hanya dapat dibuka oleh Tim DUSIS yang berwenang.",
                  "PIC sekolah hanya melihat laporan untuk sekolahnya sendiri, tanpa data kontak pelapor.",
                  "Rekap dan ekspor laporan hanya memuat data agregat, bukan identitas siswa.",
                  "Kode tiket disimpan dalam bentuk hash, sehingga tidak bisa dibaca dari database.",
                  "Akses dashboard dibatasi login, peran, sesi kedaluwarsa, dan proteksi CSRF.",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-[11px] font-black text-emerald-700">
                      &#10003;
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div id="batasan" className="card">
              <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
                Batasan layanan
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
                DUSIS membantu, bukan menggantikan layanan darurat.
              </h2>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-slate-700">
                {[
                  "DUSIS bukan layanan darurat. Jika ada ancaman langsung, hubungi 112 atau pihak berwenang.",
                  "DUSIS bukan pengganti pendampingan psikologis, hukum, atau medis profesional.",
                  "Laporan ditindaklanjuti pada hari kerja sesuai kapasitas Tim DUSIS dan sekolah.",
                  "Laporan tanpa informasi yang cukup dapat memerlukan klarifikasi tambahan.",
                  "Pelapor yang memberikan kontak akan dihubungi secara terbatas untuk tindak lanjut.",
                  "Dalam situasi berisiko tinggi, tim dapat melibatkan orang tua, guru BK, atau lembaga terkait.",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-100 text-[11px] font-black text-amber-800">
                      !
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section-soft-amber border-b border-amber-100/70">
        <div className="container-page py-14 sm:py-20" data-reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-700">
              Cara melapor
            </p>
            <h2 className="section-title mt-2">Tiga langkah, tanpa ribet.</h2>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {steps.map((step, index) => (
              <div key={step.title} className="card relative overflow-hidden">
                <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${step.color}`} />
                <span className="mt-1 inline-flex rounded-full bg-brand-600 px-3 py-1 text-xs font-black text-white">
                  Langkah {index + 1}
                </span>
                <h3 className="mt-4 text-lg font-bold text-slate-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.body}</p>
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

      <section className="section-soft-blue">
        <div className="container-page py-14 sm:py-20" data-reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-700">
              Tim Penyelenggara
            </p>
            <h2 className="section-title mt-2">Bersama menjaga ruang aman bagi pelajar.</h2>
            <p className="section-subtitle">
              Program DUSIS &amp; KNPI Goes to School Pasirjambu diselenggarakan oleh pengurus KNPI
              yang berkomitmen mendorong lingkungan sekolah yang aman dan bebas perundungan.
            </p>
          <p className="mt-4 inline-flex items-center gap-3 text-base font-bold tracking-wide text-brand-700 sm:text-lg">
            <span className="h-0.5 w-8 rounded-full bg-amber-400" aria-hidden="true" />
            <span className="whitespace-nowrap">Bergerak, Berdampak Bersama</span>
          </p>
          </div>
          <div className="mx-auto mt-8 grid max-w-[560px] grid-cols-1 gap-6 sm:grid-cols-2">
            {pengurus.map((person) => (
              <PengurusCard key={person.role} person={person} />
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-14 sm:py-20" data-reveal>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-950 via-blue-900 to-brand-800 px-6 py-10 sm:px-10 sm:py-12">
          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-amber-300/15 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-10 left-10 h-40 w-40 rounded-full bg-teal-300/10 blur-2xl" />
          <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-200">
                Untuk sekolah &amp; panitia
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Kelola 22 sekolah sasaran dalam satu dashboard.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-200">
                Pantau status kunjungan, tautan QR per sekolah, laporan aduan, dan rekap evaluasi
                tanpa membuka identitas siswa.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/masuk" className="btn bg-white px-5 py-3 text-slate-900 hover:bg-slate-100">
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
