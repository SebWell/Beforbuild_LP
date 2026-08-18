import type { JSX } from "react";
import { notFound } from "next/navigation";
import { loadHome, loadModuleCards, loadSettings } from "@/lib/db";
import { NavBar } from "@/components/nav-bar";
import { SiteFooter } from "@/components/site-footer";
import { Accordion } from "@/components/accordion";
import { PricingSection } from "@/components/pricing-section";
import { getDict, OG_LOCALE, type Lang } from "@/lib/i18n";
import { SITE_URL, COMPANY } from "@/lib/site";

// Page Tarifs (FR à la racine, /en /es /it /de /nl en langues).
// Réutilise la grille pricing de la home (contenu D1) + les libellés DICT.
export async function TarifsPage({ lang }: { lang: Lang }): Promise<JSX.Element> {
  const d = await loadHome(lang);
  const [settings] = await Promise.all([loadSettings(lang)]);
  if (!d) notFound();
  const dict = getDict(lang);
  const nav = settings.nav ?? { links: [], cta: dict.nav_cta };
  const modules = await loadModuleCards(lang);

  const plan = d.pricing?.plan;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: d.pricing?.header_title ?? "Tarifs",
        url: `${SITE_URL}/tarifs`,
        inLanguage: OG_LOCALE[lang],
        provider: { "@type": "Organization", name: COMPANY.brand, url: SITE_URL },
      },
      {
        "@type": "OfferCatalog",
        name: dict.tarifs_offer_catalog,
        itemListElement: plan
          ? [
              {
                "@type": "Offer",
                name: plan.name,
                price: plan.price_onetime.replace(/[^\d]/g, ""),
                priceCurrency: "EUR",
                description: dict.offer_pro_desc,
                url: `${SITE_URL}/tarifs`,
              },
              {
                "@type": "Offer",
                name: plan.name,
                price: plan.price_annual.replace(/[^\d]/g, ""),
                priceCurrency: "EUR",
                description: dict.offer_pro_annual_desc,
                url: `${SITE_URL}/tarifs`,
              },
            ]
          : [],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <NavBar
        navLinks={nav.links ?? []}
        ctaLabel={dict.nav_cta}
        loginLabel={dict.nav_login}
        path="/tarifs"
        lang={lang}
        logoAlt="BeForBuild - Logiciel promoteur immobilier"
      />
      <main>
        <section className="section">
          <div className="container">
            <div className="section-header center" style={{ maxWidth: 720, margin: "0 auto 48px" }}>
              <h1 style={{ fontSize: 36 }}>{d.pricing?.header_title}</h1>
              <p
                style={{ color: "var(--muted)", margin: "12px auto 0" }}
                dangerouslySetInnerHTML={{ __html: d.tarifs?.intro ?? d.pricing?.header_desc }}
              />
            </div>
            <PricingSection
              pricing={d.pricing}
              onetimeLabel={dict.pricing_onetime}
              annualLabel={dict.pricing_annual}
              consumablesTitle={d.pricing?.consumables_title}
              lang={lang}
            />
          </div>
        </section>

        {d.tarifs?.faqs?.length ? (
          <section className="section section-alt">
            <div className="container">
              <div className="faq-container">
                <div className="section-header center">
                  <h2>{d.tarifs.faq_title}</h2>
                </div>
                <Accordion
                  items={(d.tarifs.faqs as [string, string][]).map(([q, a]) => ({ q, a }))}
                />
              </div>
            </div>
          </section>
        ) : null}
      </main>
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
