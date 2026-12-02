import {
  REPORT_STATUS_LABELS,
  VISIT_STATUS_LABELS,
  type ReportStatus,
  type VisitStatus,
} from "@/lib/constants";

const reportClasses: Record<ReportStatus, string> = {
  baru: "bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300",
  dalam_pemeriksaan: "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300",
  dirujuk: "bg-indigo-100 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300",
  selesai: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300",
};

const visitClasses: Record<VisitStatus, string> = {
  belum_dikonfirmasi: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300",
  terkonfirmasi: "bg-sky-100 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300",
  terlaksana: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300",
};

export function ReportStatusBadge({ status }: { status: ReportStatus }) {
  return <span className={`badge ${reportClasses[status]}`}>{REPORT_STATUS_LABELS[status]}</span>;
}

export function VisitStatusBadge({ status }: { status: VisitStatus }) {
  return <span className={`badge ${visitClasses[status]}`}>{VISIT_STATUS_LABELS[status]}</span>;
}
