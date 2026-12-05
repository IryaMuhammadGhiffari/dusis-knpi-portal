import {
  BULLYING_TYPES,
  LEVELS,
  REPORT_STATUSES,
  ROLES,
  VISIT_STATUSES,
  type BullyingType,
  type Level,
  type ReportStatus,
  type Role,
  type VisitStatus,
} from "./constants";
import { isValidTicket, normalizeTicket } from "./crypto";

export type FieldErrors = Record<string, string>;

export function formString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

export function singleLine(value: string, maxLength: number): string {
  return value.replace(/[\r\n\t]+/g, " ").replace(/\s+/g, " ").trim().slice(0, maxLength);
}

export function cleanMultiline(value: string, maxLength: number): string {
  return value
    .replace(/\r\n/g, "\n")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLength);
}

export function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value) && value.length <= 120;
}

export function isPhone(value: string): boolean {
  return /^[+0-9()\-\s]{7,30}$/.test(value);
}

export function isValidDateOnly(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function isValidTime(value: string): boolean {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
}

export function isFutureDate(value: string): boolean {
  if (!isValidDateOnly(value)) return false;
  const today = new Date();
  const local = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
  return value > local;
}

export function enumValue<T extends string>(
  value: string,
  allowed: readonly T[],
  fallback?: T,
): T | null {
  return (allowed as readonly string[]).includes(value) ? (value as T) : fallback ?? null;
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function csvSafe(value: unknown): string {
  const raw = value === null || value === undefined ? "" : String(value);
  const guarded = /^[=+\-@]/.test(raw) ? `'${raw}` : raw;
  if (/[",\r\n]/.test(guarded)) return `"${guarded.replace(/"/g, '""')}"`;
  return guarded;
}

export type ReportInput = {
  schoolSlug: string | null;
  isAnonymous: boolean;
  reporterName: string | null;
  contact: string | null;
  bullyingType: BullyingType;
  incidentDate: string | null;
  incidentTime: string | null;
  location: string | null;
  description: string;
  evidenceNote: string | null;
  source: "web" | "qr";
};

export function validateReportInput(formData: FormData):
  | { ok: true; data: ReportInput }
  | { ok: false; errors: FieldErrors } {
  const errors: FieldErrors = {};
  const schoolSlug = singleLine(formString(formData, "school_slug"), 100) || null;
  const reporterName = singleLine(formString(formData, "reporter_name"), 100) || null;
  const contact = singleLine(formString(formData, "contact"), 150) || null;
  const bullyingType = enumValue(formString(formData, "bullying_type"), BULLYING_TYPES);
  const incidentDateRaw = formString(formData, "incident_date").trim();
  const incidentTimeRaw = formString(formData, "incident_time").trim();
  const location = singleLine(formString(formData, "location"), 150) || null;
  const description = cleanMultiline(formString(formData, "description"), 2000);
  const evidenceNote = cleanMultiline(formString(formData, "evidence_note"), 500) || null;
  const consent = formString(formData, "consent") === "on";
  const honeypot = formString(formData, "website");

  if (honeypot) errors.form = "Pengiriman tidak valid.";
  if (!bullyingType) errors.bullying_type = "Pilih jenis perundungan.";
  if (!reporterName || reporterName.length < 2) {
    errors.reporter_name = "Nama pelapor wajib diisi (minimal 2 karakter).";
  }
  if (!contact) {
    errors.contact = "Kontak wajib diisi (nomor WhatsApp atau email).";
  } else if (!isEmail(contact) && !isPhone(contact)) {
    errors.contact = "Kontak harus berupa email atau nomor telepon yang valid.";
  }
  if (description.length < 15) {
    errors.description = "Uraian minimal 15 karakter agar bisa ditindaklanjuti.";
  }
  if (incidentDateRaw && !isValidDateOnly(incidentDateRaw)) {
    errors.incident_date = "Format tanggal tidak valid.";
  } else if (incidentDateRaw && isFutureDate(incidentDateRaw)) {
    errors.incident_date = "Tanggal kejadian tidak boleh di masa depan.";
  }
  if (incidentTimeRaw && !isValidTime(incidentTimeRaw)) {
    errors.incident_time = "Format waktu tidak valid (HH:MM).";
  }
  if (!consent) errors.consent = "Kamu perlu menyetujui pernyataan kerahasiaan.";

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    data: {
      schoolSlug,
      isAnonymous: false,
      reporterName,
      contact,
      bullyingType: bullyingType as BullyingType,
      incidentDate: incidentDateRaw || null,
      incidentTime: incidentTimeRaw || null,
      location,
      description,
      evidenceNote,
      source: schoolSlug ? "qr" : "web",
    },
  };
}

export type SchoolInput = {
  name: string;
  slug: string;
  level: Level;
  address: string | null;
  picName: string | null;
  picPhone: string | null;
  picEmail: string | null;
  visitDate: string | null;
  visitStatus: VisitStatus;
  participantCount: number;
  notes: string | null;
};

export function validateSchoolInput(formData: FormData):
  | { ok: true; data: SchoolInput }
  | { ok: false; errors: FieldErrors } {
  const errors: FieldErrors = {};
  const name = singleLine(formString(formData, "name"), 120);
  const level = enumValue(formString(formData, "level"), LEVELS);
  const address = singleLine(formString(formData, "address"), 200) || null;
  const picName = singleLine(formString(formData, "pic_name"), 100) || null;
  const picPhone = singleLine(formString(formData, "pic_phone"), 30) || null;
  const picEmail = singleLine(formString(formData, "pic_email"), 120) || null;
  const visitDateRaw = formString(formData, "visit_date").trim();
  const visitStatus = enumValue(
    formString(formData, "visit_status"),
    VISIT_STATUSES,
    "belum_dikonfirmasi",
  ) as VisitStatus;
  const participantRaw = formString(formData, "participant_count").trim();
  const participantCount = participantRaw === "" ? 0 : Number(participantRaw);
  const notes = cleanMultiline(formString(formData, "notes"), 1000) || null;
  const requestedSlug = singleLine(formString(formData, "slug"), 80);
  const slug = requestedSlug ? slugify(requestedSlug) : slugify(name);

  if (name.length < 3) errors.name = "Nama sekolah minimal 3 karakter.";
  if (!level) errors.level = "Pilih jenjang sekolah.";
  if (picPhone && !isPhone(picPhone)) errors.pic_phone = "Nomor telepon PIC tidak valid.";
  if (picEmail && !isEmail(picEmail)) errors.pic_email = "Email PIC tidak valid.";
  if (visitDateRaw && !isValidDateOnly(visitDateRaw)) errors.visit_date = "Tanggal kunjungan tidak valid.";
  if (!Number.isInteger(participantCount) || participantCount < 0 || participantCount > 20000) {
    errors.participant_count = "Jumlah peserta harus angka 0-20000.";
  }
  if (!slug) errors.slug = "Slug tautan tidak valid.";

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    data: {
      name,
      slug,
      level: level as Level,
      address,
      picName,
      picPhone,
      picEmail,
      visitDate: visitDateRaw || null,
      visitStatus,
      participantCount,
      notes,
    },
  };
}

export type ReportUpdateInput = {
  status: ReportStatus;
  initialReview: string | null;
  referralTarget: string | null;
  referralNotes: string | null;
  updateNote: string | null;
};

export function validateReportUpdate(formData: FormData):
  | { ok: true; data: ReportUpdateInput }
  | { ok: false; errors: FieldErrors } {
  const errors: FieldErrors = {};
  const status = enumValue(formString(formData, "status"), REPORT_STATUSES);
  const initialReview = cleanMultiline(formString(formData, "initial_review"), 1000) || null;
  const referralTarget = singleLine(formString(formData, "referral_target"), 150) || null;
  const referralNotes = cleanMultiline(formString(formData, "referral_notes"), 1000) || null;
  const updateNote = cleanMultiline(formString(formData, "update_note"), 1000) || null;

  if (!status) errors.status = "Pilih status penanganan.";
  if (status === "dirujuk" && !referralTarget) {
    errors.referral_target = "Tujuan rujukan wajib diisi saat status dirujuk.";
  }
  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    data: {
      status: status as ReportStatus,
      initialReview,
      referralTarget,
      referralNotes,
      updateNote,
    },
  };
}

export type UserInput = {
  name: string;
  email: string;
  role: Role;
  schoolId: number | null;
  password: string;
};

export function validateUserInput(formData: FormData):
  | { ok: true; data: UserInput }
  | { ok: false; errors: FieldErrors } {
  const errors: FieldErrors = {};
  const name = singleLine(formString(formData, "name"), 100);
  const email = singleLine(formString(formData, "email"), 120).toLowerCase();
  const role = enumValue(formString(formData, "role"), ROLES);
  const schoolRaw = formString(formData, "school_id").trim();
  const schoolId = schoolRaw ? Number(schoolRaw) : null;
  const password = formString(formData, "password");

  if (name.length < 3) errors.name = "Nama minimal 3 karakter.";
  if (!isEmail(email)) errors.email = "Email tidak valid.";
  if (!role) errors.role = "Pilih role pengguna.";
  if (role === "pic_sekolah" && !schoolId) errors.school_id = "PIC sekolah wajib terhubung ke sekolah.";
  if (schoolId !== null && (!Number.isInteger(schoolId) || schoolId <= 0)) {
    errors.school_id = "Sekolah tidak valid.";
  }
  if (password.length < 10) errors.password = "Kata sandi minimal 10 karakter.";
  else if (!/[A-Za-z]/.test(password) || !/[0-9]/.test(password)) {
    errors.password = "Kata sandi harus memuat huruf dan angka.";
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    data: {
      name,
      email,
      role: role as Role,
      schoolId: role === "pic_sekolah" ? schoolId : null,
      password,
    },
  };
}

export function parseTrackingCode(value: string): string | null {
  const normalized = normalizeTicket(value);
  return isValidTicket(normalized) ? normalized : null;
}
