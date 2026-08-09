import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { LANGS, LANG_COOKIE, type Lang } from "@/lib/i18n";

// Présélection de langue par pays (header Cloudflare CF-IPCountry).
// Sûr pour le SEO : les bots ne sont jamais redirigés (les URLs canoniques FR
// restent celles vues par Google), et le choix explicite (cookie) prime.

// Pays → langue. Les pays anglophones (marché international) → EN ; ES/IT/DE/AT/NL
// → leur langue ; tout le reste → FR (pas de redirection).
const COUNTRY_LANG: Record<string, Lang> = {
  ES: "es",
  IT: "it",
  DE: "de",
  AT: "de",
  NL: "nl",
  US: "en",
  GB: "en",
  IE: "en",
  AU: "en",
  NZ: "en",
  CA: "en",
  IN: "en",
  ZA: "en",
  SG: "en",
  PH: "en",
  MY: "en",
  NG: "en",
  GH: "en",
  KE: "en",
  PK: "en",
  ID: "en",
  AE: "en",
  MT: "en",
  JM: "en",
  TT: "en",
  BS: "en",
  BB: "en",
  GY: "en",
  BZ: "en",
  LK: "en",
};

// Crawlers / bots : jamais redirigés (SEO).
const BOTS =
  /googlebot|bingbot|slurp|duckduckbot|baiduspider|yandexbot|facebookexternalhit|twitterbot|linkedinbot|telegrambot|whatsapp|applebot|claudebot|gptbot|oai-searchbot|perplexitybot|ccbot|bytespider|sogou|semrushbot|ahrefsbot|petalbot|ia_archiver/i;

function langFromAcceptLanguage(acceptLang: string | null): Lang | null {
  if (!acceptLang) return null;
  const primary = acceptLang.split(",")[0].split(";")[0].trim().toLowerCase();
  if (primary.startsWith("en")) return "en";
  if (primary.startsWith("es")) return "es";
  if (primary.startsWith("it")) return "it";
  if (primary.startsWith("de")) return "de";
  if (primary.startsWith("nl")) return "nl";
  if (primary.startsWith("fr")) return "fr";
  return null;
}

export async function resolveAutoLang(): Promise<Lang | null> {
  let country: string | null = null;
  try {
    country = (await headers()).get("cf-ipcountry");
  } catch {}
  if (!country) {
    try {
      const { cf } = (await getCloudflareContext({ async: true })) as unknown as {
        cf?: { country?: string };
      };
      country = cf?.country ?? null;
    } catch {}
  }
  if (country) {
    const l = COUNTRY_LANG[country.toUpperCase()];
    if (l) return l;
  }
  // Repli : langue du navigateur pour les pays non mappés.
  try {
    return langFromAcceptLanguage((await headers()).get("accept-language"));
  } catch {
    return null;
  }
}

/** Redirige la home FR vers la langue du pays (307), sauf bot ou choix explicite. */
export async function maybeRedirectByCountry(): Promise<void> {
  let ua = "";
  try {
    ua = (await headers()).get("user-agent") ?? "";
  } catch {}
  if (BOTS.test(ua)) return;

  try {
    const chosen = (await cookies()).get(LANG_COOKIE)?.value;
    if (chosen && LANGS.includes(chosen as Lang)) return;
  } catch {}

  const auto = await resolveAutoLang();
  if (auto && auto !== "fr") {
    // 307 (temporaire) : le pays peut changer, et ne casse pas le SEO.
    redirect(`/${auto}`);
  }
}
