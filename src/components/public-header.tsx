import Link from "next/link";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";

export function PublicHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Logo />
        <nav className="hidden items-center gap-1 md:flex" aria-label="Navigasi utama">
          <Link href="/edukasi" className="nav-link">
            Edukasi
          </Link>
          <Link href="/lacak" className="nav-link">
            Lacak Tiket
          </Link>
          <Link href="/#kerahasiaan" className="nav-link">
            Kerahasiaan
          </Link>
          <ThemeToggle />
          <Link href="/masuk" className="ml-2 btn-secondary btn-sm">
            Masuk Panitia
          </Link>
          <Link href="/lapor" className="btn-primary btn-sm">
            Lapor Sekarang
          </Link>
        </nav>
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <Link href="/masuk" className="btn-ghost btn-sm">
            Masuk
          </Link>
          <Link href="/lapor" className="btn-primary btn-sm">
            Lapor
          </Link>
        </div>
      </div>
      <div className="border-t border-slate-100 dark:border-slate-800 md:hidden">
        <nav className="container-page flex items-center gap-1 overflow-x-auto py-2 text-xs">
          <Link href="/edukasi" className="nav-link whitespace-nowrap px-2 py-1">
            Edukasi
          </Link>
          <Link href="/lacak" className="nav-link whitespace-nowrap px-2 py-1">
            Lacak Tiket
          </Link>
          <Link href="/#kerahasiaan" className="nav-link whitespace-nowrap px-2 py-1">
            Kerahasiaan
          </Link>
          <Link href="/#batasan" className="nav-link whitespace-nowrap px-2 py-1">
            Batasan Layanan
          </Link>
        </nav>
      </div>
    </header>
  );
}
