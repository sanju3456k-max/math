CREATE TABLE IF NOT EXISTS notes (
  path TEXT PRIMARY KEY,
  chapter TEXT,
  title TEXT NOT NULL,
  is_flash INTEGER NOT NULL DEFAULT 0,
  is_qbank INTEGER NOT NULL DEFAULT 0,
  tags TEXT NOT NULL DEFAULT '[]',
  headings TEXT NOT NULL DEFAULT '[]',
  content TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_notes_chapter ON notes(chapter);

CREATE TABLE IF NOT EXISTS assets (
  key TEXT PRIMARY KEY,
  mime TEXT NOT NULL,
  data_base64 TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
