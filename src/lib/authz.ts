import type { Role } from "./constants";
import type { SessionUser } from "./types";

export function canManageSchools(role: Role): boolean {
  return role === "super_admin" || role === "panitia_kunjungan";
}

export function canDeleteSchools(role: Role): boolean {
  return role === "super_admin";
}

export function canViewReports(role: Role): boolean {
  return role === "super_admin" || role === "tim_dusis" || role === "pic_sekolah";
}

export function canManageReports(role: Role): boolean {
  return role === "super_admin" || role === "tim_dusis";
}

export function canViewSensitiveReportData(role: Role): boolean {
  return role === "super_admin" || role === "tim_dusis";
}

export function canManageUsers(role: Role): boolean {
  return role === "super_admin";
}

export function canExportRecap(role: Role): boolean {
  return role === "super_admin" || role === "tim_dusis" || role === "panitia_kunjungan";
}

export function schoolScope(user: SessionUser): number | null {
  return user.role === "pic_sekolah" ? user.school_id : null;
}
