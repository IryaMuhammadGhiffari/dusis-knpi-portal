import type { Metadata, Viewport } from "next";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "DUSIS & KNPI Pasirjambu Goes to School Portal",
    template: "%s | DUSIS KNPI Pasirjambu",
  },
  description:
    "Portal pengaduan perundungan dan sosialisasi sekolah aman PK KNPI Kecamatan Pasirjambu. Berani melapor, berani peduli.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/",
    siteName: "DUSIS & KNPI Pasirjambu",
    title: "DUSIS & KNPI Pasirjambu Goes to School Portal",
    description:
      "Portal pengaduan perundungan dan sosialisasi sekolah aman PK KNPI Kecamatan Pasirjambu. Berani melapor, berani peduli.",
  },
  twitter: {
    card: "summary_large_image",
    title: "DUSIS & KNPI Pasirjambu Goes to School Portal",
    description:
      "Portal pengaduan perundungan dan sosialisasi sekolah aman PK KNPI Kecamatan Pasirjambu. Berani melapor, berani peduli.",
  },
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
