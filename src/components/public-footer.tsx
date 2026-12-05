import Link from "next/link";

export function PublicFooter() {
  return (
    <footer className="mt-16 border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
      <div className="container-page grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-sm font-black tracking-tight text-slate-900 dark:text-slate-100">DUSIS &amp; KNPI Pasirjambu Goes to School</p>
          <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            Program PK KNPI Kecamatan Pasirjambu untuk mendukung sekolah aman, bebas perundungan,
            dan ramah bagi semua siswa.
          </p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Layanan</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
            <li>
              <Link className="hover:text-brand-700 dark:hover:text-brand-300" href="/lapor">
                Form pengaduan DUSIS
              </Link>
            </li>
            <li>
              <Link className="hover:text-brand-700 dark:hover:text-brand-300" href="/lacak">
                Lacak status tiket
              </Link>
            </li>
            <li>
              <Link className="hover:text-brand-700 dark:hover:text-brand-300" href="/edukasi">
                Edukasi anti-bullying
              </Link>
            </li>
            <li>
              <Link className="hover:text-brand-700 dark:hover:text-brand-300" href="/kuesioner">
                Kuesioner evaluasi
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Panitia</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
            <li>
              <Link className="hover:text-brand-700 dark:hover:text-brand-300" href="/masuk">
                Masuk dashboard
              </Link>
            </li>
            <li>
              <Link className="hover:text-brand-700 dark:hover:text-brand-300" href="/#kerahasiaan">
                Kebijakan privasi
              </Link>
            </li>
            <li>
              <Link className="hover:text-brand-700 dark:hover:text-brand-300" href="/#batasan">
                Batasan layanan
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Darurat</p>
          <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 dark:bg-amber-950/30 p-3 text-xs leading-relaxed text-amber-900 dark:text-amber-200">
            Jika ada ancaman keselamatan langsung, hubungi <strong>112</strong>, guru BK, orang tua,
            atau pihak berwenang. DUSIS bukan layanan darurat.
          </div>
        </div>
      </div>
      <div className="border-t border-slate-100 py-4 dark:border-slate-800">
        <div className="container-page flex flex-col gap-1 text-xs text-slate-500 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>PK KNPI Kecamatan Pasirjambu &middot; Portal DUSIS</p>
          <p>Data pelapor dilindungi. Akses laporan dibatasi sesuai peran.</p>
        </div>
      </div>
    </footer>
  );
}
