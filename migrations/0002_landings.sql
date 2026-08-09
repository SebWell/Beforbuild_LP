-- Landings : pages métier SEO (ex. /marchand-de-biens), scopées par langue.
CREATE TABLE landings (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  slug          TEXT NOT NULL,
  path          TEXT NOT NULL,
  status        TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft','published')),
  sort_order    INTEGER NOT NULL DEFAULT 0,
  lang          TEXT NOT NULL DEFAULT 'fr',
  title         TEXT NOT NULL DEFAULT '',
  meta_desc     TEXT NOT NULL DEFAULT '',
  h1            TEXT NOT NULL DEFAULT '',
  lead          TEXT NOT NULL DEFAULT '',
  desc          TEXT NOT NULL DEFAULT '',
  pains_title   TEXT NOT NULL DEFAULT '',
  pains         TEXT NOT NULL DEFAULT '[]',
  modules_title TEXT NOT NULL DEFAULT '',
  modules_desc  TEXT NOT NULL DEFAULT '',
  highlights_title TEXT NOT NULL DEFAULT '',
  highlights    TEXT NOT NULL DEFAULT '[]',
  faq_title     TEXT NOT NULL DEFAULT '',
  faqs          TEXT NOT NULL DEFAULT '[]',
  cta_title     TEXT NOT NULL DEFAULT '',
  cta_desc      TEXT NOT NULL DEFAULT ''
);
CREATE UNIQUE INDEX ux_landings_slug_lang ON landings(slug, lang);
CREATE UNIQUE INDEX ux_landings_path_lang ON landings(path, lang);
