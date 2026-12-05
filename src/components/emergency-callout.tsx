import { DUSIS_EMERGENCY_NOTE } from "@/lib/constants";

export function EmergencyCallout({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <div className="rounded-xl border border-amber-200 bg-amber-50 dark:bg-amber-950/30 px-3 py-2 text-xs leading-relaxed text-amber-900 dark:text-amber-200">
        <strong>Darurat?</strong> Hubungi 112 atau orang dewasa terdekat. DUSIS bukan layanan darurat.
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-amber-200 bg-amber-50 dark:bg-amber-950/30 p-4 sm:p-5">
      <div className="flex gap-3">
        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-200 text-sm font-black text-amber-900 dark:bg-amber-800 dark:text-amber-100">
          !
        </span>
        <div>
          <p className="text-sm font-bold text-amber-950 dark:text-amber-100">Peringatan keselamatan langsung</p>
          <p className="mt-1 text-sm leading-relaxed text-amber-900 dark:text-amber-200">{DUSIS_EMERGENCY_NOTE}</p>
        </div>
      </div>
    </div>
  );
}
