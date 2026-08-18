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
    pricing_onetime: "Paiement unique à vie",
    pricing_annual: "Annuel",
    org_area_served: ["France"],
    person_job: "Fondateur",
    person_knows: ["promotion immobilière", "gestion de projets immobiliers", "bilan promoteur"],
    person_desc: "17 ans d'expérience en promotion immobilière en tant que responsable de programme",
    video_name: "BeForBuild · Présentation",
    video_desc: "Découverte du logiciel promoteur immobilier BeForBuild · agents IA intégrés",
    software_desc:
      "Logiciel promoteur immobilier avec agents IA intégrés. {count} modules métier : {modules}. Agents IA (recherche intelligente, lecture automatique, assistant).",
    website_desc:
      "Logiciel promoteur immobilier avec agents IA intégrés : Bilan, Contrats, Planning, Documents, Commercial. Signature électronique. Demandez une démo.",
    aggregate_offer_desc:
      "Une seule offre par projet : paiement unique à vie 1 490 € HT ou abonnement annuel 690 € HT, TVA en sus. 100 € de crédits IA offerts, membres illimités, tous les modules inclus.",
    offer_discovery_desc:
      "Offre Pro par projet : paiement unique à vie 1 490 € HT. Tous les modules, 150 signatures, membres illimités, utilisation illimitée dans le temps.",
    offer_solo_desc:
      "Offre Pro par projet : paiement unique à vie 1 490 € HT. Tous les modules, 150 signatures, membres illimités, utilisation illimitée dans le temps.",
    offer_team_desc:
      "Offre Pro par projet : paiement unique à vie 1 490 € HT. Tous les modules, 150 signatures, membres illimités, utilisation illimitée dans le temps.",
    offer_pro_desc:
      "Offre Pro par projet : paiement unique à vie 1 490 € HT. Tous les modules, 150 signatures, 100 € de crédits IA offerts, membres illimités.",
    offer_pro_annual_desc: "Offre Pro par projet : abonnement annuel 690 € HT/an. Tous les modules, 50 signatures par an, 100 € de crédits IA offerts par an, membres illimités.",
    module_offer_desc: "Paiement unique par projet, prix HT. Module inclus avec les autres modules.",
    tarifs_offer_catalog: "Offre BeForBuild : Pro",
    tarifs_offer_desc: "Forfait {tier} en paiement unique par projet, prix HT.",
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
    pricing_onetime: "One-off lifetime payment",
    pricing_annual: "Annual",
    org_area_served: ["United States", "United Kingdom", "Ireland", "Australia", "Canada"],
    person_job: "Founder",
    person_knows: ["property development", "real estate project management", "developer financial plan"],
    person_desc: "17 years of experience in property development as a development manager",
    video_name: "BeForBuild · Presentation",
    video_desc: "Discover the BeForBuild property developer software · built-in AI agents",
    software_desc:
      "Property developer software with built-in AI agents. {count} business modules: {modules}. AI agents (smart search, automatic document reading, assistant).",
    website_desc:
      "Property developer software with built-in AI agents: Bilan, Contrats, Planning, Documents, Commercial. Electronic signature. Request a demo.",
    aggregate_offer_desc:
      "A single plan per project: one-off lifetime payment €1,490 excl. VAT or annual subscription €690 excl. VAT. €100 of AI credits included, unlimited members, all modules included.",
    offer_discovery_desc:
      "Pro plan per project: one-off lifetime payment €1,490 excl. VAT. All modules, 150 signatures, unlimited members, unlimited use over time.",
    offer_solo_desc:
      "Pro plan per project: one-off lifetime payment €1,490 excl. VAT. All modules, 150 signatures, unlimited members, unlimited use over time.",
    offer_team_desc:
      "Pro plan per project: one-off lifetime payment €1,490 excl. VAT. All modules, 150 signatures, unlimited members, unlimited use over time.",
    offer_pro_desc:
      "Pro plan per project: one-off lifetime payment €1,490 excl. VAT. All modules, 150 signatures, €100 of AI credits included, unlimited members.",
    offer_pro_annual_desc: "Pro plan per project: annual subscription €690 excl. VAT/year. All modules, 50 signatures per year, €100 of AI credits included each year, unlimited members.",
    module_offer_desc: "One-off payment per project, excl. VAT. Module included with the other modules.",
    tarifs_offer_catalog: "BeForBuild plan: Pro",
    tarifs_offer_desc: "{tier} plan, one-off payment per project, excl. VAT.",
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
    pricing_onetime: "Pago único de por vida",
    pricing_annual: "Anual",
    org_area_served: ["España"],
    person_job: "Fundador",
    person_knows: ["promoción inmobiliaria", "gestión de proyectos inmobiliarios", "cuenta de resultados del promotor"],
    person_desc: "17 años de experiencia en promoción inmobiliaria como responsable de programa",
    video_name: "BeForBuild · Presentación",
    video_desc: "Descubra el software para promotores inmobiliarios BeForBuild · agentes IA integrados",
    software_desc:
      "Software para promotores inmobiliarios con agentes IA integrados. {count} módulos de negocio: {modules}. Agentes IA (búsqueda inteligente, lectura automática de documentos, asistente).",
    website_desc:
      "Software para promotores inmobiliarios con agentes IA integrados: Bilan, Contrats, Planning, Documents, Commercial. Firma electrónica. Solicite una demo.",
    aggregate_offer_desc:
      "Un único plan por proyecto: pago único de por vida 1.490 € sin IVA o suscripción anual 690 € sin IVA. 100 € de créditos IA incluidos, miembros ilimitados, todos los módulos incluidos.",
    offer_discovery_desc:
      "Plan Pro por proyecto: pago único de por vida 1.490 € sin IVA. Todos los módulos, 150 firmas, miembros ilimitados, uso ilimitado en el tiempo.",
    offer_solo_desc:
      "Plan Pro por proyecto: pago único de por vida 1.490 € sin IVA. Todos los módulos, 150 firmas, miembros ilimitados, uso ilimitado en el tiempo.",
    offer_team_desc:
      "Plan Pro por proyecto: pago único de por vida 1.490 € sin IVA. Todos los módulos, 150 firmas, miembros ilimitados, uso ilimitado en el tiempo.",
    offer_pro_desc:
      "Plan Pro por proyecto: pago único de por vida 1.490 € sin IVA. Todos los módulos, 150 firmas, 100 € de créditos IA incluidos, miembros ilimitados.",
    offer_pro_annual_desc: "Plan Pro por proyecto: suscripción anual 690 € sin IVA/año. Todos los módulos, 50 firmas por año, 100 € de créditos IA incluidos cada año, miembros ilimitados.",
    module_offer_desc: "Pago único por proyecto, IVA no incl. Módulo incluido con los demás módulos.",
    tarifs_offer_catalog: "Plan de BeForBuild: Pro",
    tarifs_offer_desc: "Plan {tier} con pago único por proyecto, precio sin IVA.",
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
    pricing_onetime: "Pagamento unico a vita",
    pricing_annual: "Annuale",
    org_area_served: ["Italia"],
    person_job: "Fondatore",
    person_knows: ["promozione immobiliare", "gestione di progetti immobiliari", "bilancio di progetto"],
    person_desc: "17 anni di esperienza nella promozione immobiliare come responsabile di programma",
    video_name: "BeForBuild · Presentazione",
    video_desc: "Scoprite il software per promotori immobiliari BeForBuild · agenti IA integrati",
    software_desc:
      "Software per promotori immobiliari con agenti IA integrati. {count} moduli di business: {modules}. Agenti IA (ricerca intelligente, lettura automatica dei documenti, assistente).",
    website_desc:
      "Software per promotori immobiliari con agenti IA integrati: Bilan, Contrats, Planning, Documents, Commercial. Firma elettronica. Richiedi una demo.",
    aggregate_offer_desc:
      "Un solo piano per progetto: pagamento unico a vita 1.490 € IVA esclusa o abbonamento annuale 690 € IVA esclusa. 100 € di crediti IA inclusi, membri illimitati, tutti i moduli inclusi.",
    offer_discovery_desc:
      "Piano Pro per progetto: pagamento unico a vita 1.490 € IVA esclusa. Tutti i moduli, 150 firme, membri illimitati, utilizzo illimitato nel tempo.",
    offer_solo_desc:
      "Piano Pro per progetto: pagamento unico a vita 1.490 € IVA esclusa. Tutti i moduli, 150 firme, membri illimitati, utilizzo illimitato nel tempo.",
    offer_team_desc:
      "Piano Pro per progetto: pagamento unico a vita 1.490 € IVA esclusa. Tutti i moduli, 150 firme, membri illimitati, utilizzo illimitato nel tempo.",
    offer_pro_desc:
      "Piano Pro per progetto: pagamento unico a vita 1.490 € IVA esclusa. Tutti i moduli, 150 firme, 100 € di crediti IA inclusi, membri illimitati.",
    offer_pro_annual_desc: "Piano Pro per progetto: abbonamento annuale 690 € IVA esclusa/anno. Tutti i moduli, 50 firme all'anno, 100 € di crediti IA inclusi ogni anno, membri illimitati.",
    module_offer_desc: "Pagamento unico per progetto, IVA esclusa. Modulo incluso con gli altri moduli.",
    tarifs_offer_catalog: "Piano di BeForBuild: Pro",
    tarifs_offer_desc: "Piano {tier} con pagamento unico per progetto, prezzo IVA esclusa.",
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
    pricing_onetime: "Einmalige Lebenszahlung",
    pricing_annual: "Jährlich",
    org_area_served: ["Deutschland", "Österreich"],
    person_job: "Gründer",
    person_knows: ["Projektentwicklung", "Immobilienprojektmanagement", "Bauträger-Bilanz"],
    person_desc: "17 Jahre Erfahrung in der Projektentwicklung als Projektleiter",
    video_name: "BeForBuild · Präsentation",
    video_desc: "Entdecken Sie die Software für Bauträger von BeForBuild · integrierte KI-Agenten",
    software_desc:
      "Software für Bauträger mit integrierten KI-Agenten. {count} Geschäftsmodule: {modules}. KI-Agenten (intelligente Suche, automatisches Lesen von Dokumenten, Assistent).",
    website_desc:
      "Software für Bauträger mit integrierten KI-Agenten: Bilan, Contrats, Planning, Documents, Commercial. Elektronische Signatur. Demo anfragen.",
    aggregate_offer_desc:
      "Ein einziger Plan pro Projekt: einmalige Lebenszahlung 1.490 € zzgl. MwSt. oder Jahresabo 690 € zzgl. MwSt. 100 € KI-Credits inklusive, unbegrenzte Mitglieder, alle Module enthalten.",
    offer_discovery_desc:
      "Pro-Plan pro Projekt: einmalige Lebenszahlung 1.490 € zzgl. MwSt. Alle Module, 150 Signaturen, unbegrenzte Mitglieder, unbegrenzte Nutzung.",
    offer_solo_desc:
      "Pro-Plan pro Projekt: einmalige Lebenszahlung 1.490 € zzgl. MwSt. Alle Module, 150 Signaturen, unbegrenzte Mitglieder, unbegrenzte Nutzung.",
    offer_team_desc:
      "Pro-Plan pro Projekt: einmalige Lebenszahlung 1.490 € zzgl. MwSt. Alle Module, 150 Signaturen, unbegrenzte Mitglieder, unbegrenzte Nutzung.",
    offer_pro_desc:
      "Pro-Plan pro Projekt: einmalige Lebenszahlung 1.490 € zzgl. MwSt. Alle Module, 150 Signaturen, 100 € KI-Credits inklusive, unbegrenzte Mitglieder.",
    offer_pro_annual_desc: "Pro-Plan pro Projekt: Jahresabo 690 € zzgl. MwSt./Jahr. Alle Module, 50 Signaturen pro Jahr, 100 € KI-Credits pro Jahr, unbegrenzte Mitglieder.",
    module_offer_desc: "Einmalige Zahlung pro Projekt, zzgl. MwSt. Modul ist in den anderen Modulen enthalten.",
    tarifs_offer_catalog: "BeForBuild-Plan: Pro",
    tarifs_offer_desc: "{tier}-Plan mit einmaliger Zahlung pro Projekt, Preis zzgl. MwSt.",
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
    pricing_onetime: "Eenmalige levenslange betaling",
    pricing_annual: "Jaarlijks",
    org_area_served: ["Nederland"],
    person_job: "Oprichter",
    person_knows: ["vastgoedontwikkeling", "beheer van vastgoedprojecten", "ontwikkelaarsbegroting"],
    person_desc: "17 jaar ervaring in vastgoedontwikkeling als projectleider",
    video_name: "BeForBuild · Presentatie",
    video_desc: "Ontdek de software voor projectontwikkelaars van BeForBuild · geïntegreerde AI-agenten",
    software_desc:
      "Software voor projectontwikkelaars met geïntegreerde AI-agenten. {count} zakelijke modules: {modules}. AI-agenten (intelligent zoeken, automatisch lezen van documenten, assistent).",
    website_desc:
      "Software voor projectontwikkelaars met geïntegreerde AI-agenten: Bilan, Contrats, Planning, Documents, Commercial. Elektronische handtekening. Demo aanvragen.",
    aggregate_offer_desc:
      "Eén enkel plan per project: eenmalige levenslange betaling €1.490 excl. btw of jaarlijks abonnement €690 excl. btw. €100 AI-credits inbegrepen, onbeperkt leden, alle modules inbegrepen.",
    offer_discovery_desc:
      "Pro-plan per project: eenmalige levenslange betaling €1.490 excl. btw. Alle modules, 150 handtekeningen, onbeperkt leden, onbeperkt gebruik.",
    offer_solo_desc:
      "Pro-plan per project: eenmalige levenslange betaling €1.490 excl. btw. Alle modules, 150 handtekeningen, onbeperkt leden, onbeperkt gebruik.",
    offer_team_desc:
      "Pro-plan per project: eenmalige levenslange betaling €1.490 excl. btw. Alle modules, 150 handtekeningen, onbeperkt leden, onbeperkt gebruik.",
    offer_pro_desc:
      "Pro-plan per project: eenmalige levenslange betaling €1.490 excl. btw. Alle modules, 150 handtekeningen, €100 AI-credits inbegrepen, onbeperkt leden.",
    offer_pro_annual_desc: "Pro-abonnement per project: jaarlijks abonnement €690 excl. btw/jaar. Alle modules, 50 handtekeningen per jaar, €100 AI-credits elk jaar, onbeperkt leden.",
    module_offer_desc: "Eenmalige betaling per project, excl. btw. Module inbegrepen bij de andere modules.",
    tarifs_offer_catalog: "BeForBuild-abonnement: Pro",
    tarifs_offer_desc: "{tier}-abonnement met eenmalige betaling per project, prijs excl. btw.",
  },
} as const;

export type Dict = (typeof DICT)["fr"];

export function getDict(lang: Lang): Dict {
  return DICT[lang] as Dict;
}
