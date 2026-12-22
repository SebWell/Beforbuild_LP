# BeForBuild — kit de marque (logo Blocs)

Identité validée : monogramme **B en petits blocs** (grille 4×5 de 13 carrés arrondis), palette **vert `#178459`**, noir `#000000`, blanc `#FFFFFF`.

Tous les logos sont vectoriels (texte converti en courbes, police Plus Jakarta Sans ExtraBold sous licence OFL), sans dépendance de police à l'exécution.

## Fichiers

| Usage | Fichier | Format |
|---|---|---|
| Logo horizontal fond clair (web, app, docs) | `svg/logo-horizontal.svg` | SVG (513×128) |
| Logo horizontal fond sombre | `svg/logo-horizontal-white.svg` | SVG (513×128) |
| Monogramme seul | `svg/logo-mark.svg`, `svg/logo-mark-white.svg` | SVG (96×96) |
| Favicon navigateur | `svg/favicon.svg` + `png/favicon-16/32/48/192/512.png` + `ico/favicon.ico` | SVG prioritaire, PNG 192, ICO 16/32/48 |
| Icône iOS | `png/apple-touch-icon-180.png` | PNG 180×180, fond vert plein |
| Icônes PWA | `png/icon-192.png`, `png/icon-512.png`, `png/icon-512-maskable.png` | PNG 192/512, maskable avec safe zone 80 % |
| Partage social (OG/Twitter) | `png/ogimage-1200x630.png` | PNG 1200×630 |
| Logo README (fond blanc opaque) | `png/logo-readme-800x240.png` | PNG 800×240 |
| PDF / DOCX / emails (fallback raster) | `png/logo-horizontal.png`, `png/logo-horizontal-white.png` | PNG 1026×256 (2×), transparent |

## Règles d'utilisation

- **Toujours privilégier le SVG** pour les logos affichés dans une interface web : net à toutes les tailles et densités.
- **PNG** pour les contextes qui n'acceptent pas le SVG : PDF, DOCX, emails, icônes PWA/iOS, image OG, README.
- **ICO multi-tailles** (16/32/48) en secours du favicon pour les navigateurs/OS anciens.
- Ne jamais utiliser le PNG 1026×256 pour un favicon : utiliser les fichiers dédiés `favicon-*` / `icon-*`.
- Le logo blanc (`*-white.*`) est réservé aux fonds sombres ; le logo noir/vert aux fonds clairs.
- Ne pas recolorer le vert de marque : `#178459` (aligné sur `--brand` de la LP, de Cloud, de Community et d'AI).
- Les anciennes propositions de logo et tous les anciens fichiers (B simple, wordmark Arial Black) ont été supprimés : seule cette identité subsiste.
