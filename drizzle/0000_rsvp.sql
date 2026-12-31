CREATE TABLE IF NOT EXISTS wedding_rsvp (
  id TEXT PRIMARY KEY NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  attending TEXT NOT NULL CHECK(attending IN ('Yes','No')),
  guests INTEGER NOT NULL CHECK(guests >= 0),
  message TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL
);
