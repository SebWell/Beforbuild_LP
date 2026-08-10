import type { MetadataRoute } from "next";
import { loadPublishedPages } from "@/lib/db";
import { LANGS } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

// Sitemap généré depuis D1. Les URLs FR restent identiques à l'ancien site
// (home `/` + `/modules/<slug>.html`), enrichies de hreflang 6 langues.
export const dynamic = "force-dynamic";

const CONTENT_UPDATED = new Date("2026-08-09T00:00:00Z");

function localizedUrl(frUrl: string, lang: string): string {
  if (lang === "fr") return frUrl;
  const path = frUrl.slice(SITE_URL.length);
  if (path === "/") return `${SITE_URL}/${lang}`;
  return `${SITE_URL}/${lang}${path}`;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const frPages = await loadPublishedPages("fr");
  const entries: MetadataRoute.Sitemap = [];

  for (const p of frPages) {
    const languages: Record<string, string> = {};
    for (const lang of LANGS) {
      languages[lang] = localizedUrl(p.path, lang);
    }
    entries.push({
      url: p.path,
      lastModified: p.lastmod ? new Date(p.lastmod) : CONTENT_UPDATED,
      changeFrequency: "weekly",
      priority: p.priority,
      alternates: { languages },
    });
  }

  // Page Tarifs (contenu home, présente dans toutes les langues).
  const tarifsLanguages: Record<string, string> = {};
  for (const lang of LANGS) {
    tarifsLanguages[lang] = localizedUrl(`${SITE_URL}/tarifs`, lang);
  }
  entries.push({
    url: `${SITE_URL}/tarifs`,
    lastModified: CONTENT_UPDATED,
    changeFrequency: "monthly",
    priority: 0.7,
    alternates: { languages: tarifsLanguages },
  });

  return entries;
}
