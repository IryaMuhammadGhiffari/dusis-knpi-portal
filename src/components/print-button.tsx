"use client";

export function PrintButton({ label = "Cetak / Simpan PDF" }: { label?: string }) {
  return (
    <button type="button" className="btn-secondary btn-sm" onClick={() => window.print()}>
      {label}
    </button>
  );
}
