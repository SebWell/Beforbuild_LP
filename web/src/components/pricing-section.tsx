"use client";

import { Icon } from "@/components/icons";
import { type Lang } from "@/lib/i18n";
import { calFor } from "@/lib/site";

// Section pricing : 2 forfaits en paiement unique par projet (Team, Pro), prix HT.
// L'inscription en ligne est désactivée : les CTA renvoient vers la démo.

type Tier = {
  key: string;
  name: string;
  tagline: string;
  price: string;
  detail: string;
  includes: string[];
  highlights?: number[];
  cta: string;
  highlighted: boolean;
  badge?: string;
};

export function PricingSection({
  pricing,
  lang,
}: {
  pricing: {
    header_title: string;
    header_desc: string;
    tiers: Tier[];
    disclaimer: string;
    custom: { text: string; cta: string };
  };
  lang: Lang;
}) {
  return (
    <section id="pricing" className="section fade-in visible">
      <div className="container">
        <div className="section-header center">
          <h2>{pricing.header_title}</h2>
          <p
            style={{ maxWidth: 640, margin: "12px auto 0", color: "var(--muted)" }}
            dangerouslySetInnerHTML={{ __html: pricing.header_desc }}
          />
        </div>

        <div className="pricing-grid">
          {pricing.tiers.map((tier) => {
            const highlights = tier.highlights ?? [];
            return (
              <div key={tier.key} className={`card pricing-card${tier.highlighted ? " highlight" : ""}`}>
                {tier.badge ? <span className="badge-popular">{tier.badge}</span> : null}
                <span className="pack-name">{tier.name}</span>
                <p className="pricing-tagline">{tier.tagline}</p>
                <div className="pricing-price">
                  {tier.price}
                </div>
                <p className="pricing-price-detail">{tier.detail}</p>
                <div className="pack-includes">
                  {tier.includes.map((item, i) => (
                    <div
                      key={i}
                      className={`pack-item${highlights.includes(i) ? " pack-item-highlight" : ""}`}
                    >
                      <Icon name="check" size={16} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
                <div className="pricing-cta">
                  <a
                    href={calFor(lang)}
                    className={tier.highlighted ? "btn-primary" : "btn-outline"}
                    style={{ width: "100%", justifyContent: "center" }}
                  >
                    {tier.cta}
                    <Icon name="arrow-right" size={14} />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        <p
          className="pricing-disclaimer"
          dangerouslySetInnerHTML={{ __html: pricing.disclaimer }}
        />

        <div className="pricing-custom">
          <p
            className="pricing-custom-text"
            dangerouslySetInnerHTML={{ __html: pricing.custom.text }}
          />
          <a
            href={calFor(lang)}
            className="btn-outline"
          >
            {pricing.custom.cta}
            <Icon name="arrow-right" size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
