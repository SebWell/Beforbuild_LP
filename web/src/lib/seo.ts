import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { loadHome, loadLandingBySlug, loadModuleBySlug } from "@/lib/db";
import { SITE_URL } from "@/lib/site";
import {
  LANGS,
  OG_LOCALE,
  languageAlternates,
  localizedUrl,
  type Lang,
} from "@/lib/i18n";

// Locale par langue : og:locale complet (fr_FR, en_US…) + alternates pour un
// rendu « natif » du pays sur les réseaux sociaux / moteurs.
function ogLocale(lang: Lang) {
  return {
    locale: OG_LOCALE[lang],
    alternates: { locale: LANGS.map((l) => OG_LOCALE[l]) },
  };
}

export async function getHomeMetadata(lang: Lang = "fr"): Promise<Metadata> {
  const d = await loadHome(lang);
  if (!d) return {};
  const url = localizedUrl(SITE_URL, "/", lang);
  return {
    title: d.title,
    description: d.meta_desc,
    alternates: { canonical: url, languages: languageAlternates(SITE_URL, "/") },
    openGraph: {
      title: d.og_title ?? d.title,
      description: d.og_desc ?? d.meta_desc,
      url,
      type: "website",
      siteName: "BeForBuild",
      ...ogLocale(lang),
      images: [{ url: `${SITE_URL}/photos/og-image-2026.png?v=2`, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: d.og_title ?? d.title,
      description: d.og_desc ?? d.meta_desc,
      images: [`${SITE_URL}/photos/og-image-2026.png?v=2`],
    },
    robots: { index: true, follow: true },
  };
}

export async function getLandingMetadata(slug: string, lang: Lang = "fr"): Promise<Metadata> {
  const d = await loadLandingBySlug(slug, lang);
  if (!d) notFound();
  return {
    title: d.title,
    description: d.metaDesc,
    alternates: { canonical: d.canonical, languages: languageAlternates(SITE_URL, d.path) },
    openGraph: {
      title: d.title,
      description: d.metaDesc,
      url: d.canonical,
      type: "website",
      siteName: "BeForBuild",
      ...ogLocale(lang),
      images: [{ url: `${SITE_URL}/photos/og-image-2026.png?v=2`, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: d.title,
      description: d.metaDesc,
      images: [`${SITE_URL}/photos/og-image-2026.png?v=2`],
    },
    robots: { index: true, follow: true },
  };
}

export async function getModuleMetadata(slug: string, lang: Lang = "fr"): Promise<Metadata> {
  const d = await loadModuleBySlug(slug, lang);
  if (!d) notFound();
  return {
    title: d.title,
    description: d.metaDesc,
    alternates: { canonical: d.canonical, languages: languageAlternates(SITE_URL, d.path) },
    openGraph: {
      title: d.title,
      description: d.metaDesc,
      url: d.canonical,
      type: "website",
      siteName: "BeForBuild",
      ...ogLocale(lang),
      images: [{ url: `${SITE_URL}/photos/og-image-2026.png?v=2`, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: d.title,
      description: d.metaDesc,
      images: [`${SITE_URL}/photos/og-image-2026.png?v=2`],
    },
    robots: { index: true, follow: true },
  };
}

export async function getTarifsMetadata(lang: Lang = "fr"): Promise<Metadata> {
  const d = await loadHome(lang);
  const title = d?.tarifs?.title ?? d?.pricing?.header_title ?? "Tarifs";
  const description = d?.tarifs?.meta_desc ?? d?.pricing?.header_desc?.replace(/<[^>]+>/g, "") ?? "";
  const url = localizedUrl(SITE_URL, "/tarifs", lang);
  return {
    title,
    description,
    alternates: { canonical: url, languages: languageAlternates(SITE_URL, "/tarifs") },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      siteName: "BeForBuild",
      ...ogLocale(lang),
      images: [{ url: `${SITE_URL}/photos/og-image-2026.png?v=2`, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE_URL}/photos/og-image-2026.png?v=2`],
    },
    robots: { index: true, follow: true },
  };
}
