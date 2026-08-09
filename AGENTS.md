# AGENTS.md

Guidance for AI coding agents working in this repo. Verified against the current codebase on 2026-08-09.

## What this project is

**BeForBuild landing site** (beforbuild.com), rebuilt as a **Cloudflare Worker** via Next.js 16 + React 19 + `@opennextjs/cloudflare` (OpenNext), exactly like the Buildoto_LP reference. Content lives in **Cloudflare D1** (`beforbuild-content`), read at request time (`force-dynamic`, `s-maxage=60`). **Editing copy = editing D1, live in ~60s, no rebuild.** The old static Cloudflare Pages site (index.html + modules/*.html) is superseded but preserved in git history for rollback.

**6 languages**: FR at the root, EN/ES/IT/DE/NL under `/en /es /it /de /nl`. FR is the source of truth; other languages fall back to FR when a row is missing.

**5 modules** (Foncier was removed for the international market): Bilan, Contrats, Planning, Documents, Commercial. Pages are served at the **historical `.html` URLs** (`/modules/bilan.html`) via rewrites, to preserve Google rankings.

## Repo layout

- **Root `/`**: D1 orchestration only. `migrations/` (schema), `scripts/` (seed/translate), `wrangler.toml` (migrations + seed only), `package.json` (npm scripts). No app code.
- **`web/`**: the actual site (Next 16 + React 19 + OpenNext). `web/wrangler.jsonc` (Worker config + D1 binding `DB` + ASSETS), `src/app`, `src/components`, `src/lib`.
- `Beforbuild_teaser/`: separate Remotion project (own toolchain, see its own CLAUDE.md).

## Commands (run from root unless noted)

```bash
npm run dev                      # site dev (cd web && next dev), D1 via getCloudflareContext()
npm run build                    # OpenNext build + type-check
npm run deploy                   # build + deploy Worker beforbuild-web (PROD)

npm run cf -- npx wrangler <args>          # wrangler WITH .env.local loaded (required, see below)
npm run cf:d1:migrate:remote               # apply migrations/*.sql to remote D1
npm run seed                               # seed FR from scripts/content_data.py (DESTRUCTIVE reset)
npm run translate -- --lang en             # seed EN (idem es/it/de/nl) from scripts/<lang>/*.json
```

**Critical gotcha (from Buildoto)**: deploy and D1 access require the **beforbuild account token** in `.env.local`. The default shell may carry the buildoto token, which breaks the D1 binding. `npm run deploy` and `scripts/with-env.sh` source `.env.local` automatically. Never run bare `wrangler` here.

- **D1 is PROD.** Same D1 serves beforbuild.com. Any UPDATE is live in ~60s. `npm run seed` / `translate.py` delete+reinsert for the target lang only (never touch other languages).

## Content model (D1, all tables have a `lang` column, default `fr`)

- **`products`** — 1 row = 1 module. Columns: slug, path (`/modules/<slug>.html`), status, sort_order, lang, name, subtitle, title, meta_desc, h1, desc, features_section_title/desc, `features` (JSON `[icon,title,desc][]`), why_title, `why_paragraphs` (JSON), faq_title, `faqs` (JSON `[[q,a]]`), cta_title/desc/subject, card_icon, card_subtitle, `card_features` (JSON), card_benefit.
- **`home_sections`** — blob JSON of the homepage (row `section_key='home'`), one per lang. Contains hero, stats, video, painpoints, why, modules_section, ia, api, process, pricing, faq, contact.
- **`prices`** — key → display/amount (EUR). Prices are FR-only by design (EUR display); `loadPrices` falls back to FR.
- **`settings`** — nav (links + cta), footer. `legal` and `company` are FR-only (verbatim).

## i18n

- No i18n library (`web/src/lib/i18n.ts`): `Lang = fr|en|es|it|de|nl`, `localizedPath/localizedUrl/languageAlternates`, `OG_LOCALE` (og:locale complet par langue). Route groups: `en/`, `es/`, `it/`, `de/`, `nl/` each with `page.tsx` + `modules/[slug]/page.tsx` delegating to `src/components/pages/*` with a `lang` prop.
- **Présélection de langue par pays** (`web/src/lib/i18n-redirect.ts`) : la home FR redirige en 307 vers `/xx` selon `cf-ipcountry` (jamais pour les bots, respecte le cookie `beforbuild_lang` posé par le sélecteur).
- **JSON-LD localisé par langue** (Organization areaServed, Person, VideoObject, SoftwareApplication, WebSite) : chaînes dans le `DICT` de `i18n.ts` + tarifs D1.
- **Corpus GEO par langue** : `/llms.txt` (FR) + `/en/llms.txt`, `/es/llms.txt`, … générés depuis `web/src/lib/llms.ts` (modules + tarifs depuis D1 localisé) ; chaque layout de langue pointe son `<link rel="llms">`.
- **FR is source of truth**: `scripts/content_data.py` (MODULES, HOME, PRICES, SETTINGS). Other languages live in `scripts/<lang>/<unit>.json` (flat path→translation maps) consumed by `scripts/translate.py`.
- **Translation workflow**: edit `scripts/<lang>/...json`, then `npm run translate -- --lang en` (validate + seed). `python3 scripts/translate.py --lang en --no-exec` writes the SQL without executing. `--dump-src` regenerates the FR dump for a language.
- **Never translate**: prices/amounts, URLs/hrefs, icon names, `name`/`slug`/`path`, `cta_subject`/`mailto_subject`, `legal`/`company` (kept FR verbatim).

## SEO preservation (critical)

- **Same URLs**: home `/` and `/modules/{bilan,contrats,planning,documents,commercial}.html` served at the exact same addresses via `web/next.config.ts` `rewrites()`. Canonical/hreflang emitted pointing to the `.html` URLs.
- **Foncier**: removed from product + sitemap + llms.txt + nav; `/modules/foncier.html` → 301 to home (all languages). Next.js emits 308 (treated as permanent by Google).
- **`sitemap.xml`, `robots.txt`, `/llms.txt`** are runtime-generated from D1 (`web/src/app/sitemap.ts`, `robots.ts`, `llms.txt/route.ts`).
- **SSR real** (`force-dynamic`): crawlers receive the full HTML.
- **CSP** in `web/next.config.ts`: strict, same as the old `_headers` (no external CDN, `img-src 'self' data:`). Keep it strict.
- JSON-LD on home (SoftwareApplication/Organization/Person/VideoObject/FAQPage) and per module (SoftwareApplication) in `src/components/pages/*`.
- `llms.txt` (GEO corpus) generated from D1.

## Where to edit what

- Module content / home copy → **D1 directly** (live ~60s) via `npm run cf -- npx wrangler d1 execute beforbuild-content --remote --command "..."` (JSON columns via `json_set(...)`), OR edit the FR source in `scripts/content_data.py` + reseed (`npm run seed` = destructive reset).
- Translations → `scripts/<lang>/*.json` then `npm run translate -- --lang <lang>`.
- Prices → `prices` table (EUR).
- Templates/structure/styles → `web/src/...` then `npm run deploy`.
- D1 schema → new file in `migrations/` then `npm run cf:d1:migrate:remote`.
- Redirects/rewrites/headers → `web/next.config.ts`.

## Style

- **Never use em dashes (`—`)** in site copy. Use a comma, colon, period, or the middle dot (`·`). Applies to D1 content and component text.
- French is the default language; all copy should be in the appropriate language per `lang`.
- Brand color `#178459` (WCAG AA maintained, ≥4.5:1). Responsive breakpoints 1024px, 768px.
- Commit messages: conventional-commits in French (`feat:`, `fix(seo):`, `fix(a11y):`, …).

## Stable links/CTAs

- Demander une démo → `https://cal.com/sebastien-mignot/rendez-vous-decouverte-avec-beforbuild.com`
- Se connecter → `https://app.beforbuild.com`
- Contact → `mailto:contact@beforbuild.com`
- Production domain: `https://beforbuild.com`
