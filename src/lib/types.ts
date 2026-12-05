import type {
  BullyingType,
  Level,
  ReportStatus,
  Role,
  VisitStatus,
} from "./constants";

export type SessionUser = {
  id: number;
  name: string;
  email: string;
  role: Role;
  school_id: number | null;
  school_name: string | null;
};

export type School = {
  id: number;
  name: string;
  slug: string;
  level: Level;
  address: string | null;
  pic_name: string | null;
  pic_phone: string | null;
  pic_email: string | null;
  visit_date: string | null;
  visit_status: VisitStatus;
  participant_count: number;
  notes: string | null;
  created_at: string;
  updated_at: string;
};

export type Report = {
  id: number;
  ticket_hash: string;
  ticket_hint: string;
  school_id: number | null;
  school_name?: string | null;
  school_slug?: string | null;
  is_anonymous: number;
  reporter_name_enc: string | null;
  contact_enc: string | null;
  bullying_type: BullyingType;
  incident_date: string | null;
  incident_time: string | null;
  location: string | null;
  description: string;
  evidence_note: string | null;
  status: ReportStatus;
  initial_review: string | null;
  referral_target: string | null;
  referral_notes: string | null;
  handled_by: number | null;
  handler_name?: string | null;
  source: "web" | "qr";
  created_at: string;
  updated_at: string;
};

export type ReportUpdate = {
  id: number;
  report_id: number;
  user_id: number | null;
  user_name?: string | null;
  status: ReportStatus;
  note: string | null;
  created_at: string;
};

export type Questionnaire = {
  id: number;
  school_id: number | null;
  school_name?: string | null;
  grade: string | null;
  answers: string;
  understanding_avg: number;
  feedback: string | null;
  created_at: string;
};

export type UserRow = {
  id: number;
  name: string;
  email: string;
  role: Role;
  school_id: number | null;
  school_name?: string | null;
  is_active: number;
  created_at: string;
};
