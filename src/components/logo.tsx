import Link from "next/link";

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-3">
      <img
        src="/logo-knpi.jpg"
        alt="Logo DUSIS & KNPI"
        className="h-10 w-10 rounded-xl object-contain shadow-sm transition group-hover:opacity-90"
      />
      <span className="leading-tight">
        <span className="block text-sm font-black tracking-tight text-slate-900 dark:text-slate-100">
          DUSIS &amp; KNPI
        </span>
        <span className="block text-[11px] font-semibold uppercase tracking-wider text-brand-700 dark:text-brand-300">
          Goes to School
        </span>
      </span>
    </Link>
  );
}
