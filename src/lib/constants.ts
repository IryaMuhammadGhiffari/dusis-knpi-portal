export const ROLES = ["super_admin", "tim_dusis", "panitia_kunjungan", "pic_sekolah"] as const;
export type Role = (typeof ROLES)[number];

export const ROLE_LABELS: Record<Role, string> = {
  super_admin: "Super Admin",
  tim_dusis: "Tim DUSIS",
  panitia_kunjungan: "Panitia Kunjungan",
  pic_sekolah: "PIC Sekolah",
};

export const LEVELS = ["SMP/MTs", "SMA/SMK/MA"] as const;
export type Level = (typeof LEVELS)[number];

export const VISIT_STATUSES = ["belum_dikonfirmasi", "terkonfirmasi", "terlaksana"] as const;
export type VisitStatus = (typeof VISIT_STATUSES)[number];

export const VISIT_STATUS_LABELS: Record<VisitStatus, string> = {
  belum_dikonfirmasi: "Belum dikonfirmasi",
  terkonfirmasi: "Terkonfirmasi",
  terlaksana: "Terlaksana",
};

export const REPORT_STATUSES = ["baru", "dalam_pemeriksaan", "dirujuk", "selesai"] as const;
export type ReportStatus = (typeof REPORT_STATUSES)[number];

export const REPORT_STATUS_LABELS: Record<ReportStatus, string> = {
  baru: "Baru",
  dalam_pemeriksaan: "Dalam pemeriksaan",
  dirujuk: "Dirujuk",
  selesai: "Selesai",
};

export const BULLYING_TYPES = [
  "fisik",
  "verbal",
  "pengucilan",
  "intimidasi",
  "cyberbullying",
  "lainnya",
] as const;
export type BullyingType = (typeof BULLYING_TYPES)[number];

export const BULLYING_TYPE_LABELS: Record<BullyingType, string> = {
  fisik: "Perundungan fisik",
  verbal: "Verbal / ejekan",
  pengucilan: "Pengucilan sosial",
  intimidasi: "Intimidasi / ancaman",
  cyberbullying: "Perundungan daring (cyberbullying)",
  lainnya: "Lainnya",
};

export const QUESTIONNAIRE_ITEMS = [
  {
    key: "q1",
    label: "Saya memahami apa itu perundungan dan bentuk-bentuknya.",
  },
  {
    key: "q2",
    label: "Saya tahu ke mana dan bagaimana cara melapor jika melihat perundungan.",
  },
  {
    key: "q3",
    label: "Saya merasa aman untuk bercerita kepada guru, guru BK, atau orang dewasa di sekolah.",
  },
  {
    key: "q4",
    label: "Saya bersedia membantu teman yang menjadi korban perundungan.",
  },
  {
    key: "q5",
    label: "Sekolah saya menanggapi laporan perundungan dengan serius.",
  },
] as const;

export const DUSIS_EMERGENCY_NOTE =
  "DUSIS bukan layanan darurat. Jika kamu atau temanmu berada dalam bahaya langsung, segera hubungi 112, orang dewasa terdekat, guru BK, atau pihak berwenang.";
