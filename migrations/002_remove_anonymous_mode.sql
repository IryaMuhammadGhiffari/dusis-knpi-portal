-- 002: remove anonymous mode (keep legacy data readable) + add evidence note field.
-- Safe for existing data.

ALTER TABLE reports
  ALTER COLUMN is_anonymous SET DEFAULT 0;

UPDATE reports SET is_anonymous = 0 WHERE is_anonymous IS NULL;

ALTER TABLE reports
  ADD COLUMN IF NOT EXISTS evidence_note TEXT;