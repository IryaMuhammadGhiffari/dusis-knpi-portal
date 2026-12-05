import { describe, expect, it } from "vitest";
import {
  csvSafe,
  isEmail,
  isPhone,
  isValidDateOnly,
  slugify,
  validateReportInput,
  validateSchoolInput,
} from "../src/lib/validation";

function complaintForm(overrides: Record<string, string> = {}): FormData {
  const form = new FormData();
  form.set("bullying_type", "verbal");
  form.set("description", "Saya diejek berulang kali di koridor sekolah setiap jam istirahat.");
  form.set("reporter_name", "Siswa Demo");
  form.set("contact", "081234567890");
  form.set("consent", "on");
  for (const [key, value] of Object.entries(overrides)) {
    form.set(key, value);
  }
  return form;
}

describe("validasi form aduan", () => {
  it("menerima laporan yang valid", () => {
    const result = validateReportInput(complaintForm());
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data.isAnonymous).toBe(false);
      expect(result.data.bullyingType).toBe("verbal");
      expect(result.data.reporterName).toBe("Siswa Demo");
      expect(result.data.contact).toBe("081234567890");
    }
  });

  it("menolak tanpa persetujuan", () => {
    const form = complaintForm();
    form.delete("consent");
    const result = validateReportInput(form);
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors.consent).toBeDefined();
  });

  it("menolak uraian yang terlalu pendek", () => {
    const result = validateReportInput(complaintForm({ description: "diejek" }));
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors.description).toBeDefined();
  });

  it("menolak tanggal kejadian di masa depan", () => {
    const result = validateReportInput(complaintForm({ incident_date: "2999-01-01" }));
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors.incident_date).toMatch(/masa depan/);
  });

  it("menolak kontak yang tidak valid", () => {
    const result = validateReportInput(complaintForm({ contact: "bukan-kontak" }));
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors.contact).toBeDefined();
  });

  it("mewajibkan nama pelapor", () => {
    const form = complaintForm();
    form.delete("reporter_name");
    const result = validateReportInput(form);
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors.reporter_name).toBeDefined();
  });

  it("mewajibkan kontak", () => {
    const form = complaintForm();
    form.delete("contact");
    const result = validateReportInput(form);
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors.contact).toBeDefined();
  });

  it("mengabaikan isian honeypot", () => {
    const result = validateReportInput(complaintForm({ website: "spam" }));
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors.form).toBeDefined();
  });
});

describe("validasi sekolah", () => {
  function schoolForm(overrides: Record<string, string> = {}): FormData {
    const form = new FormData();
    form.set("name", "SMP Contoh Pasirjambu");
    form.set("level", "SMP/MTs");
    form.set("visit_status", "belum_dikonfirmasi");
    form.set("participant_count", "0");
    for (const [key, value] of Object.entries(overrides)) form.set(key, value);
    return form;
  }

  it("membuat slug otomatis dari nama", () => {
    const result = validateSchoolInput(schoolForm());
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.data.slug).toBe("smp-contoh-pasirjambu");
  });

  it("menolak jenjang yang tidak dikenal", () => {
    const result = validateSchoolInput(schoolForm({ level: "SD" }));
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors.level).toBeDefined();
  });

  it("menolak email PIC tidak valid", () => {
    const result = validateSchoolInput(schoolForm({ pic_email: "salah" }));
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors.pic_email).toBeDefined();
  });
});

describe("util validasi & CSV", () => {
  it("memvalidasi email dan telepon", () => {
    expect(isEmail("guru@sekolah.sch.id")).toBe(true);
    expect(isEmail("guru@sekolah")).toBe(false);
    expect(isPhone("0812-3456-7890")).toBe(true);
    expect(isPhone("abc")).toBe(false);
  });

  it("memvalidasi tanggal ISO", () => {
    expect(isValidDateOnly("2026-11-27")).toBe(true);
    expect(isValidDateOnly("2026-02-31")).toBe(false);
  });

  it("membuat slug yang aman", () => {
    expect(slugify("SMA Negeri 1 Pasirjambu!")).toBe("sma-negeri-1-pasirjambu");
  });

  it("mencegah formula injection pada CSV", () => {
    expect(csvSafe("=HYPERLINK(...)")).toBe("'=HYPERLINK(...)");
    expect(csvSafe("teks, dengan koma")).toBe('"teks, dengan koma"');
    expect(csvSafe('kutip "dalam"')).toBe('"kutip ""dalam"""');
  });
});
