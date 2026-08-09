# CLAUDE.md

Guidance for Claude Code (claude.ai/code) when working in this repository.

## Writing style (IMPORTANT)

**Never use em dashes (`—`) in site copy or any content.** Use a comma, colon, period, or the middle dot (`·`) for inline separators instead. Applies everywhere: D1 content (`scripts/content_data.py`, translations) and component text in `web/src`.

## Project Overview

BeForBuild — landing page of the SaaS for property developers (beforbuild.com). 5 modules (Bilan, Contrats, Planning, Documents, Commercial), built-in AI, electronic signature. Solo (Sébastien Mignot). French copy, anti-hype voice. 6 languages: FR at root, EN/ES/IT/DE/NL under `/en /es /it /de /nl`.

**Architecture (cutover 2026-08-09):** `beforbuild.com` is served by the **Cloudflare Worker `beforbuild-web`** — a Next.js 16 + React 19 app (`web/`) deployed via `@opennextjs/cloudflare` (OpenNext). Content lives in **D1 `beforbuild-content`** (binding `DB`) and is read at request time (`force-dynamic`, `Cache-Control: s-maxage=60`). **Editing content = editing D1 directly, live in ~60s, no rebuild/redeploy.** The old static Cloudflare Pages site (index.html + modules/*.html) is superseded but preserved in git history for rollback.

**Ecosystem:** beforbuild.com (this site) · buildoto.com (services, technical twin) · app.beforbuild.com (product).

**Contact:** `contact@beforbuild.com` (git commits: `s.mignot@buildoto.com` per convention).

## Structure

```
web/                      THE SITE — Next 16 + OpenNext, deployed as Worker beforbuild-web
  src/app/                routes : / (home FR), /en /es /it /de /nl (groupes langue),
                          /modules/[slug] (pages satellites, servies en .html via rewrites),
                          sitemap.ts, robots.ts, llms.txt, media/[...path] (vidéo Range)
  src/lib/                db.ts (loaders D1), i18n.ts (6 langues), seo.ts (metadata),
                          site.ts (SITE_URL + liens stables)
  src/components/         pages/ (home-page, module-slug-page), home.tsx, module-page.tsx,
                          pricing-section.tsx, nav-bar.tsx, accordion.tsx, icons.tsx
  web/wrangler.jsonc      config du Worker (binding D1, assets)
migrations/               schéma D1 (wrangler migrations_dir)
scripts/                  content_data.py (source FR), seed_content.py, translate.py,
                          <lang>/{home,settings}.json + <lang>/modules/*.json (traductions),
                          d1_client.py, with-env.sh
wrangler.toml             config racine pour migrations + seed D1 uniquement (pas le site)
package.json CLAUDE.md AGENTS.md
```

## Commands

```bash
npm run dev      # dev local du site (cd web && next dev, contexte Cloudflare/D1)
npm run deploy   # build + déploie le Worker beforbuild-web (PROD). Source ../.env.local (token compte beforbuild).
npm run build    # build OpenNext seul (type-check)

npm run cf -- npx wrangler <args>   # wrangler avec le token CF chargé (.env.local)
npm run cf:d1:migrate:remote        # applique migrations/*.sql sur la D1 distante

# ⚠️ RESET — écrase le contenu D1 live de la langue cible. Bootstrap uniquement :
npm run seed                        # scripts/seed_content.py -> products/home/prices/settings (FR)
npm run translate -- --lang en      # scripts/translate.py -> lang='en' (idem es/it/de/nl)
```

No automated tests. Vérifier par `npm run build` + dev local (D1 via miniflare, `next dev` lit `web/.wrangler/state`) + curl.

⚠️ **Token** : déployer le Worker / parler à la D1 exige le token du **compte beforbuild** (`.env.local`). Le shell par défaut peut porter le token buildoto → le binding D1 échoue. `npm run deploy` et `scripts/with-env.sh` sourcent `.env.local`.

## Modèle de données D1 (4 tables, toutes scopées par `lang`)

- **`products`** (5) : 1 module = 1 ligne. Colonnes (slug, path `/modules/<slug>.html`, name, subtitle, title, meta_desc, h1, desc, features_section_*, why_title, faq_title, cta_*, card_*) + JSON `features` ([icon,title,desc]), `why_paragraphs`, `faqs` ([[q,a]]), `card_features`.
- **`home_sections`** : blob JSON de la home (row `section_key='home'`, lu par `loadHome`).
- **`prices`** : key → display + amount (EUR). FR-only.
- **`settings`** : nav (links + cta), footer. `legal`/`company` restent FR verbatim.

Principes : valeurs simples = colonnes ; petites listes = colonnes JSON ; pas de table d'index `pages` (le routeur cherche `/modules/<slug>.html` via `products`). Le **corpus GEO** (`/llms.txt`) est généré au runtime (pas stocké). Le contenu n'a **aucun montant en dur** dans le code (sauf FR dans `content_data.py` PRICES).

## Où éditer quoi

- **Contenu d'une page** (module ou home) → **éditer la D1 directement** (live ~60s). Ex. `npm run cf -- npx wrangler d1 execute beforbuild-content --remote --command "UPDATE products SET desc='…' WHERE slug='bilan' AND lang='fr'"`. Les colonnes JSON s'éditent avec `json_set(...)`.
- **Source FR** → `scripts/content_data.py` puis `npm run seed` (reset destructif FR).
- **Traductions** → `scripts/<lang>/…` puis `npm run translate -- --lang <lang>` (reset destructif de cette langue uniquement).
- **Templates / structure / styles** → `web/src/…` puis `npm run deploy`.
- **Schéma D1** → nouvelle migration dans `migrations/` puis `npm run cf:d1:migrate:remote`.
- **Redirections / rewrites / headers** → `web/next.config.ts`.

## Notes

- **URLs historiques préservées** : les pages modules sont servies sur `/modules/<slug>.html` via `rewrites()` de Next ; canonical/hreflang pointent vers ces URLs `.html`. Le module Foncier est supprimé : `/modules/foncier.html` → 301 vers la home (toutes langues).
- **D1 partagée = PROD** : tout reseed/UPDATE change beforbuild.com. Le seed/translate est un **reset destructif** pour la langue cible seulement.
- **CSP** : politique stricte dans `web/next.config.ts` (aucun CDN externe, `img-src 'self' data:`). La garder stricte.
- Le design est porté 1:1 de l'ancien site statique dans `web/src/app/globals.css` + composants (brand `#178459`, breakpoints 1024/768).
