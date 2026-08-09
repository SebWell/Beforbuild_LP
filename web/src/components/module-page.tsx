import type { JSX } from "react";
import { FadeIn } from "@/components/fade-in";
import { Accordion } from "@/components/accordion";
import { Icon } from "@/components/icons";
import type { ModuleData } from "@/lib/db";
import { localizedPath, withLang, type Lang, type Dict } from "@/lib/i18n";
import { LINKS, calFor } from "@/lib/site";

export function ModulePage({
  d,
  lang,
  dict,
}: {
  d: ModuleData;
  lang: Lang;
  dict: Dict;
}): JSX.Element {
  const p = (path: string) => localizedPath(path, lang);
  const home = p("/");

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
            <p className="subtitle">{d.subtitle}</p>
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
              <h2>{d.featuresSection.title}</h2>
              <p>{d.featuresSection.desc}</p>
            </div>
            <div className="features-grid">
              {d.features.map((f, i) => (
                <div className="feature-card" key={i}>
                  <div className="feature-icon">
                    <Icon name={f.icon} size={22} />
                  </div>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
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
              <h2>{d.why.title}</h2>
            </div>
            <div style={{ maxWidth: 800 }}>
              {d.why.paragraphs.map((para, i) => (
                <p className="rich-p" key={i}>
                  {para}
                </p>
              ))}
            </div>
          </div>
        </section>
      </FadeIn>

      <FadeIn>
        <section className="section">
          <div className="container">
            <div className="faq-container">
              <div className="section-header center">
                <h2>{d.faqTitle}</h2>
              </div>
              <Accordion items={d.faqs.map(([q, a]) => ({ q, a }))} />
            </div>
          </div>
        </section>
      </FadeIn>

      <FadeIn>
        <section className="section section-alt">
          <div className="container">
            <h2 style={{ marginBottom: 16 }}>{dict.modules_other}</h2>
            <div className="modules-nav">
              {d.modulesNav.map((m) => (
                <a href={p(m.path)} className={m.active ? "active" : ""} key={m.slug}>
                  {m.name}
                </a>
              ))}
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
                <a href={`mailto:${LINKS.email}?subject=${d.cta.subject}`} className="btn-outline btn-outline-light">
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
