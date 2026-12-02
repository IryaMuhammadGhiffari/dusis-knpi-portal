const dateFormatter = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "Asia/Jakarta",
});

const dateTimeFormatter = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Asia/Jakarta",
});

const numberFormatter = new Intl.NumberFormat("id-ID");

function parseDate(value: Date | string): Date | null {
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : value;
  }

  const text = String(value).trim();
  if (!text) return null;

  if (/^\d{4}-\d{2}-\d{2}$/.test(text)) {
    const date = new Date(`${text}T00:00:00+07:00`);
    return Number.isNaN(date.getTime()) ? null : date;
  }

  // PostgreSQL may return timestamps like "2026-12-01 09:31:22+00" without a "T".
  const withT = text.includes("T") ? text : text.replace(" ", "T");
  const withZone = /([+-]\d{2})$/.test(withT) ? withT.replace(/([+-]\d{2})$/, "$1:00") : withT;
  const normalized = /Z$|[+-]\d{2}:?\d{2}$/.test(withZone) ? withZone : `${withZone}Z`;
  const date = new Date(normalized);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function formatDate(value: Date | string | null | undefined): string {
  if (!value) return "-";
  const date = parseDate(value);
  return date ? dateFormatter.format(date) : "-";
}

export function formatDateTime(value: Date | string | null | undefined): string {
  if (!value) return "-";
  const date = parseDate(value);
  return date ? dateTimeFormatter.format(date) : "-";
}

/** Value for `<input type="date">`, accepts pg Date objects and ISO strings. */
export function toDateInput(value: Date | string | null | undefined): string {
  if (!value) return "";
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? "" : value.toISOString().slice(0, 10);
  }
  return String(value).slice(0, 10);
}

export function formatNumber(value: number | null | undefined): string {
  return numberFormatter.format(Number(value ?? 0));
}

export function formatDecimal(value: number | null | undefined, digits = 2): string {
  return Number(value ?? 0).toLocaleString("id-ID", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export function truncate(value: string, max = 90): string {
  if (value.length <= max) return value;
  return `${value.slice(0, max - 1)}…`;
}

export function todayIso(): string {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}
