import type { JSX } from "react";
import { notFound } from "next/navigation";
import { loadModuleBySlug, loadSettings } from "@/lib/db";
import { NavBar } from "@/components/nav-bar";
import { SiteFooter } from "@/components/site-footer";
import { ModulePage } from "@/components/module-page";
import { getDict, type Lang } from "@/lib/i18n";
import { LINKS } from "@/lib/site";

// Page module (partagée entre FR et les groupes /en /es /it /de /nl).
export async function ModuleSlugPage({
  slug,
  lang,
}: {
  slug: string;
  lang: Lang;
}): Promise<JSX.Element> {
  const d = await loadModuleBySlug(slug, lang);
  const settings = await loadSettings(lang);
  if (!d) notFound();
  const dict = getDict(lang);
  const nav = settings.nav ?? { links: [], cta: dict.nav_cta };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: `BeForBuild — Module ${d.name}`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description: d.metaDesc,
    url: d.canonical,
    image: `${LINKS.site}/photos/og-image-2026.png`,
    author: { "@type": "Organization", name: "BeForBuild", url: LINKS.site },
    offers: {
      "@type": "Offer",
      name: "BeForBuild",
      description: dict.module_offer_desc,
      url: `${LINKS.site}/#pricing`,
    },
    featureList: d.features.map((f) => f.title),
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
      <ModulePage d={d} lang={lang} dict={dict} />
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
