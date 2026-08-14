export const SITE_URL = "https://beforbuild.com";

// L'inscription / paiement en ligne (Stripe) est temporairement désactivée.
// Les CTA d'inscription et de forfait renvoient vers la démo (cal), en attendant
// la refonte du tunnel de paiement. `register*` pointe tous vers le calendrier.
const CAL_DEMO = "https://cal.com/sebastien-mignot/rendez-vous-decouverte-avec-beforbuild.com";
const CAL_DEMO_EN = "https://cal.com/sebastien-mignot/discovery-appointment-with-beforbuild.com";

export const LINKS = {
  site: "https://beforbuild.com",
  app: "https://app.beforbuild.com",
  register: CAL_DEMO,
  cal: CAL_DEMO,
  calEn: CAL_DEMO_EN,
  email: "contact@beforbuild.com",
  api: "https://api.beforbuild.com",
  mcp: "https://mcp.beforbuild.com/mcp",
  mcpHealth: "https://mcp.beforbuild.com/health",
  registerDiscovery: CAL_DEMO,
  registerSolo: CAL_DEMO,
  registerTeam: CAL_DEMO,
  registerPro: CAL_DEMO,
};

export const COMPANY = {
  brand: "BeForBuild",
  legalName: "MIGNOT Sébastien Cyril Alain",
  form: "Entrepreneur individuel (micro-entreprise)",
  siren: "829 062 231",
  siret: "829 062 231 00057",
  ape: "6201Z",
  apeLabel: "Programmation, conseil et autres activités informatiques",
  address: "Lieu-dit Pelven, 56610 Arradon, France",
  rneDate: "4 mai 2026",
  tva: "Franchise en base de TVA (micro-entreprise). TVA non applicable, article 293 B du CGI.",
  email: "contact@beforbuild.com",
  founder: "Sébastien Mignot",
  founderYears: 17,
};

import type { Lang } from "@/lib/i18n";

/** Lien de prise de rendez-vous selon la langue : FR = calendrier français, sinon anglais. */
export function calFor(lang: Lang): string {
  return lang === "fr" ? LINKS.cal : LINKS.calEn;
}
