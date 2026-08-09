export const SITE_URL = "https://beforbuild.com";

export const LINKS = {
  site: "https://beforbuild.com",
  app: "https://app.beforbuild.com",
  register: "https://app.beforbuild.com/register",
  cal: "https://cal.com/sebastien-mignot/rendez-vous-decouverte-avec-beforbuild.com",
  calEn: "https://cal.com/sebastien-mignot/discovery-appointment-with-beforbuild.com",
  email: "contact@beforbuild.com",
  api: "https://api.beforbuild.com",
  mcp: "https://mcp.beforbuild.com/mcp",
  mcpHealth: "https://mcp.beforbuild.com/health",
  registerDiscovery: "https://app.beforbuild.com/register?trial=discovery",
  registerSolo: "https://app.beforbuild.com/register?tier=solo",
  registerTeam: "https://app.beforbuild.com/register?tier=team",
  registerPro: "https://app.beforbuild.com/register?tier=pro",
};

export const COMPANY = {
  brand: "BeForBuild",
  status: "Société en cours d'immatriculation en France",
  email: "contact@beforbuild.com",
  founder: "Sébastien Mignot",
  founderYears: 17,
};

import type { Lang } from "@/lib/i18n";

/** Lien de prise de rendez-vous selon la langue : FR = calendrier français, sinon anglais. */
export function calFor(lang: Lang): string {
  return lang === "fr" ? LINKS.cal : LINKS.calEn;
}
