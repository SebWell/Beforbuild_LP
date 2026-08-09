import { getCloudflareContext } from "@opennextjs/cloudflare";
import { SITE_URL } from "@/lib/site";
import { localizedUrl, type Lang } from "@/lib/i18n";

// Accès D1 (binding DB). Contenu lu à la requête (force-dynamic), cache s-maxage=60.

async function getDB(): Promise<D1Database> {
  const { env } = await getCloudflareContext({ async: true });
  return env.DB;
}

async function all<T = Record<string, unknown>>(sql: string, ...params: unknown[]): Promise<T[]> {
  const db = await getDB();
  const res = await db.prepare(sql).bind(...params).all<T>();
  return res.results ?? [];
}

async function first<T = Record<string, unknown>>(sql: string, ...params: unknown[]): Promise<T | null> {
  const db = await getDB();
  return (await db.prepare(sql).bind(...params).first<T>()) ?? null;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function parseJson<T>(raw: string | null | undefined, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

// ── Prices (montants pour JSON-LD / llms.txt) ─────────────────────────────────
export type PriceMap = Map<string, { display: string; amount: number }>;

export async function loadPrices(lang: Lang = "fr"): Promise<PriceMap> {
  const rows = await all<{ key: string; display: string; amount: number }>(
    "SELECT key, display, amount FROM prices WHERE lang = ?",
    lang,
  );
  const m: PriceMap = new Map();
  for (const r of rows) m.set(r.key, { display: r.display, amount: r.amount });
  if (m.size === 0 && lang !== "fr") return loadPrices("fr");
  return m;
}

// ── Settings (nav/footer/légal/company), repli FR ─────────────────────────────
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function loadSettings(lang: Lang = "fr"): Promise<Record<string, any>> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const m: Record<string, any> = {};
  const langs: Lang[] = lang === "fr" ? ["fr"] : ["fr", lang];
  for (const lg of langs) {
    const rows = await all<{ key: string; payload_json: string }>(
      "SELECT key, payload_json FROM settings WHERE lang = ?",
      lg,
    );
    for (const r of rows) {
      try {
        m[r.key] = JSON.parse(r.payload_json);
      } catch {}
    }
  }
  return m;
}

// ── Home (blob JSON), repli FR ────────────────────────────────────────────────
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function loadHome(lang: Lang = "fr"): Promise<Record<string, any> | null> {
  let row = await first<{ payload_json: string }>(
    "SELECT payload_json FROM home_sections WHERE section_key='home' AND lang = ? AND status='published'",
    lang,
  );
  if (!row && lang !== "fr") {
    row = await first<{ payload_json: string }>(
      "SELECT payload_json FROM home_sections WHERE section_key='home' AND lang = 'fr' AND status='published'",
    );
  }
  if (!row) return null;
  return JSON.parse(row.payload_json);
}

// ── Modules (pages satellites) ────────────────────────────────────────────────
type ModuleRow = {
  id: number;
  slug: string;
  path: string;
  name: string;
  subtitle: string;
  title: string;
  meta_desc: string;
  h1: string;
  desc: string;
  features_section_title: string;
  features_section_desc: string;
  features: string;
  why_title: string;
  why_paragraphs: string;
  faq_title: string;
  faqs: string;
  cta_title: string;
  cta_desc: string;
  cta_subject: string;
  card_icon: string;
  card_subtitle: string;
  card_features: string;
  card_benefit: string;
};

export type ModuleFeature = { icon: string; title: string; desc: string };

export type ModuleCard = {
  slug: string;
  path: string;
  name: string;
  icon: string;
  subtitle: string;
  features: string[];
  benefit: string;
};

export type ModuleData = {
  slug: string;
  path: string;
  canonical: string;
  name: string;
  subtitle: string;
  title: string;
  metaDesc: string;
  h1: string;
  desc: string;
  featuresSection: { title: string; desc: string };
  features: ModuleFeature[];
  why: { title: string; paragraphs: string[] };
  faqTitle: string;
  faqs: [string, string][];
  cta: { title: string; desc: string; subject: string };
  modulesNav: { slug: string; name: string; path: string; active: boolean }[];
  card: ModuleCard;
};

async function loadModules(lang: Lang = "fr"): Promise<ModuleRow[]> {
  const rows = await all<ModuleRow>(
    "SELECT * FROM products WHERE lang = ? AND status='published' ORDER BY sort_order, id",
    lang,
  );
  if (rows.length === 0 && lang !== "fr") return loadModules("fr");
  return rows;
}

/** Charge un module par slug avec repli FR. */
export async function loadModuleBySlug(slug: string, lang: Lang = "fr"): Promise<ModuleData | null> {
  let row = await first<ModuleRow>(
    "SELECT * FROM products WHERE slug = ? AND lang = ? AND status='published'",
    slug,
    lang,
  );
  if (!row && lang !== "fr") {
    row = await first<ModuleRow>(
      "SELECT * FROM products WHERE slug = ? AND lang = 'fr' AND status='published'",
      slug,
    );
  }
  if (!row) return null;
  const allModules = await loadModules(lang);
  const modulesNav = allModules.map((m) => ({
    slug: m.slug,
    name: m.name,
    path: m.path,
    active: m.slug === row!.slug,
  }));
  return {
    slug: row.slug,
    path: row.path,
    canonical: localizedUrl(SITE_URL, row.path, lang),
    name: row.name,
    subtitle: row.subtitle,
    title: row.title,
    metaDesc: row.meta_desc,
    h1: row.h1,
    desc: row.desc,
    featuresSection: { title: row.features_section_title, desc: row.features_section_desc },
    features: parseJson<ModuleFeature[]>(row.features, []),
    why: { title: row.why_title, paragraphs: parseJson<string[]>(row.why_paragraphs, []) },
    faqTitle: row.faq_title,
    faqs: parseJson<[string, string][]>(row.faqs, []),
    cta: { title: row.cta_title, desc: row.cta_desc, subject: row.cta_subject },
    modulesNav,
    card: {
      slug: row.slug,
      path: row.path,
      name: row.name,
      icon: row.card_icon,
      subtitle: row.card_subtitle,
      features: parseJson<string[]>(row.card_features, []),
      benefit: row.card_benefit,
    },
  };
}

/** Cartes modules pour la grille de la home. */
export async function loadModuleCards(lang: Lang = "fr"): Promise<ModuleCard[]> {
  const rows = await loadModules(lang);
  return rows.map((r) => ({
    slug: r.slug,
    path: r.path,
    name: r.name,
    icon: r.card_icon,
    subtitle: r.card_subtitle,
    features: parseJson<string[]>(r.card_features, []),
    benefit: r.card_benefit,
  }));
}

/** Liste des pages publiées (sitemap). */
export async function loadPublishedPages(lang: Lang = "fr") {
  const modules = await loadModules(lang);
  const landings = await loadLandings(lang);
  const dict = {
    home: "Accueil",
  };
  return [
    { path: localizedUrl(SITE_URL, "/", lang), title: dict.home, priority: 1, lastmod: undefined },
    ...landings.map((l) => ({
      path: localizedUrl(SITE_URL, l.path, lang),
      title: l.title,
      priority: 0.8,
      lastmod: undefined as string | undefined,
    })),
    ...modules.map((m) => ({
      path: localizedUrl(SITE_URL, m.path, lang),
      title: m.title,
      priority: 0.8,
      lastmod: undefined as string | undefined,
    })),
  ];
}

// ── Landings (pages métier SEO) ───────────────────────────────────────────────
type LandingRow = {
  id: number;
  slug: string;
  path: string;
  title: string;
  meta_desc: string;
  h1: string;
  lead: string;
  desc: string;
  pains_title: string;
  pains: string;
  modules_title: string;
  modules_desc: string;
  highlights_title: string;
  highlights: string;
  faq_title: string;
  faqs: string;
  cta_title: string;
  cta_desc: string;
};

export type LandingFeature = { icon: string; title: string; desc: string };

export type LandingData = {
  slug: string;
  path: string;
  canonical: string;
  title: string;
  metaDesc: string;
  h1: string;
  lead: string;
  desc: string;
  painsTitle: string;
  pains: LandingFeature[];
  modulesTitle: string;
  modulesDesc: string;
  highlightsTitle: string;
  highlights: LandingFeature[];
  faqTitle: string;
  faqs: [string, string][];
  cta: { title: string; desc: string };
};

async function loadLandings(lang: Lang = "fr"): Promise<LandingRow[]> {
  const rows = await all<LandingRow>(
    "SELECT * FROM landings WHERE lang = ? AND status='published' ORDER BY sort_order, id",
    lang,
  );
  if (rows.length === 0 && lang !== "fr") return loadLandings("fr");
  return rows;
}

/** Charge une landing par slug avec repli FR. */
export async function loadLandingBySlug(slug: string, lang: Lang = "fr"): Promise<LandingData | null> {
  let row = await first<LandingRow>(
    "SELECT * FROM landings WHERE slug = ? AND lang = ? AND status='published'",
    slug,
    lang,
  );
  if (!row && lang !== "fr") {
    row = await first<LandingRow>(
      "SELECT * FROM landings WHERE slug = ? AND lang = 'fr' AND status='published'",
      slug,
    );
  }
  if (!row) return null;
  return {
    slug: row.slug,
    path: row.path,
    canonical: localizedUrl(SITE_URL, row.path, lang),
    title: row.title,
    metaDesc: row.meta_desc,
    h1: row.h1,
    lead: row.lead,
    desc: row.desc,
    painsTitle: row.pains_title,
    pains: parseJson<LandingFeature[]>(row.pains, []),
    modulesTitle: row.modules_title,
    modulesDesc: row.modules_desc,
    highlightsTitle: row.highlights_title,
    highlights: parseJson<LandingFeature[]>(row.highlights, []),
    faqTitle: row.faq_title,
    faqs: parseJson<[string, string][]>(row.faqs, []),
    cta: { title: row.cta_title, desc: row.cta_desc },
  };
}

/** Slug des landings publiées (résolution du routeur racine). */
export async function landingSlugs(lang: Lang = "fr"): Promise<string[]> {
  return (await loadLandings(lang)).map((l) => l.slug);
}

/** Références landings pour le corpus GEO / llms.txt. */
export async function loadLandingRefs(lang: Lang = "fr") {
  const rows = await all<{ path: string; title: string; h1: string }>(
    "SELECT path, title, h1 FROM landings WHERE lang = ? AND status='published' ORDER BY sort_order, id",
    lang,
  );
  if (rows.length === 0 && lang !== "fr") return loadLandingRefs("fr");
  return rows;
}
