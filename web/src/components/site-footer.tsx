import type { JSX } from "react";
import { Icon } from "@/components/icons";
import { SITE_URL } from "@/lib/site";

// Pied de page + mentions légales (details/summary, comme l'ancien site).
export function SiteFooter({
  footer,
  legal,
  rights,
  legalToggle,
  lang,
}: {
  footer: { text: string; rights: string };
  legal: { editor: string; hosting: string; ip: string; registration?: string; vat?: string };
  rights: string;
  legalToggle: string;
  lang: string;
}): JSX.Element {
  return (
    <>
      <section style={{ background: "hsl(0 0% 9%)", padding: "0 0 48px" }}>
        <div className="container">
          <details>
            <summary className="legal-toggle">
              <Icon name="info" size={16} />
              {legalToggle}
            </summary>
            <div className="legal-content">
              <p style={{ margin: "0 0 12px" }}>
                <strong style={{ color: "var(--accent-fg)" }}>Éditeur du site</strong> | {legal.editor}
              </p>
              {legal.registration ? (
                <p style={{ margin: "0 0 12px" }}>
                  <strong style={{ color: "var(--accent-fg)" }}>Immatriculation</strong> | {legal.registration}
                </p>
              ) : null}
              {legal.vat ? (
                <p style={{ margin: "0 0 12px" }}>
                  <strong style={{ color: "var(--accent-fg)" }}>TVA</strong> | {legal.vat}
                </p>
              ) : null}
              <p style={{ margin: "0 0 12px" }}>
                <strong style={{ color: "var(--accent-fg)" }}>Hébergement</strong> | {legal.hosting}
              </p>
              <p style={{ margin: 0, fontSize: 13 }}>
                <strong style={{ color: "var(--accent-fg)" }}>Propriété intellectuelle</strong> | {legal.ip}
              </p>
            </div>
          </details>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container">
          {footer.text}
          <br />
          {rights}
        </div>
      </footer>
    </>
  );
}
