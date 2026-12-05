"use client";

import Image from "next/image";
import { useState } from "react";
import { getInitials, type Pengurus } from "@/data/pengurus";

export function PengurusCard({ person }: { person: Pengurus }) {
  const [broken, setBroken] = useState(false);
  const initials = getInitials(person.name);
  const accentRing = person.role.includes("DPD") ? "ring-brand-300" : "ring-amber-300";

  return (
    <article className="mx-auto w-full max-w-[240px] text-center">
      <div
        className={`relative mx-auto h-40 w-32 overflow-hidden rounded-2xl bg-gradient-to-br from-brand-100 via-slate-100 to-brand-200 ring-2 ${accentRing} sm:h-[180px] sm:w-36`}
      >
        {!broken ? (
          <Image
            src={person.photo}
            alt={`Foto ${person.name}, ${person.role}`}
            width={144}
            height={180}
            className="h-full w-full object-cover object-top"
            loading="lazy"
            onError={() => setBroken(true)}
            sizes="(max-width: 640px) 128px, 144px"
          />
        ) : (
          <div
            className="flex h-full w-full items-center justify-center"
            aria-label={`Foto ${person.name} belum tersedia`}
          >
            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white/80 text-xl font-black tracking-tight text-brand-700 shadow-sm ring-1 ring-brand-200">
                {initials}
              </div>
              <p className="mt-2 px-2 text-[10px] font-medium text-slate-500">Foto belum tersedia</p>
            </div>
          </div>
        )}
      </div>
      <h3 className="mt-4 text-base font-bold tracking-tight text-slate-900">{person.name}</h3>
      <p className="mt-1 text-xs leading-relaxed text-slate-600">{person.role}</p>
    </article>
  );
}
