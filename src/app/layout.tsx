import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "DUSIS & KNPI Pasirjambu Goes to School Portal",
    template: "%s | DUSIS KNPI Pasirjambu",
  },
  description:
    "Portal pengaduan perundungan dan sosialisasi sekolah aman PK KNPI Kecamatan Pasirjambu. Berani melapor, berani peduli.",
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#2563eb",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
