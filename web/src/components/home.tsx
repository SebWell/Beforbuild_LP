import type { JSX } from "react";
import { FadeIn } from "@/components/fade-in";
import { Accordion } from "@/components/accordion";
import { PricingSection } from "@/components/pricing-section";
import { Icon } from "@/components/icons";
import { TeaserVideo } from "@/components/teaser-video";
import type { ModuleCard } from "@/lib/db";
import { localizedPath, withLang, type Lang, type Dict } from "@/lib/i18n";
import { LINKS, calFor } from "@/lib/site";

export type HomeData = {
  hero: { badge: string; h1: string; subtitle: string; desc: string; cta_demo: string; cta_modules: string; photo_alt: string };
  stats: { val: string; label: string }[];
  video: { src: string; captions_src: string; captions_lang: string; captions_label: string };
  painpoints: { title: string; desc: string; items: { icon: string; title: string; desc: string; points: string[] }[] };
  why: {
    title: string;
    args: { icon: string; title: string; desc: string }[];
    highlights: { label: string; value: string }[];
  };
  engagement: {
    eyebrow: string;
    title: string;
    desc: string;
    phases_title: string;
    phases: { num: string; title: string; desc: string }[];
    gates_title: string;
    gates: { icon: string; title: string; desc: string }[];
    result: { title: string; desc: string };
  };
  modules_section: { title: string; desc: string; links?: { text: string; href: string }[] };
  ia: { title: string; desc: string; cards: { icon: string; title: string; desc: string }[] };
  api: { title: string; desc: string; docs_note?: string; cards: { icon: string; title: string; desc: string }[] };
  collaboration: { title: string; desc: string; cards: { icon: string; title: string; desc: string }[] };
  process: { title: string; steps: { num: string; title: string; desc: string; points: string[] }[] };
  pricing: {
    header_title: string;
    header_desc: string;
    plan: {
      name: string;
      tagline: string;
      price_onetime: string;
      price_annual: string;
      detail_onetime: string;
      detail_annual: string;
      includes_onetime: string[];
      includes_annual: string[];
      highlights_onetime?: number[];
      highlights_annual?: number[];
      signatures_onetime: string;
      signatures_annual: string;
      credits_gift_onetime: string;
      credits_gift_annual: string;
      cta_onetime: string;
      cta_annual: string;
    };
    consumables_title: string;
    consumables: { name: string; price: string }[];
    disclaimer: string;
    custom: { text: string; cta: string };
  };
  faq: { title: string; items: { q: string; a: string }[] };
  contact: { title: string; desc: string; cta_demo: string; cta_contact: string; mailto_subject: string };
};

export function Home({
  d,
  modules,
  lang,
  dict,
}: {
  d: HomeData;
  modules: ModuleCard[];
  lang: Lang;
  dict: Dict;
}): JSX.Element {
  const p = (path: string) => localizedPath(path, lang);

  return (
    <>
      <header className="hero">
        <div className="container">
          <FadeIn className="hero-grid">
            <div className="hero-content">
              <span className="badge">{d.hero.badge}</span>
              <h1>{d.hero.h1}</h1>
              <p className="hero-subtitle">{d.hero.subtitle}</p>
              <p className="hero-desc">{d.hero.desc}</p>
              <div className="hero-btns">
                <a href={calFor(lang)} className="btn-primary">
                  {dict.nav_cta}
                  <Icon name="arrow-right" size={14} />
                </a>
                <a href={calFor(lang)} className="btn-outline">
                  {d.hero.cta_demo}
                  <Icon name="arrow-right" size={14} />
                </a>
                <a href={`${p("/")}#modules`} className="btn-outline">
                  {d.hero.cta_modules}
                  <Icon name="chevron" size={14} />
                </a>
              </div>
            </div>
            <div className="hero-photo-wrap">
              <img
                src="/photos/logo/beforbuild.svg"
                alt={d.hero.photo_alt}
                width={513}
                height={128}
              />
            </div>
          </FadeIn>
          <FadeIn className="stats-grid">
            {d.stats.map((stat, i) => (
              <div className="stat-card" key={i}>
                <div className="stat-val">{stat.val}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </FadeIn>
        </div>
      </header>

      <main>
      {/* TEASER VIDEO */}
      <section className="section fade-in visible" style={{ padding: "48px 0 64px" }}>
        <div className="container" style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <TeaserVideo
            src={d.video.src}
            poster="/photos/og-image-2026.png?v=2"
            captionsSrc={d.video.captions_src}
            captionsLang={d.video.captions_lang}
            captionsLabel={d.video.captions_label}
          />
        </div>
      </section>

      {/* PAIN POINTS */}
      <FadeIn>
        <section className="section">
          <div className="container">
            <div className="section-header">
              <h2>{d.painpoints.title}</h2>
              <p>{d.painpoints.desc}</p>
            </div>
            <div className="painpoints-grid">
              {d.painpoints.items.map((item, i) => (
                <div key={i} className="process-card painpoint-item">
                  <div className="pp-icon">
                    <Icon name={item.icon} size={20} strokeWidth={1.5} />
                  </div>
                  <div>
                    <div className="pp-title">{item.title}</div>
                    <div className="pp-desc">{item.desc}</div>
                    <ul className="pp-list">
                      {item.points.map((point, j) => (
                        <li key={j}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </FadeIn>

      {/* POURQUOI BEFORBUILD */}
      <FadeIn>
        <section className="section section-alt">
          <div className="container">
            <div className="section-header">
              <h2>{d.why.title}</h2>
            </div>
            <div className="why-grid">
              <div className="why-arguments">
                {d.why.args.map((arg, i) => (
                  <div className="why-arg" key={i}>
                    <div className="why-arg-icon">
                      <Icon name={arg.icon} size={20} />
                    </div>
                    <div>
                      <div className="why-arg-title">{arg.title}</div>
                      <div className="why-arg-desc">{arg.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="why-highlights">
                {d.why.highlights.map((h, i) => (
                  <div className="highlight-item" key={i}>
                    <div className="highlight-label">{h.label}</div>
                    <div className="highlight-value">{h.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* MAITRISE DU RISQUE PAR PHASES */}
      <FadeIn>
        <section id="risk" className="section">
          <div className="container">
            <div className="section-header">
              <div className="section-eyebrow">{d.engagement.eyebrow}</div>
              <h2>{d.engagement.title}</h2>
              <p>{d.engagement.desc}</p>
            </div>

            <div className="risk-phases">
              {d.engagement.phases.map((phase, i) => (
                <div className="risk-phase" key={i}>
                  <div className="risk-phase-num">{phase.num}</div>
                  <div className="risk-phase-title">{phase.title}</div>
                  <div className="risk-phase-desc">{phase.desc}</div>
                </div>
              ))}
            </div>

            <div className="section-header risk-gates-header">
              <h3>{d.engagement.gates_title}</h3>
            </div>
            <div className="api-grid">
              {d.engagement.gates.map((gate, i) => (
                <div className="process-card api-card" key={i}>
                  <div className="api-icon">
                    <Icon name={gate.icon} size={22} />
                  </div>
                  <div>
                    <div className="process-title">{gate.title}</div>
                    <div className="process-desc">{gate.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="risk-result">
              <Icon name="shield" size={24} />
              <div>
                <div className="risk-result-title">{d.engagement.result.title}</div>
                <div className="risk-result-desc">{d.engagement.result.desc}</div>
              </div>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* MODULES */}
      <FadeIn>
        <section id="modules" className="section section-modules-bg">
          <div className="container">
            <div className="section-header">
              <h2>{d.modules_section.title}</h2>
              <p>{d.modules_section.desc}</p>
            </div>
            <div className="modules-grid-6">
              {modules.map((m) => (
                <a href={p(m.path)} className="module-card" key={m.slug}>
                  <div className="module-icon">
                    <Icon name={m.icon} size={22} />
                  </div>
                  <h3 className="module-name">{m.name}</h3>
                  <div className="module-subtitle">{m.subtitle}</div>
                  <ul className="module-features">
                    {m.features.map((f, i) => (
                      <li key={i}>
                        <Icon name="check" size={14} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="module-benefit">{m.benefit}</div>
                </a>
              ))}
            </div>
            {d.modules_section.links && d.modules_section.links.length ? (
              <p style={{ textAlign: "center", marginTop: 32, display: "flex", flexDirection: "column", gap: 6 }}>
                {d.modules_section.links.map((l, i) => (
                  <a
                    key={i}
                    href={p(l.href)}
                    style={{ color: "var(--brand-dark)", fontWeight: 600, textDecoration: "none" }}
                  >
                    {l.text}
                  </a>
                ))}
              </p>
            ) : null}
          </div>
        </section>
      </FadeIn>

      {/* SECTION IA */}
      <FadeIn>
        <section id="ia" className="ia-section">
          <div className="container">
            <div className="section-header">
              <h2>{d.ia.title}</h2>
              <p>{d.ia.desc}</p>
            </div>
            <div className="ia-features-grid">
              {d.ia.cards.map((card, i) => (
                <div className="ia-card" key={i}>
                  <div className="ia-card-icon">
                    <Icon name={card.icon} size={22} />
                  </div>
                  <div className="ia-card-title">{card.title}</div>
                  <div className="ia-card-desc">{card.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </FadeIn>

      {/* API & CONNECTIVITE */}
      <FadeIn>
        <section className="section">
          <div className="container">
            <div className="section-header">
              <h2>{d.api.title}</h2>
              <p>{d.api.desc}</p>
            </div>
            <div className="api-grid">
              {d.api.cards.map((card, i) => (
                <div className="process-card api-card" key={i}>
                  <div className="api-icon">
                    <Icon name={card.icon} size={22} />
                  </div>
                  <div>
                    <div className="process-title">{card.title}</div>
                    <div className="process-desc">{card.desc}</div>
                  </div>
                </div>
              ))}
            </div>
            {d.api.docs_note ? (
              <p style={{ textAlign: "center", color: "var(--muted)", fontSize: 14, marginTop: 24 }}>
                {d.api.docs_note}
              </p>
            ) : null}
          </div>
        </section>
      </FadeIn>

      {/* COLLABORATION */}
      <FadeIn>
        <section className="section section-alt">
          <div className="container">
            <div className="section-header">
              <h2>{d.collaboration.title}</h2>
              <p>{d.collaboration.desc}</p>
            </div>
            <div className="platform-grid">
              {d.collaboration.cards.map((card, i) => (
                <div className="process-card api-card" key={i}>
                  <div className="api-icon">
                    <Icon name={card.icon} size={22} />
                  </div>
                  <div>
                    <div className="process-title">{card.title}</div>
                    <div className="process-desc">{card.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </FadeIn>

      {/* COMMENT CA MARCHE */}
      <FadeIn>
        <section id="process" className="section">
          <div className="container">
            <div className="section-header">
              <h2>{d.process.title}</h2>
            </div>
            <div className="process-grid">
              {d.process.steps.map((step, i) => (
                <div className="process-card" key={i}>
                  <div className="process-num">{step.num}</div>
                  <div className="process-title">{step.title}</div>
                  <div className="process-desc">{step.desc}</div>
                  <ul className="pp-list">
                    {step.points.map((point, j) => (
                      <li key={j}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      </FadeIn>

      {/* PRICING */}
      <PricingSection
        pricing={d.pricing}
        onetimeLabel={dict.pricing_onetime}
        annualLabel={dict.pricing_annual}
        consumablesTitle={d.pricing.consumables_title}
        lang={lang}
      />

      {/* FAQ */}
      <FadeIn>
        <section className="section section-alt">
          <div className="container">
            <div className="faq-container">
              <div className="section-header center">
                <h2>{d.faq.title}</h2>
              </div>
              <Accordion items={d.faq.items} />
            </div>
          </div>
        </section>
      </FadeIn>

      {/* CTA / CONTACT */}
      <FadeIn>
        <section id="contact" className="cta-section">
          <div className="container">
            <div className="cta-inner">
              <h2 className="cta-title">{d.contact.title}</h2>
              <p className="cta-desc">{d.contact.desc}</p>
              <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                <a href={calFor(lang)} className="btn-primary">
                  {dict.nav_cta}
                  <Icon name="arrow-right" size={14} />
                </a>
                <a href={calFor(lang)} className="btn-outline btn-outline-light">
                  {d.contact.cta_demo}
                  <Icon name="arrow-right" size={14} />
                </a>
                <a
                  href={`mailto:${LINKS.email}?subject=${d.contact.mailto_subject}`}
                  className="btn-outline btn-outline-light"
                >
                  {d.contact.cta_contact}
                  <Icon name="mail" size={14} />
                </a>
              </div>
            </div>
          </div>
        </section>
      </FadeIn>
      </main>
    </>
  );
}
