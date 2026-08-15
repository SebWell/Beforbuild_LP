import type { JSX } from "react";
import { notFound } from "next/navigation";
import { loadHome, loadModuleCards, loadPrices, loadSettings } from "@/lib/db";
import { NavBar } from "@/components/nav-bar";
import { SiteFooter } from "@/components/site-footer";
import { Home, type HomeData } from "@/components/home";
import { getDict, OG_LOCALE, type Lang } from "@/lib/i18n";
import { SITE_URL, COMPANY, calFor } from "@/lib/site";

// Page d'accueil (partagée entre FR et les groupes /en /es /it /de /nl).
export async function HomePage({ lang }: { lang: Lang }): Promise<JSX.Element> {
  const d = await loadHome(lang);
  const [modules, settings, prices] = await Promise.all([
    loadModuleCards(lang),
    loadSettings(lang),
    loadPrices(lang),
  ]);
  if (!d) notFound();
  const dict = getDict(lang);
  const nav = settings.nav ?? { links: [], cta: dict.nav_cta };

  // Noms des offres : tirés du contenu D1 localisé (2 forfaits paiement unique).
  const pricing = (d as HomeData).pricing;
  const offerName = (i: number) =>
    pricing?.tiers?.[i]?.name ?? ["Pro", "Scale"][i] ?? "";

  const softwareDesc = dict.software_desc
    .replace("{count}", String(modules.length))
    .replace("{modules}", modules.map((m) => m.name).join(", "));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: "BeForBuild",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        inLanguage: OG_LOCALE[lang],
        description: softwareDesc,
        url: SITE_URL,
        image: `${SITE_URL}/photos/og-image-2026.png`,
        author: { "@id": "#sebastien-mignot" },
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "EUR",
          lowPrice: String(prices.get("team")?.amount ?? 1990),
          highPrice: String(prices.get("pro")?.amount ?? 4990),
          offerCount: "2",
          description: dict.aggregate_offer_desc,
          url: `${SITE_URL}/tarifs`,
          offers: [
            { "@type": "Offer", name: offerName(0), price: String(prices.get("team")?.amount ?? 1990), priceCurrency: "EUR", description: dict.offer_team_desc, url: calFor(lang) },
            { "@type": "Offer", name: offerName(1), price: String(prices.get("pro")?.amount ?? 4990), priceCurrency: "EUR", description: dict.offer_pro_desc, url: calFor(lang) },
          ],
        },
        featureList: modules.map((m) => `${m.name} : ${m.subtitle}`),
      },
      {
        "@type": "Organization",
        name: COMPANY.brand,
        url: SITE_URL,
        logo: `${SITE_URL}/photos/logo/beforbuild.webp`,
        founder: { "@id": "#sebastien-mignot" },
        contactPoint: { "@type": "ContactPoint", email: COMPANY.email, contactType: "sales" },
        areaServed: dict.org_area_served.map((name) => ({ "@type": "Country", name })),
      },
      {
        "@type": "Person",
        "@id": "#sebastien-mignot",
        name: COMPANY.founder,
        jobTitle: dict.person_job,
        worksFor: { "@type": "Organization", name: COMPANY.brand },
        knowsAbout: dict.person_knows,
        description: dict.person_desc,
      },
      {
        "@type": "VideoObject",
        name: dict.video_name,
        description: dict.video_desc,
        contentUrl: `${SITE_URL}/teaser.mp4`,
        thumbnailUrl: `${SITE_URL}/photos/og-image-2026.png`,
        uploadDate: "2026-03-18",
      },
      {
        "@type": "FAQPage",
        inLanguage: OG_LOCALE[lang],
        mainEntity: d.faq.items.map((item: { q: string; a: string }) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a.replace(/<[^>]+>/g, ""),
          },
        })),
      },
      {
        "@type": "WebSite",
        name: "BeForBuild",
        url: SITE_URL,
        inLanguage: OG_LOCALE[lang],
        description: dict.website_desc,
        potentialAction: {
          "@type": "SearchAction",
          target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/?q={search_term_string}` },
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <NavBar
        navLinks={nav.links ?? []}
        ctaLabel={dict.nav_cta}
        loginLabel={dict.nav_login}
        path="/"
        lang={lang}
        logoAlt={d.hero?.photo_alt ?? "BeForBuild - Logiciel promoteur immobilier"}
      />
      <Home d={d as HomeData} modules={modules} lang={lang} dict={dict} />
      <SiteFooter
        footer={settings.footer ?? { text: "", rights: "" }}
        legal={settings.legal ?? { editor: "", hosting: "", ip: "" }}
        rights={dict.footer_rights}
        legalToggle={dict.legal_toggle}
        lang={lang}
      />
    </>
  );
}
