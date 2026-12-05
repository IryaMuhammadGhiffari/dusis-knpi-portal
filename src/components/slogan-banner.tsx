"use client";

import Image from "next/image";
import { useState } from "react";

const SLOGAN = "Bergerak, Berdampak Bersama";
const ALT = "Slogan PK KNPI Kecamatan Pasirjambu: Bergerak, Berdampak Bersama";

export function SloganBanner() {
  const [broken, setBroken] = useState(false);

  return (
    <section className="mt-10 fade-in" aria-label="Slogan program">
      <div className="relative overflow-hidden rounded-3xl border border-brand-200 shadow-sm">
        <div className="relative aspect-[4/3] w-full sm:aspect-[16/9]">
          {!broken ? (
            <Image
              src="/slogan/banner-slogan.jpg"
              alt={ALT}
              fill
              className="object-cover"
              sizes="100vw"
              loading="lazy"
              onError={() => setBroken(true)}
            />
          ) : (
            <>
              <div className="absolute inset-0 bg-gradient-to-br from-brand-900 via-brand-700 to-brand-500" />
              <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
              <div className="absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-brand-300/20 blur-3xl" />
              <div className="absolute inset-0 flex items-center justify-center px-6 text-center">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-100 sm:text-sm">
                    PK KNPI Kecamatan Pasirjambu
                  </p>
                  <p className="mt-3 text-3xl font-black tracking-tight text-white drop-shadow-sm sm:text-5xl lg:text-6xl">
                    {SLOGAN}
                  </p>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
