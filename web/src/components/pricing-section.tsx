"use client";

import { useState, type JSX } from "react";
import { Icon } from "@/components/icons";
import { withLang, type Lang } from "@/lib/i18n";

// Section pricing (offre découverte + toggle mensuel/annuel + 3 tiers).
// Reproduit exactement le comportement de l'ancien site (swap prix + href).

type Tier = {
  key: string;
  name: string;
  tagline: string;
  price_monthly: string;
  price_annual: string;
  detail_monthly: string;
  detail_annual: string;
  includes: string[];
  cta: string;
  highlighted: boolean;
  badge?: string;
};

export function PricingSection({
  pricing,
  periodLabelMonthly,
  periodLabelAnnual,
  discountLabel,
  periodSuffix,
  lang,
}: {
  pricing: {
    header_title: string;
    header_desc: string;
    discovery: { eyebrow: string; title: string; desc: string; cta: string; href: string };
    toggle_label: string;
    tiers: Tier[];
    disclaimer: string;
    custom: { text: string; cta: string };
  };
  periodLabelMonthly: string;
  periodLabelAnnual: string;
  discountLabel: string;
  periodSuffix: string;
  lang: Lang;
}): JSX.Element {
  const [period, setPeriod] = useState<"monthly" | "annual">("monthly");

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

        <div className="pricing-discovery">
          <div className="pricing-discovery-content">
            <div className="pricing-discovery-eyebrow">
              <Icon name="star" size={14} />
              {pricing.discovery.eyebrow}
            </div>
            <div
              className="pricing-discovery-title"
              dangerouslySetInnerHTML={{ __html: pricing.discovery.title }}
            />
            <p className="pricing-discovery-desc">{pricing.discovery.desc}</p>
          </div>
          <a href={withLang(pricing.discovery.href, lang)} className="btn-primary">
            {pricing.discovery.cta}
            <Icon name="arrow-right" size={14} />
          </a>
        </div>

        <div style={{ textAlign: "center" }}>
          <p style={{ fontSize: 13, color: "var(--muted)", margin: "32px 0 12px" }}>
            {pricing.toggle_label}
          </p>
          <div className="pricing-toggle" role="tablist" aria-label="Période de facturation">
            <button
              type="button"
              className={`pricing-toggle-btn${period === "monthly" ? " active" : ""}`}
              onClick={() => setPeriod("monthly")}
              aria-selected={period === "monthly"}
            >
              {periodLabelMonthly}
            </button>
            <button
              type="button"
              className={`pricing-toggle-btn${period === "annual" ? " active" : ""}`}
              onClick={() => setPeriod("annual")}
              aria-selected={period === "annual"}
            >
              {periodLabelAnnual}
              <span className="badge-discount">{discountLabel}</span>
            </button>
          </div>
        </div>

        <div className="pricing-grid">
          {pricing.tiers.map((tier) => {
            const price = period === "monthly" ? tier.price_monthly : tier.price_annual;
            const detail = period === "monthly" ? tier.detail_monthly : tier.detail_annual;
            return (
              <div key={tier.key} className={`card pricing-card${tier.highlighted ? " highlight" : ""}`}>
                {tier.badge ? <span className="badge-popular">{tier.badge}</span> : null}
                <span className="pack-name">{tier.name}</span>
                <p className="pricing-tagline">{tier.tagline}</p>
                <div className="pricing-price">
                  {price}
                  <span className="period">{periodSuffix}</span>
                </div>
                <p className="pricing-price-detail">{detail}</p>
                <div className="pack-includes">
                  {tier.includes.map((item, i) => (
                    <div className="pack-item" key={i}>
                      <Icon name="check" size={16} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
                <div className="pricing-cta">
                  <a
                    href={withLang(`https://app.beforbuild.com/register?tier=${tier.key}&period=${period}`, lang)}
                    className={tier.highlighted ? "btn-primary" : "btn-outline"}
                    style={{ width: "100%", justifyContent: "center" }}
                  >
                    {tier.cta}
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        <p className="pricing-disclaimer">{pricing.disclaimer}</p>

        <div className="pricing-custom">
          <p
            className="pricing-custom-text"
            dangerouslySetInnerHTML={{ __html: pricing.custom.text }}
          />
          <a
            href="https://cal.com/sebastien-mignot/rendez-vous-decouverte-avec-beforbuild.com"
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
