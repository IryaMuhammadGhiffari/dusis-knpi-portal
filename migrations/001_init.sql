-- DUSIS & KNPI Pasirjambu Goes to School Portal
-- Skema awal PostgreSQL: sekolah, pengguna, laporan, riwayat, kuesioner, sesi, audit.

CREATE TABLE IF NOT EXISTS schools (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  level TEXT NOT NULL CHECK (level IN ('SMP/MTs', 'SMA/SMK/MA')),
  address TEXT,
  pic_name TEXT,
  pic_phone TEXT,
  pic_email TEXT,
  visit_date DATE,
  visit_status TEXT NOT NULL DEFAULT 'belum_dikonfirmasi'
    CHECK (visit_status IN ('belum_dikonfirmasi', 'terkonfirmasi', 'terlaksana')),
  participant_count INTEGER NOT NULL DEFAULT 0 CHECK (participant_count >= 0),
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_schools_visit_status ON schools (visit_status);
CREATE INDEX IF NOT EXISTS idx_schools_level ON schools (level);

CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('super_admin', 'tim_dusis', 'panitia_kunjungan', 'pic_sekolah')),
  school_id INTEGER REFERENCES schools (id) ON DELETE SET NULL,
  is_active INTEGER NOT NULL DEFAULT 1 CHECK (is_active IN (0, 1)),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_users_role ON users (role);
CREATE INDEX IF NOT EXISTS idx_users_school ON users (school_id);

CREATE TABLE IF NOT EXISTS reports (
  id SERIAL PRIMARY KEY,
  ticket_hash TEXT NOT NULL UNIQUE,
  ticket_hint TEXT NOT NULL,
  school_id INTEGER REFERENCES schools (id) ON DELETE SET NULL,
  is_anonymous INTEGER NOT NULL DEFAULT 0 CHECK (is_anonymous IN (0, 1)),
  reporter_name_enc TEXT,
  contact_enc TEXT,
  bullying_type TEXT NOT NULL
    CHECK (bullying_type IN ('fisik', 'verbal', 'pengucilan', 'intimidasi', 'cyberbullying', 'lainnya')),
  incident_date DATE,
  incident_time TEXT,
  location TEXT,
  description TEXT NOT NULL,
  evidence_note TEXT,
  status TEXT NOT NULL DEFAULT 'baru'
    CHECK (status IN ('baru', 'dalam_pemeriksaan', 'dirujuk', 'selesai')),
  initial_review TEXT,
  referral_target TEXT,
  referral_notes TEXT,
  handled_by INTEGER REFERENCES users (id) ON DELETE SET NULL,
  source TEXT NOT NULL DEFAULT 'web' CHECK (source IN ('web', 'qr')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_reports_school ON reports (school_id);
CREATE INDEX IF NOT EXISTS idx_reports_status ON reports (status);
CREATE INDEX IF NOT EXISTS idx_reports_type ON reports (bullying_type);
CREATE INDEX IF NOT EXISTS idx_reports_created ON reports (created_at DESC);

CREATE TABLE IF NOT EXISTS report_updates (
  id SERIAL PRIMARY KEY,
  report_id INTEGER NOT NULL REFERENCES reports (id) ON DELETE CASCADE,
  user_id INTEGER REFERENCES users (id) ON DELETE SET NULL,
  status TEXT NOT NULL
    CHECK (status IN ('baru', 'dalam_pemeriksaan', 'dirujuk', 'selesai')),
  note TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_report_updates_report ON report_updates (report_id, created_at);

CREATE TABLE IF NOT EXISTS questionnaires (
  id SERIAL PRIMARY KEY,
  school_id INTEGER REFERENCES schools (id) ON DELETE SET NULL,
  grade TEXT,
  answers TEXT NOT NULL,
  understanding_avg REAL NOT NULL,
  feedback TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_questionnaires_school ON questionnaires (school_id);
CREATE INDEX IF NOT EXISTS idx_questionnaires_created ON questionnaires (created_at DESC);

CREATE TABLE IF NOT EXISTS sessions (
  id SERIAL PRIMARY KEY,
  token_hash TEXT NOT NULL UNIQUE,
  user_id INTEGER NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  csrf_token TEXT NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions (user_id);
CREATE INDEX IF NOT EXISTS idx_sessions_expires ON sessions (expires_at);

CREATE TABLE IF NOT EXISTS audit_logs (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users (id) ON DELETE SET NULL,
  action TEXT NOT NULL,
  entity TEXT NOT NULL,
  entity_id INTEGER,
  meta TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_audit_created ON audit_logs (created_at DESC);

CREATE TABLE IF NOT EXISTS schema_migrations (
  id TEXT PRIMARY KEY,
  applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
