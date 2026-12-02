"use client";

import { useState } from "react";

export function CopyButton({
  value,
  label = "Salin",
  copiedLabel = "Tersalin",
}: {
  value: string;
  label?: string;
  copiedLabel?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button type="button" onClick={copy} className="btn-secondary btn-sm">
      {copied ? copiedLabel : label}
    </button>
  );
}
