"use client";

import { useState, type JSX } from "react";
import { Icon } from "@/components/icons";
import { type Lang } from "@/lib/i18n";
import { calFor } from "@/lib/site";

// Section pricing : une seule offre « Pro » par projet, avec toggle paiement
// unique à vie / annuel, + consommables optionnels (crédits IA, signatures).
// L'inscription en ligne est désactivée : les CTA renvoient vers la démo.

type Plan = {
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

type Consumable = { name: string; price: string };

export function PricingSection({
  pricing,
  onetimeLabel,
  annualLabel,
  consumablesTitle,
  lang,
}: {
  pricing: {
    header_title: string;
    header_desc: string;
    plan: Plan;
    consumables_title: string;
    consumables: Consumable[];
    disclaimer: string;
    custom: { text: string; cta: string };
  };
  onetimeLabel: string;
  annualLabel: string;
  consumablesTitle: string;
  lang: Lang;
}): JSX.Element {
  const [mode, setMode] = useState<"onetime" | "annual">("onetime");
  const plan = pricing.plan;
  const isOnetime = mode === "onetime";
  const highlights = isOnetime
    ? plan.highlights_onetime ?? []
    : plan.highlights_annual ?? [];

  return (
    <section id="pricing" className="section fade-in visible">
      <div className="container">
        <div className="section-header center">
          <h2>{pricing.header_title}</h2>
          <p
            style={{ maxWidth: 680, margin: "12px auto 0", color: "var(--muted)" }}
            dangerouslySetInnerHTML={{ __html: pricing.header_desc }}
          />
        </div>

        {/* Toggle one-time / annual */}
        <div className="pricing-toggle-wrap">
          <div className="pricing-toggle" role="tablist" aria-label={consumablesTitle}>
            <button
              type="button"
              className={`pricing-toggle-btn${isOnetime ? " active" : ""}`}
              onClick={() => setMode("onetime")}
              aria-selected={isOnetime}
            >
              {onetimeLabel}
            </button>
            <button
              type="button"
              className={`pricing-toggle-btn${!isOnetime ? " active" : ""}`}
              onClick={() => setMode("annual")}
              aria-selected={!isOnetime}
            >
              {annualLabel}
            </button>
          </div>
        </div>

        {/* Carte unique Pro */}
        <div className="pricing-grid pricing-grid-single">
          <div className="card pricing-card highlight">
            <span className="pack-name">{plan.name}</span>
            <p className="pricing-tagline">{plan.tagline}</p>
            <div className="pricing-price">
              {isOnetime ? plan.price_onetime : plan.price_annual}
            </div>
            <p className="pricing-price-detail">
              {isOnetime ? plan.detail_onetime : plan.detail_annual}
            </p>
            <p className="pricing-signatures">
              {isOnetime ? plan.signatures_onetime : plan.signatures_annual}
            </p>
            <p className="pricing-credits-gift">
              <Icon name="check" size={16} />
              {isOnetime ? plan.credits_gift_onetime : plan.credits_gift_annual}
            </p>
            <div className="pack-includes">
              {(isOnetime ? plan.includes_onetime : plan.includes_annual).map((item, i) => (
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
                className="btn-primary"
                style={{ width: "100%", justifyContent: "center" }}
              >
                {isOnetime ? plan.cta_onetime : plan.cta_annual}
                <Icon name="arrow-right" size={14} />
              </a>
            </div>
          </div>
        </div>

        {/* Consommables */}
        <div className="pricing-consumables">
          <h3 className="pricing-consumables-title">{pricing.consumables_title}</h3>
          <div className="consumables-grid">
            {pricing.consumables.map((c, i) => (
              <div className="consumable-card" key={i}>
                <span className="consumable-name">{c.name}</span>
                <span className="consumable-price">{c.price}</span>
              </div>
            ))}
          </div>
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
