"use client";

import Image from "next/image";
import { useState } from "react";
import { getInitials, type Pengurus } from "@/data/pengurus";

export function PengurusCard({ person }: { person: Pengurus }) {
  const [broken, setBroken] = useState(false);
  const initials = getInitials(person.name);

  const accent =
    person.role.includes("DPD") ? "from-brand-600 to-sky-400" : "from-amber-400 to-orange-400";

  return (
    <article className="card overflow-hidden p-0">
      <div className={`h-1.5 w-full bg-gradient-to-r ${accent}`} />
      <div className="relative aspect-[4/5] w-full bg-gradient-to-br from-brand-100 via-slate-100 to-brand-200">
        {!broken ? (
          <Image
            src={person.photo}
            alt={`Foto ${person.name}, ${person.role}`}
            width={800}
            height={1000}
            className="h-full w-full object-cover object-top"
            loading="lazy"
            onError={() => setBroken(true)}
            sizes="(min-width: 640px) 50vw, 100vw"
          />
        ) : (
          <div
            className="flex h-full w-full items-center justify-center"
            aria-label={`Foto ${person.name} belum tersedia`}
          >
            <div className="text-center">
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-white/80 text-3xl font-black tracking-tight text-brand-700 shadow-sm ring-1 ring-brand-200 sm:h-28 sm:w-28 sm:text-4xl">
                {initials}
              </div>
              <p className="mt-4 px-6 text-xs font-medium text-slate-500">Foto belum tersedia</p>
            </div>
          </div>
        )}
      </div>
      <div className="p-5 sm:p-6">
        <p className="text-xs font-bold uppercase tracking-wider text-brand-700">{person.role}</p>
        <h3 className="mt-2 text-xl font-bold tracking-tight text-slate-900">{person.name}</h3>
      </div>
    </article>
  );
}
