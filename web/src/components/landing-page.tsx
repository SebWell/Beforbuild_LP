import type { JSX } from "react";
import { FadeIn } from "@/components/fade-in";
import { Accordion } from "@/components/accordion";
import { Icon } from "@/components/icons";
import type { LandingData, ModuleCard } from "@/lib/db";
import { localizedPath, withLang, type Lang, type Dict } from "@/lib/i18n";
import { LINKS, calFor } from "@/lib/site";

// Page métier (landing SEO), ex. /marchand-de-biens. Reprend le design des pages modules.
export function LandingPage({
  d,
  modules,
  lang,
  dict,
}: {
  d: LandingData;
  modules: ModuleCard[];
  lang: Lang;
  dict: Dict;
}): JSX.Element {
  const p = (path: string) => localizedPath(path, lang);
  const home = p("/");

  // Préfixe les liens internes (href="/…") contenus dans du HTML D1 avec la langue.
  const localizeHtml = (html: string) =>
    html.replace(/href="\/(?!\/)/g, () => `href="${p("")}/`);

  return (
    <main>
      <header className="hero-module">
        <div className="container">
          <FadeIn>
            <a href={home} className="back-home">
              <Icon name="chevron_left" size={14} />
              {dict.back_home}
            </a>
            <h1>{d.h1}</h1>
            <p className="subtitle">{d.lead}</p>
            <p className="desc">{d.desc}</p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a href={withLang(LINKS.register, lang)} className="btn-primary">
                {dict.nav_cta}
                <Icon name="arrow-right" size={14} />
              </a>
              <a href={calFor(lang)} className="btn-outline">
                {dict.demo}
                <Icon name="arrow-right" size={14} />
              </a>
              <a href={`${home}#modules`} className="btn-outline">
                {dict.see_modules}
              </a>
            </div>
          </FadeIn>
        </div>
      </header>

      <FadeIn>
        <section className="section">
          <div className="container">
            <div className="section-header">
              <h2>{d.painsTitle}</h2>
            </div>
            <div className="painpoints-grid">
              {d.pains.map((item, i) => (
                <div key={i} className="process-card painpoint-item">
                  <div className="pp-icon">
                    <Icon name={item.icon} size={20} strokeWidth={1.5} />
                  </div>
                  <div>
                    <div className="pp-title">{item.title}</div>
                    <div className="pp-desc">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </FadeIn>

      <FadeIn>
        <section className="section section-alt">
          <div className="container">
            <div className="section-header">
              <h2>{d.highlightsTitle}</h2>
            </div>
            <div className="features-grid">
              {d.highlights.map((h, i) => (
                <div className="feature-card" key={i}>
                  <div className="feature-icon">
                    <Icon name={h.icon} size={22} />
                  </div>
                  <h3>{h.title}</h3>
                  <p>{h.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </FadeIn>

      <FadeIn>
        <section id="modules" className="section section-modules-bg">
          <div className="container">
            <div className="section-header">
              <h2>{d.modulesTitle}</h2>
              <p>{d.modulesDesc}</p>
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
          </div>
        </section>
      </FadeIn>

      <FadeIn>
        <section className="section section-alt">
          <div className="container">
            <div className="faq-container">
              <div className="section-header center">
                <h2>{d.faqTitle}</h2>
              </div>
              <Accordion items={d.faqs.map(([q, a]) => ({ q, a: localizeHtml(a) }))} />
            </div>
          </div>
        </section>
      </FadeIn>

      <FadeIn>
        <section className="cta-section">
          <div className="container">
            <div className="cta-inner">
              <h2 className="cta-title">{d.cta.title}</h2>
              <p className="cta-desc">{d.cta.desc}</p>
              <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                <a href={withLang(LINKS.register, lang)} className="btn-primary">
                  {dict.nav_cta}
                  <Icon name="arrow-right" size={14} />
                </a>
                <a href={calFor(lang)} className="btn-outline btn-outline-light">
                  {dict.demo}
                  <Icon name="arrow-right" size={14} />
                </a>
                <a href={`mailto:${LINKS.email}?subject=BeForBuild%20-%20Marchand%20de%20biens`} className="btn-outline btn-outline-light">
                  {dict.contact}
                </a>
              </div>
            </div>
          </div>
        </section>
      </FadeIn>
    </main>
  );
}
