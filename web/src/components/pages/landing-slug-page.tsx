import type { JSX } from "react";
import { notFound } from "next/navigation";
import { loadLandingBySlug, loadModuleCards, loadSettings } from "@/lib/db";
import { NavBar } from "@/components/nav-bar";
import { SiteFooter } from "@/components/site-footer";
import { LandingPage } from "@/components/landing-page";
import { getDict, OG_LOCALE, type Lang } from "@/lib/i18n";
import { LINKS } from "@/lib/site";

// Landing métier (partagée entre FR et les groupes /en /es /it /de /nl).
export async function LandingSlugPage({
  slug,
  lang,
}: {
  slug: string;
  lang: Lang;
}): Promise<JSX.Element> {
  const d = await loadLandingBySlug(slug, lang);
  const settings = await loadSettings(lang);
  if (!d) notFound();
  const dict = getDict(lang);
  const nav = settings.nav ?? { links: [], cta: dict.nav_cta };
  const modules = await loadModuleCards(lang);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: d.title,
        serviceType: d.h1,
        description: d.metaDesc,
        url: d.canonical,
        provider: { "@type": "Organization", name: "BeForBuild", url: LINKS.site },
        areaServed: dict.org_area_served.map((name) => ({ "@type": "Country", name })),
        offers: {
          "@type": "Offer",
          priceCurrency: "EUR",
          description: dict.module_offer_desc,
          url: `${LINKS.site}/#pricing`,
        },
      },
      {
        "@type": "FAQPage",
        inLanguage: OG_LOCALE[lang],
        mainEntity: d.faqs.map(([q, a]) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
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
        ctaLabel={nav.cta ?? dict.nav_cta}
        ctaHref={LINKS.app}
        path={d.path}
        lang={lang}
        logoAlt="BeForBuild - Logiciel promoteur immobilier"
      />
      <LandingPage d={d} modules={modules} lang={lang} dict={dict} />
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
