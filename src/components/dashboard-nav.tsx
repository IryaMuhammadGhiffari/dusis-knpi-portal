"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export type DashboardNavItem = {
  href: string;
  label: string;
  description: string;
};

export function DashboardNav({ items }: { items: DashboardNavItem[] }) {
  const pathname = usePathname();

  function isActive(href: string) {
    if (href === "/dashboard") return pathname === "/dashboard";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <nav className="flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible" aria-label="Navigasi dashboard">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={`group shrink-0 rounded-xl px-3 py-2.5 text-sm transition lg:shrink ${
            isActive(item.href)
              ? "bg-brand-50 text-brand-800"
              : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          }`}
        >
          <span className="block whitespace-nowrap font-semibold">{item.label}</span>
          <span className="mt-0.5 hidden text-[11px] leading-tight text-slate-500 lg:block">
            {item.description}
          </span>
        </Link>
      ))}
    </nav>
  );
}
