import Link from "next/link";

export function PublicFooter() {
  return (
    <footer className="mt-16 border-t border-blue-900/40 bg-gradient-to-b from-blue-950 to-slate-950 text-slate-200">
      <div className="container-page grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-sm font-black tracking-tight text-white">DUSIS &amp; KNPI Pasirjambu Goes to School</p>
          <p className="mt-2 text-xs leading-relaxed text-slate-300">
            Program PK KNPI Kecamatan Pasirjambu untuk mendukung sekolah aman, bebas perundungan,
            dan ramah bagi semua siswa.
          </p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-brand-200">Layanan</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            <li><Link className="transition hover:text-white" href="/lapor">Form pengaduan DUSIS</Link></li>
            <li><Link className="transition hover:text-white" href="/lacak">Lacak status tiket</Link></li>
            <li><Link className="transition hover:text-white" href="/edukasi">Edukasi anti-bullying</Link></li>
            <li><Link className="transition hover:text-white" href="/kuesioner">Kuesioner evaluasi</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-brand-200">Panitia</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            <li><Link className="transition hover:text-white" href="/masuk">Masuk dashboard</Link></li>
            <li><Link className="transition hover:text-white" href="/#kerahasiaan">Kebijakan privasi</Link></li>
            <li><Link className="transition hover:text-white" href="/#batasan">Batasan layanan</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-brand-200">Darurat</p>
          <div className="mt-3 rounded-xl border border-amber-300/30 bg-amber-400/10 p-3 text-xs leading-relaxed text-amber-100">
            Jika ada ancaman keselamatan langsung, hubungi <strong className="text-white">112</strong>, guru BK, orang tua,
            atau pihak berwenang. DUSIS bukan layanan darurat.
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4">
        <div className="container-page flex flex-col gap-1 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>PK KNPI Kecamatan Pasirjambu &middot; Portal DUSIS</p>
          <p>Data pelapor dilindungi. Akses laporan dibatasi sesuai peran.</p>
        </div>
      </div>
    </footer>
  );
}
