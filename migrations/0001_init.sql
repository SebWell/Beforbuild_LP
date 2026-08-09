-- Schéma D1 beforbuild-content.
-- Modèle « contenu en base » : produits (modules) + home_sections (blob home) +
-- prices + settings. Toutes les tables sont scopées par langue (colonne `lang`,
-- défaut 'fr'). Le FR sert de repli si une langue manque.

-- ── products : 1 ligne = 1 module (Bilan, Contrats, Planning, Documents, Commercial)
CREATE TABLE products (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  slug            TEXT NOT NULL,
  path            TEXT NOT NULL,
  status          TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft','published')),
  sort_order      INTEGER NOT NULL DEFAULT 0,
  lang            TEXT NOT NULL DEFAULT 'fr',
  name            TEXT NOT NULL,
  subtitle        TEXT NOT NULL DEFAULT '',
  title           TEXT NOT NULL DEFAULT '',
  meta_desc       TEXT NOT NULL DEFAULT '',
  h1              TEXT NOT NULL DEFAULT '',
  desc            TEXT NOT NULL DEFAULT '',
  features_section_title TEXT NOT NULL DEFAULT '',
  features_section_desc  TEXT NOT NULL DEFAULT '',
  features        TEXT NOT NULL DEFAULT '[]',
  why_title       TEXT NOT NULL DEFAULT '',
  why_paragraphs  TEXT NOT NULL DEFAULT '[]',
  faq_title       TEXT NOT NULL DEFAULT '',
  faqs            TEXT NOT NULL DEFAULT '[]',
  cta_title       TEXT NOT NULL DEFAULT '',
  cta_desc        TEXT NOT NULL DEFAULT '',
  cta_subject     TEXT NOT NULL DEFAULT '',
  card_icon       TEXT NOT NULL DEFAULT '',
  card_subtitle   TEXT NOT NULL DEFAULT '',
  card_features   TEXT NOT NULL DEFAULT '[]',
  card_benefit    TEXT NOT NULL DEFAULT ''
);
CREATE UNIQUE INDEX ux_products_slug_lang ON products(slug, lang);
CREATE UNIQUE INDEX ux_products_path_lang ON products(path, lang);

-- ── home_sections : blob JSON de la home (section_key='home')
CREATE TABLE home_sections (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  section_key  TEXT NOT NULL,
  status       TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published')),
  payload_json TEXT NOT NULL DEFAULT '{}',
  lang         TEXT NOT NULL DEFAULT 'fr'
);
CREATE UNIQUE INDEX ux_home_sections_key_lang ON home_sections(section_key, lang);

-- ── prices : clé → affichage + montant EUR (jetons {{prix:cle}})
CREATE TABLE prices (
  key     TEXT NOT NULL,
  display TEXT NOT NULL,
  amount  INTEGER NOT NULL DEFAULT 0,
  lang    TEXT NOT NULL DEFAULT 'fr',
  PRIMARY KEY (key, lang)
);

-- ── settings : nav / footer / légal / company (1 ligne = 1 groupe JSON)
CREATE TABLE settings (
  key          TEXT NOT NULL,
  payload_json TEXT NOT NULL,
  lang         TEXT NOT NULL DEFAULT 'fr',
  PRIMARY KEY (key, lang)
);
