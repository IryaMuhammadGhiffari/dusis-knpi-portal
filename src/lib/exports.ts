import { BULLYING_TYPE_LABELS, REPORT_STATUS_LABELS, VISIT_STATUS_LABELS } from "./constants";
import { formatDate, formatDateTime } from "./format";
import { csvSafe } from "./validation";
import type { RecapData } from "./repositories/stats";
import type { School } from "./types";

function toCsv(rows: (string | number | null | undefined)[][]): string {
  return `\uFEFF${rows.map((row) => row.map(csvSafe).join(",")).join("\r\n")}\r\n`;
}

export function schoolsCsv(schools: School[]): string {
  const rows: (string | number | null | undefined)[][] = [
    [
      "Nama Sekolah",
      "Jenjang",
      "Alamat",
      "PIC/Guru BK",
      "Telepon PIC",
      "Email PIC",
      "Tanggal Kunjungan",
      "Status Kunjungan",
      "Jumlah Peserta",
    ],
  ];
  for (const school of schools) {
    rows.push([
      school.name,
      school.level,
      school.address,
      school.pic_name,
      school.pic_phone,
      school.pic_email,
      formatDate(school.visit_date),
      VISIT_STATUS_LABELS[school.visit_status],
      school.participant_count,
    ]);
  }
  return toCsv(rows);
}

export function recapCsv(recap: RecapData): string {
  const rows: (string | number | null | undefined)[][] = [
    ["REKAP AGREGAT DUSIS & KNPI Pasirjambu GOES TO SCHOOL"],
    ["Diekspor", formatDateTime(new Date().toISOString())],
    ["Catatan", "Rekap agregat tanpa identitas pelapor."],
    [],
    ["RINGKASAN SEKOLAH"],
    ["Total sekolah", recap.schools.total],
    ["Belum dikonfirmasi", recap.schools.belum_dikonfirmasi],
    ["Terkonfirmasi", recap.schools.terkonfirmasi],
    ["Terlaksana", recap.schools.terlaksana],
    ["Total peserta sosialisasi", recap.schools.participants],
    [],
    ["STATUS LAPORAN"],
    ["Baru", recap.reports.byStatus.baru],
    ["Dalam pemeriksaan", recap.reports.byStatus.dalam_pemeriksaan],
    ["Dirujuk", recap.reports.byStatus.dirujuk],
    ["Selesai", recap.reports.byStatus.selesai],
    ["Total laporan", recap.reports.byStatus.total],
    [],
    ["KATEGORI PERUNDUNGAN"],
    ...Object.entries(recap.reports.byType).map(([type, total]) => [
      BULLYING_TYPE_LABELS[type as keyof typeof BULLYING_TYPE_LABELS],
      total,
    ]),
    [],
    ["KUESIONER"],
    ["Total responden", recap.questionnaires.total],
    ["Rata-rata pemahaman (1-5)", recap.questionnaires.average.toFixed(2)],
    [],
    ["LAPORAN PER SEKOLAH (AGREGAT)"],
    ["Sekolah", "Jumlah laporan"],
    ...recap.reportsBySchool.map((row) => [row.school_name ?? "Tidak diketahui", row.total]),
  ];
  return toCsv(rows);
}

export function questionnairesCsv(recap: RecapData): string {
  const rows: (string | number | null | undefined)[][] = [
    ["REKAP KUESIONER EVALUASI PEMAHAMAN SISWA"],
    ["Catatan", "Data agregat. Tidak memuat identitas responden."],
    [],
    ["Sekolah", "Jumlah responden", "Rata-rata pemahaman (1-5)"],
    ...recap.questionnaires.bySchool.map((row) => [
      row.school_name ?? "Tidak diketahui",
      row.total,
      row.average.toFixed(2),
    ]),
    [],
    ["Total responden", recap.questionnaires.total],
    ["Rata-rata keseluruhan", recap.questionnaires.average.toFixed(2)],
  ];
  return toCsv(rows);
}

export function reportsStatusCsv(recap: RecapData): string {
  const rows: (string | number | null | undefined)[][] = [
    ["REKAP STATUS & KATEGORI LAPORAN DUSIS"],
    ["Catatan", "Rekap agregat tanpa identitas pelapor."],
    [],
    ["Status", "Jumlah"],
    ...Object.entries(recap.reports.byStatus)
      .filter(([status]) => status !== "total")
      .map(([status, total]) => [
        REPORT_STATUS_LABELS[status as keyof typeof REPORT_STATUS_LABELS],
        total,
      ]),
    ["Total", recap.reports.byStatus.total],
    [],
    ["Kategori perundungan", "Jumlah"],
    ...Object.entries(recap.reports.byType).map(([type, total]) => [
      BULLYING_TYPE_LABELS[type as keyof typeof BULLYING_TYPE_LABELS],
      total,
    ]),
  ];
  return toCsv(rows);
}
