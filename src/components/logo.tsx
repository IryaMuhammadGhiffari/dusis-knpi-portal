import Link from "next/link";

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="group inline-flex min-w-0 items-center gap-2.5 sm:gap-3">
      <img
        src="/logo-knpi.jpg"
        alt="Logo DUSIS & KNPI Pasirjambu"
        className="h-9 w-9 shrink-0 rounded-xl object-contain shadow-sm transition group-hover:opacity-90 sm:h-10 sm:w-10"
      />
      <span className="min-w-0 leading-tight">
        <span className="block text-[13px] font-black tracking-tight text-slate-900 dark:text-slate-100 sm:text-sm">
          DUSIS &amp; KNPI Pasirjambu
        </span>
        <span className="block text-[10px] font-semibold uppercase tracking-wider text-brand-700 dark:text-brand-300 sm:text-[11px]">
          Goes to School
        </span>
      </span>
    </Link>
  );
}
