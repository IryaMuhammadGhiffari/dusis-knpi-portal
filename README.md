# DUSIS & KNPI Pasirjambu Goes to School Portal

Portal pengaduan perundungan dan operasional sosialisasi **PK KNPI Kecamatan Pasirjambu** untuk 22 sekolah sasaran SMP/MTs dan SMA/SMK/MA.

Fokus: **keamanan data siswa, privasi pelapor, dan kemudahan operasional panitia**.

## Stack

- **Next.js 15** (App Router, React 19, Server Actions)
- **Tailwind CSS 3**
- **PostgreSQL** (Supabase/Neon/RDS) melalui `pg`
- **TypeScript**, **Vitest**
- QR code dengan `qrcode`

> Pilihan SQLite membuat proyek langsung dapat dijalankan secara lokal. Untuk produksi berskala besar, lihat bagian â€œCatatan produksiâ€.

## Prasyarat

- Node.js **22.5+**
- npm
- Database PostgreSQL (Supabase/Neon/lokal)

> Jika PowerShell memblokir `npm.ps1` (execution policy), gunakan `npm.cmd` untuk perintah yang sama, misalnya `npm.cmd run db:setup`.

## Menjalankan secara lokal

```bash
# 1. Install dependency
npm install

# 2. Siapkan environment
#    Salin .env.example menjadi .env lalu isi APP_SECRET dan DATABASE_URL.
#    Gunakan PostgreSQL (Supabase/Neon/lokal).

# 3. Migrasi database + seeder data awal
npm.cmd run db:migrate
npm.cmd run db:seed

# 4. Jalankan aplikasi
npm run dev
```

Buka <http://localhost:3000>.

Perintah lain:

```bash
npm run build       # build produksi
npm run start       # jalankan hasil build
npm run typecheck   # cek TypeScript
npm test            # pengujian dasar (Vitest)
```

### Reset database lokal

Hentikan server, kosongkan tabel atau buat database baru, lalu jalankan:

```bash
npm run db:migrate
npm run db:seed
```

## Akun uji coba

Dibuat oleh `npm run db:seed`:

| Role | Email | Kata sandi |
| --- | --- | --- |
| Super Admin | `superadmin@dusis.local` | `Admin#Dusis2026` |
| Tim DUSIS | `timdusis@dusis.local` | `TimDusis#2026` |
| Panitia Kunjungan | `panitia@dusis.local` | `Panitia#2026` |
| PIC Sekolah (SMPN 1 Pasirjambu) | `pic.smpn1@dusis.local` | `PicSekolah#2026` |

Akun demo hanya untuk pengembangan. Ganti kata sandi dan `APP_SECRET` sebelum digunakan di lingkungan nyata.

### Tiket demo pelacakan

Seeder membuat laporan contoh dengan tiket:

- `DUS-DEMO-0001`
- `DUS-DEMO-0002`
- `DUS-DEMO-0003`
- `DUS-DEMO-0004`
- `DUS-DEMO-0005`
- `DUS-DEMO-0006`

Gunakan halaman **Lacak Tiket** untuk mencoba.

## Fitur

### Publik (mobile-first)

- Landing page bertema anti-bullying, informasi kerahasiaan, batasan layanan, dan peringatan darurat.
- Form aduan siswa:
  - identitas pelapor dirahasiakan (nama dan kontak wajib diisi),
  - jenis perundungan (fisik, verbal/ejekan, pengucilan, intimidasi, cyberbullying, lainnya),
  - tanggal/waktu/lokasi,
  - uraian,
  - sekolah otomatis dari parameter QR/slug (`/lapor?sekolah=slug`),
  - kontak pelapor terenkripsi,
  - kode tiket unik untuk pelacakan.
- Halaman edukasi anti-bullying.
- Kuesioner evaluasi pemahaman pasca-sosialisasi (tanpa nama, data agregat).
- Halaman per sekolah `/s/[slug]` sebagai target QR.
- Pelacakan status dengan kode tiket tanpa membuka identitas.

### Dashboard (login + role)

- **Super Admin**: seluruh akses, termasuk manajemen pengguna dan hapus sekolah.
- **Tim DUSIS**: melihat/mengelola laporan, melihat sekolah, rekap, ekspor.
- **Panitia Kunjungan**: CRUD sekolah dan status kunjungan, rekap, ekspor. **Tidak** dapat membuka isi laporan aduan.
- **PIC Sekolah**: hanya sekolahnya sendiri, laporan sekolahnya (tanpa kontak pelapor), rekap sekolahnya.

Modul:

- Manajemen 22 sekolah: CRUD, jenjang, PIC/Guru BK, tanggal & status kunjungan, jumlah peserta, tautan publik, unduh QR.
- Manajemen laporan: filter status/sekolah/kategori, detail, catatan pemeriksaan awal, rujukan, ubah status, riwayat status.
- Rekap & evaluasi: statistik agregat, grafik sederhana, rekap kuesioner, ekspor CSV agregat, dan halaman cetak/Simpan PDF.
- Manajemen pengguna (Super Admin): buat akun, aktif/nonaktif, reset kata sandi.

## Struktur proyek

```text
migrations/
  001_init.sql              # skema database
scripts/
  migrate.ts                # runner migrasi
  seed.ts                   # 22 sekolah, akun, laporan & kuesioner contoh
src/
  actions/                  # Server Actions (auth, laporan, sekolah, kuesioner, pengguna)
  app/
    (public)/               # landing, lapor, lacak, edukasi, kuesioner, masuk, /s/[slug]
    dashboard/              # dashboard terproteksi
    api/qr/[slug]/          # generator QR
    api/rekap/export/       # ekspor CSV agregat
    cetak/rekap/            # tampilan cetak / Simpan PDF
  components/               # komponen UI bersama
  lib/
    crypto.ts               # hash tiket, enkripsi AES-256-GCM
    password.ts             # scrypt
    session.ts              # sesi server + cookie HttpOnly
    csrf.ts                 # origin check + token CSRF
    rate-limit.ts           # rate limiting in-memory
    validation.ts           # validasi & sanitasi input
    repositories/           # akses data modular
tests/                      # Vitest: password, kripto, validasi, rate limit
```

## Keamanan & privasi yang diterapkan

- **Autentikasi**: kata sandi di-hash dengan `scrypt` (salt acak, timing-safe compare).
- **Sesi**: token acak 256-bit, disimpan sebagai hash di database; cookie `HttpOnly`, `SameSite=Lax`, `Secure` di produksi, kedaluwarsa 8 jam.
- **Otorisasi berbasis peran** di setiap halaman dan Server Action.
- **CSRF**: Next.js Server Actions memverifikasi origin; form dashboard juga memakai token CSRF per sesi; mutasi menolak origin lintas situs.
- **XSS**: React meng-escape output; deskripsi ditampilkan sebagai teks, bukan HTML.
- **Enkripsi data sensitif**: nama dan kontak pelapor dienkripsi AES-256-GCM dengan kunci turunan `APP_SECRET`.
- **Tiket**: hanya hash SHA-256 yang disimpan; kode asli ditampilkan sekali setelah pengiriman.
- **Rate limiting**: form aduan 5/jam/IP, kuesioner 10/jam/IP, lacak tiket 20/10 menit/IP, login 10/15 menit/IP.
- **Validasi input**: whitelist enum, batas panjang, validasi tanggal/kontak, honeypot anti-bot.
- **CSV injection**: sel yang diawali `=`, `+`, `-`, `@` diberi prefiks `'`.
- **Ekspor agregat**: tidak memuat nama/kontak/identitas pelapor.
- **Audit log**: login, perubahan sekolah, laporan, dan pengguna dicatat.
- **Header keamanan**: `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`.

## Batasan versi lokal

- Rate limiting disimpan **in-memory**. Pada deployment multi-instance, ganti dengan Redis/Upstash.
- PostgreSQL digunakan sebagai database utama. Pastikan connection string dan SSL diatur dengan benar.
- Pengiriman email/SMS notifikasi belum disertakan.
- Lampiran bukti (foto/dokumen) belum disertakan untuk mengurangi risiko data sensitif.
- Halaman cetak PDF memakai dialog cetak browser (â€œSimpan sebagai PDFâ€), bukan generator PDF server.

## Deploy ke Vercel (opsional)

1. Push proyek ke GitHub.
2. Import repository di Vercel.
3. Set environment variables:
   - `APP_SECRET` = string acak minimal 32 karakter
   - `NEXT_PUBLIC_SITE_URL` = URL publik produksi, misalnya `https://dusis-knpi-portal.vercel.app` (untuk canonical/OG/sitemap/robots)
   - `DATABASE_URL` = connection string PostgreSQL. Untuk Supabase, gunakan **pooler** (IPv4), misalnya `postgresql://postgres.PROJECT_REF:PASSWORD@aws-1-REGION.pooler.supabase.com:6543/postgres`
   - `DATABASE_SSL` = `true`
4. Jalankan migrasi & seed sekali sebelum deploy (`npm run db:setup`) â€” build di Vercel sengaja tidak menjalankan migrasi.
5. Deploy.

> Host direct Supabase (`db.<ref>.supabase.co`) hanya menyediakan IPv6 dan tidak dapat dijangkau dari runtime Vercel. Selalu pakai host pooler dengan port `6543` untuk deployment Vercel.

