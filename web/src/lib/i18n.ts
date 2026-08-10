// i18n 6 langues (sans librairie). FR à la racine ; les autres sous /en /es /it /de /nl.
// Tout le contenu éditorial vient de D1 (colonne `lang`) ; ce fichier ne porte que
// les chaînes d'UI en dur + les utilitaires de chemin localisé.

export type Lang = "fr" | "en" | "es" | "it" | "de" | "nl";
export const LANGS: Lang[] = ["fr", "en", "es", "it", "de", "nl"];
export const DEFAULT_LANG: Lang = "fr";

// Cookie de choix explicite de langue (posé par le sélecteur, lu par i18n-redirect).
export const LANG_COOKIE = "beforbuild_lang";

// Locale complète par langue (og:locale, géolocalisation du contenu).
export const OG_LOCALE: Record<Lang, string> = {
  fr: "fr_FR",
  en: "en_US",
  es: "es_ES",
  it: "it_IT",
  de: "de_DE",
  nl: "nl_NL",
};

export const LANG_HTML_LABEL: Record<Lang, string> = {
  fr: "fr",
  en: "en",
  es: "es",
  it: "it",
  de: "de",
  nl: "nl",
};

// Libellé affiché dans le sélecteur de langue (nom local de la langue).
export const LANG_NAME: Record<Lang, string> = {
  fr: "Français",
  en: "English",
  es: "Español",
  it: "Italiano",
  de: "Deutsch",
  nl: "Nederlands",
};

export function isLang(v: string | undefined | null): v is Lang {
  return LANGS.includes(v as Lang);
}

/** Préfixe un chemin interne (`/xyz`) avec `/en` quand la langue n'est pas le FR. */
export function localizedPath(path: string, lang: Lang): string {
  if (lang === "fr") return path;
  if (path === "/") return `/${lang}`;
  return `/${lang}${path}`;
}

/** URL absolue localisée (canonical, hreflang, sitemap). */
export function localizedUrl(siteUrl: string, path: string, lang: Lang): string {
  return `${siteUrl}${localizedPath(path, lang)}`;
}

/** Alternances hreflang pour une page (les 6 langues + x-default=FR). */
export function languageAlternates(siteUrl: string, path: string): Record<string, string> {
  const out: Record<string, string> = { "x-default": localizedUrl(siteUrl, path, "fr") };
  for (const lang of LANGS) {
    out[lang] = localizedUrl(siteUrl, path, lang);
  }
  return out;
}

/** Ajoute le paramètre langue à une URL vers l'app (ex. ?lang=fr|en). Toujours envoyé. */
export function withLang(url: string, lang: Lang): string {
  const sep = url.includes("?") ? "&" : "?";
  return `${url}${sep}lang=${lang}`;
}

/** Mappe un chemin entrant (`/en/...`) vers le chemin neutre + la langue. */
export function stripLangPrefix(pathname: string): { lang: Lang; path: string } {
  for (const lang of LANGS) {
    if (lang === "fr") continue;
    if (pathname === `/${lang}` || pathname === `/${lang}/`) {
      return { lang, path: "/" };
    }
    if (pathname.startsWith(`/${lang}/`)) {
      return { lang, path: pathname.slice(3) };
    }
  }
  return { lang: "fr", path: pathname };
}

// ── Dictionnaire UI (chaînes d'interface en dur). ─────────────────────────────
const DICT = {
  fr: {
    nav_modules: "Modules",
    nav_ia: "IA",
    nav_process: "Comment ça marche",
    nav_pricing: "Tarifs",
    nav_contact: "Contact",
    nav_cta: "S'inscrire",
    nav_login: "Se connecter",
    back_home: "Retour à l'accueil",
    see_modules: "Voir tous les modules",
    demo: "Demander une démo",
    contact: "Nous contacter",
    modules_other: "Découvrir les autres modules",
    footer_rights: "Tous droits réservés.",
    lang_label: "Langue",
    legal_toggle: "Informations légales",
    pricing_monthly: "Mensuel",
    pricing_annual: "Annuel",
    pricing_discount: "-15 %",
    pricing_suffix: "/mois TTC",
    org_area_served: ["France"],
    person_job: "Fondateur",
    person_knows: ["promotion immobilière", "gestion de projets immobiliers", "bilan promoteur"],
    person_desc: "17 ans d'expérience en promotion immobilière en tant que responsable de programme",
    video_name: "BeForBuild — Présentation",
    video_desc: "Découverte du logiciel promoteur immobilier BeForBuild — agents IA intégrés",
    software_desc:
      "Logiciel promoteur immobilier avec agents IA intégrés. {count} modules métier : {modules}. Agents IA (recherche intelligente, lecture automatique, assistant).",
    website_desc:
      "Logiciel promoteur immobilier avec agents IA intégrés : Bilan, Contrats, Planning, Documents, Commercial. Signature électronique. Demandez une démo.",
    aggregate_offer_desc:
      "Offre découverte 1 € pour 7 jours + 3 forfaits Solo / Team / Pro par projet, prix TTC mensuels, sans engagement. Remise -15 % en annuel et jusqu'à -50 % multi-projets.",
    offer_discovery_desc:
      "Essai 7 jours à 1 €. Accès complet aux 5 modules et à l'agent IA, sans engagement.",
    offer_solo_desc:
      "Indépendants et études foncières. 500 requêtes IA / mois, 50 signatures par projet, 2 invités en lecture seule.",
    offer_team_desc:
      "PME promotion, équipes 2-10. 4 000 requêtes IA / mois, 100 signatures par projet, invités illimités.",
    offer_pro_desc:
      "Promoteurs multi-opérations. 15 000 requêtes IA / mois, agent illimité, 200 signatures par projet, support prioritaire.",
    module_offer_desc: "Tarification par projet, sans engagement. Module inclus avec les autres modules.",
    tarifs_offer_catalog: "Forfaits BeForBuild : Solo, Team, Pro",
    tarifs_offer_desc: "Abonnement {tier} par projet en étude, sans engagement, prix TTC.",
  },
  en: {
    nav_modules: "Modules",
    nav_ia: "AI",
    nav_process: "How it works",
    nav_pricing: "Pricing",
    nav_contact: "Contact",
    nav_cta: "Sign up",
    nav_login: "Sign in",
    back_home: "Back to home",
    see_modules: "View all modules",
    demo: "Request a demo",
    contact: "Contact us",
    modules_other: "Discover the other modules",
    footer_rights: "All rights reserved.",
    lang_label: "Language",
    legal_toggle: "Legal information",
    pricing_monthly: "Monthly",
    pricing_annual: "Annual",
    pricing_discount: "-15 %",
    pricing_suffix: "/month incl. VAT",
    org_area_served: ["United States", "United Kingdom", "Ireland", "Australia", "Canada"],
    person_job: "Founder",
    person_knows: ["property development", "real estate project management", "developer financial plan"],
    person_desc: "17 years of experience in property development as a development manager",
    video_name: "BeForBuild — Presentation",
    video_desc: "Discover the BeForBuild property developer software — built-in AI agents",
    software_desc:
      "Property developer software with built-in AI agents. {count} business modules: {modules}. AI agents (smart search, automatic document reading, assistant).",
    website_desc:
      "Property developer software with built-in AI agents: Bilan, Contrats, Planning, Documents, Commercial. Electronic signature. Request a demo.",
    aggregate_offer_desc:
      "€1 discovery offer for 7 days + 3 Solo / Team / Pro plans per project, monthly prices incl. VAT, no commitment. -15% annual discount and up to -50% for multiple projects.",
    offer_discovery_desc:
      "7-day trial for €1. Full access to all 5 modules and the AI agent, no commitment.",
    offer_solo_desc:
      "Independents and land studies. 500 AI requests / month, 50 signatures per project, 2 read-only guests.",
    offer_team_desc:
      "Development SMEs, teams of 2-10. 4,000 AI requests / month, 100 signatures per project, unlimited guests.",
    offer_pro_desc:
      "Multi-project developers. 15,000 AI requests / month, unlimited agent, 200 signatures per project, priority support.",
    module_offer_desc: "Pricing per project, no commitment. Module included with the other modules.",
    tarifs_offer_catalog: "BeForBuild plans: Solo, Team, Pro",
    tarifs_offer_desc: "{tier} subscription per project under study, no commitment, VAT included.",
  },
  es: {
    nav_modules: "Módulos",
    nav_ia: "IA",
    nav_process: "Cómo funciona",
    nav_pricing: "Precios",
    nav_contact: "Contacto",
    nav_cta: "Registrarse",
    nav_login: "Iniciar sesión",
    back_home: "Volver al inicio",
    see_modules: "Ver todos los módulos",
    demo: "Solicitar una demo",
    contact: "Contactar",
    modules_other: "Descubre los otros módulos",
    footer_rights: "Todos los derechos reservados.",
    lang_label: "Idioma",
    legal_toggle: "Información legal",
    pricing_monthly: "Mensual",
    pricing_annual: "Anual",
    pricing_discount: "-15 %",
    pricing_suffix: "/mes IVA incl.",
    org_area_served: ["España"],
    person_job: "Fundador",
    person_knows: ["promoción inmobiliaria", "gestión de proyectos inmobiliarios", "cuenta de resultados del promotor"],
    person_desc: "17 años de experiencia en promoción inmobiliaria como responsable de programa",
    video_name: "BeForBuild — Presentación",
    video_desc: "Descubra el software para promotores inmobiliarios BeForBuild — agentes IA integrados",
    software_desc:
      "Software para promotores inmobiliarios con agentes IA integrados. {count} módulos de negocio: {modules}. Agentes IA (búsqueda inteligente, lectura automática de documentos, asistente).",
    website_desc:
      "Software para promotores inmobiliarios con agentes IA integrados: Bilan, Contrats, Planning, Documents, Commercial. Firma electrónica. Solicite una demo.",
    aggregate_offer_desc:
      "Oferta de descubrimiento 1 € por 7 días + 3 planes Solo / Team / Pro por proyecto, precios mensuales IVA incl., sin compromiso. Descuento del -15% anual y hasta -50% multiproyectos.",
    offer_discovery_desc:
      "Prueba de 7 días por 1 €. Acceso completo a los 5 módulos y al agente IA, sin compromiso.",
    offer_solo_desc:
      "Independientes y estudios de suelo. 500 solicitudes IA / mes, 50 firmas por proyecto, 2 invitados de solo lectura.",
    offer_team_desc:
      "Pymes de promoción, equipos de 2-10. 4.000 solicitudes IA / mes, 100 firmas por proyecto, invitados ilimitados.",
    offer_pro_desc:
      "Promotores multioperaciones. 15.000 solicitudes IA / mes, agente ilimitado, 200 firmas por proyecto, soporte prioritario.",
    module_offer_desc: "Precios por proyecto, sin compromiso. Módulo incluido con los demás módulos.",
    tarifs_offer_catalog: "Planes BeForBuild: Solo, Team, Pro",
    tarifs_offer_desc: "Suscripción {tier} por proyecto en estudio, sin compromiso, precio con IVA.",
  },
  it: {
    nav_modules: "Moduli",
    nav_ia: "IA",
    nav_process: "Come funziona",
    nav_pricing: "Prezzi",
    nav_contact: "Contatti",
    nav_cta: "Registrati",
    nav_login: "Accedi",
    back_home: "Torna alla home",
    see_modules: "Vedi tutti i moduli",
    demo: "Richiedi una demo",
    contact: "Contattaci",
    modules_other: "Scopri gli altri moduli",
    footer_rights: "Tutti i diritti riservati.",
    lang_label: "Lingua",
    legal_toggle: "Informazioni legali",
    pricing_monthly: "Mensile",
    pricing_annual: "Annuale",
    pricing_discount: "-15 %",
    pricing_suffix: "/mese IVA incl.",
    org_area_served: ["Italia"],
    person_job: "Fondatore",
    person_knows: ["promozione immobiliare", "gestione di progetti immobiliari", "bilancio di progetto"],
    person_desc: "17 anni di esperienza nella promozione immobiliare come responsabile di programma",
    video_name: "BeForBuild — Presentazione",
    video_desc: "Scoprite il software per promotori immobiliari BeForBuild — agenti IA integrati",
    software_desc:
      "Software per promotori immobiliari con agenti IA integrati. {count} moduli di business: {modules}. Agenti IA (ricerca intelligente, lettura automatica dei documenti, assistente).",
    website_desc:
      "Software per promotori immobiliari con agenti IA integrati: Bilan, Contrats, Planning, Documents, Commercial. Firma elettronica. Richiedi una demo.",
    aggregate_offer_desc:
      "Offerta di scoperta 1 € per 7 giorni + 3 piani Solo / Team / Pro per progetto, prezzi mensili IVA incl., senza impegno. Sconto del -15% annuale e fino al -50% multi-progetti.",
    offer_discovery_desc:
      "Prova di 7 giorni a 1 €. Accesso completo ai 5 moduli e all'agente IA, senza impegno.",
    offer_solo_desc:
      "Indipendenti e studi immobiliari. 500 richieste IA / mese, 50 firme per progetto, 2 ospiti in sola lettura.",
    offer_team_desc:
      "PMI di promozione, team di 2-10. 4.000 richieste IA / mese, 100 firme per progetto, ospiti illimitati.",
    offer_pro_desc:
      "Promotori multi-operazione. 15.000 richieste IA / mese, agente illimitato, 200 firme per progetto, supporto prioritario.",
    module_offer_desc: "Prezzi per progetto, senza impegno. Modulo incluso con gli altri moduli.",
    tarifs_offer_catalog: "Piani BeForBuild: Solo, Team, Pro",
    tarifs_offer_desc: "Abbonamento {tier} per progetto in studio, senza impegno, prezzo IVA inclusa.",
  },
  de: {
    nav_modules: "Module",
    nav_ia: "KI",
    nav_process: "So funktioniert es",
    nav_pricing: "Preise",
    nav_contact: "Kontakt",
    nav_cta: "Registrieren",
    nav_login: "Anmelden",
    back_home: "Zurück zur Startseite",
    see_modules: "Alle Module ansehen",
    demo: "Demo anfragen",
    contact: "Kontakt",
    modules_other: "Die anderen Module entdecken",
    footer_rights: "Alle Rechte vorbehalten.",
    lang_label: "Sprache",
    legal_toggle: "Rechtliche Hinweise",
    pricing_monthly: "Monatlich",
    pricing_annual: "Jährlich",
    pricing_discount: "-15 %",
    pricing_suffix: "/Monat inkl. MwSt.",
    org_area_served: ["Deutschland", "Österreich"],
    person_job: "Gründer",
    person_knows: ["Projektentwicklung", "Immobilienprojektmanagement", "Bauträger-Bilanz"],
    person_desc: "17 Jahre Erfahrung in der Projektentwicklung als Projektleiter",
    video_name: "BeForBuild — Präsentation",
    video_desc: "Entdecken Sie die Software für Bauträger von BeForBuild — integrierte KI-Agenten",
    software_desc:
      "Software für Bauträger mit integrierten KI-Agenten. {count} Geschäftsmodule: {modules}. KI-Agenten (intelligente Suche, automatisches Lesen von Dokumenten, Assistent).",
    website_desc:
      "Software für Bauträger mit integrierten KI-Agenten: Bilan, Contrats, Planning, Documents, Commercial. Elektronische Signatur. Demo anfragen.",
    aggregate_offer_desc:
      "Entdeckungsangebot 1 € für 7 Tage + 3 Tarife Solo / Team / Pro pro Projekt, Monatspreise inkl. MwSt., ohne Verpflichtung. -15% bei Jahreszahlung und bis zu -50% bei mehreren Projekten.",
    offer_discovery_desc:
      "7 Tage Testphase für 1 €. Voller Zugriff auf alle 5 Module und den KI-Agenten, ohne Verpflichtung.",
    offer_solo_desc:
      "Selbstständige & Bodengutachten. 500 KI-Anfragen / Monat, 50 Signaturen pro Projekt, 2 Gäste mit Lesezugriff.",
    offer_team_desc:
      "Entwicklungs-KMU, Teams von 2-10. 4.000 KI-Anfragen / Monat, 100 Signaturen pro Projekt, unbegrenzte Gäste.",
    offer_pro_desc:
      "Multi-Projekt-Bauträger. 15.000 KI-Anfragen / Monat, unbegrenzter Agent, 200 Signaturen pro Projekt, priorisierter Support.",
    module_offer_desc: "Preise pro Projekt, ohne Verpflichtung. Modul ist in den anderen Modulen enthalten.",
    tarifs_offer_catalog: "BeForBuild-Pläne: Solo, Team, Pro",
    tarifs_offer_desc: "{tier}-Abonnement pro Projekt in Studie, ohne Verpflichtung, Preis inkl. MwSt.",
  },
  nl: {
    nav_modules: "Modules",
    nav_ia: "AI",
    nav_process: "Hoe het werkt",
    nav_pricing: "Prijzen",
    nav_contact: "Contact",
    nav_cta: "Aanmelden",
    nav_login: "Inloggen",
    back_home: "Terug naar start",
    see_modules: "Alle modules bekijken",
    demo: "Demo aanvragen",
    contact: "Contact opnemen",
    modules_other: "Ontdek de andere modules",
    footer_rights: "Alle rechten voorbehouden.",
    lang_label: "Taal",
    legal_toggle: "Juridische informatie",
    pricing_monthly: "Maandelijks",
    pricing_annual: "Jaarlijks",
    pricing_discount: "-15 %",
    pricing_suffix: "/maand incl. btw",
    org_area_served: ["Nederland"],
    person_job: "Oprichter",
    person_knows: ["vastgoedontwikkeling", "beheer van vastgoedprojecten", "ontwikkelaarsbegroting"],
    person_desc: "17 jaar ervaring in vastgoedontwikkeling als projectleider",
    video_name: "BeForBuild — Presentatie",
    video_desc: "Ontdek de software voor projectontwikkelaars van BeForBuild — geïntegreerde AI-agenten",
    software_desc:
      "Software voor projectontwikkelaars met geïntegreerde AI-agenten. {count} zakelijke modules: {modules}. AI-agenten (intelligent zoeken, automatisch lezen van documenten, assistent).",
    website_desc:
      "Software voor projectontwikkelaars met geïntegreerde AI-agenten: Bilan, Contrats, Planning, Documents, Commercial. Elektronische handtekening. Demo aanvragen.",
    aggregate_offer_desc:
      "Kennismakingsaanbod €1 voor 7 dagen + 3 abonnementen Solo / Team / Pro per project, maandprijzen incl. btw, zonder verplichting. -15% bij jaarlijkse betaling en tot -50% bij meerdere projecten.",
    offer_discovery_desc:
      "7 dagen proefperiode voor €1. Volledige toegang tot alle 5 modules en de AI-agent, zonder verplichting.",
    offer_solo_desc:
      "Zelfstandigen & bodemonderzoeken. 500 AI-aanvragen / maand, 50 handtekeningen per project, 2 gasten met leesrechten.",
    offer_team_desc:
      "Ontwikkelings-kmo's, teams van 2-10. 4.000 AI-aanvragen / maand, 100 handtekeningen per project, onbeperkte gasten.",
    offer_pro_desc:
      "Multi-projectontwikkelaars. 15.000 AI-aanvragen / maand, onbeperkte agent, 200 handtekeningen per project, prioritaire ondersteuning.",
    module_offer_desc: "Prijzen per project, zonder verplichting. Module inbegrepen bij de andere modules.",
    tarifs_offer_catalog: "BeForBuild-abonnementen: Solo, Team, Pro",
    tarifs_offer_desc: "{tier}-abonnement per project in studie, zonder verplichting, prijs incl. btw.",
  },
} as const;

export type Dict = (typeof DICT)["fr"];

export function getDict(lang: Lang): Dict {
  return DICT[lang] as Dict;
}
