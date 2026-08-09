# Marketing — Internationalisation & véracité (plan de référence)

> **Document de référence qui ANNULE et REMPLACE le précédent plan d'intervention**
> (le listing « suppression totale des termes FR »). Ce document corrige la règle :
> **le FR est la référence marché et ne bouge pas** ; seul le contenu non-FR est à
> adapter. Il est volontairement explicite pour éviter les erreurs d'édition.

Dernière mise à jour : 2026-08-09 · Repo : `Beforbuild-LP` · Source de vérité FR : `scripts/content_data.py` → D1 `beforbuild-content` (live ~60s).

---

## 1. Règle générale (à respecter absolument)

| Page | Règle |
|---|---|
| **FR** (`/`, `/modules/*.html`, `/marchand-de-biens`) | **NE RIEN SUPPRIMER.** Le vocabulaire français (VEFA, TVA sur marge, CCAP/CCTP, notaire, etc.) est le vocabulaire exact du marché français. Il reste tel quel. |
| **EN / ES / IT / DE / NL** | Pour chaque terme **sans équivalent à l'étranger** : soit **substitution** par l'équivalent local/générique, soit **suppression** de la mention. Les termes à signification internationale sont simplement **traduits** (déjà fait par `translate.py`). |

**Ne PAS confondre :**
- *Traduction* = le concept existe partout, on change la langue (ex. « bilan promoteur » → « profit plan »). → Aucun travail, déjà géré.
- *Substitution* = le concept n'existe pas tel quel à l'étranger, on le remplace par un équivalent proche ou on retire la mention. → C'est l'objet de ce document.

---

## 2. Les 2 catégories à adapter en non-FR (et rien d'autre)

### Catégorie A — Termes FR sans équivalent international → substitution/omission en EN/ES/IT/DE/NL

Le **concept** existe sous une autre forme à l'étranger → **on remplace** par l'équivalent local (jamais de traduction mot à mot, qui produirait du jargon incompréhensible).

| Terme FR (garde en FR) | EN (international) | ES | IT | DE | NL |
|---|---|---|---|---|---|
| VEFA | off-plan sale / pre-construction | venta sobre plano | vendita su progetto / vendita in costruendo | Bauträgerkauf / Verkauf auf Plan | verkoop op plan |
| Appels de fonds VEFA | scheduled milestone payments | pagos por hitos | pagamenti a stati di avanzamento | Ratezahlungen nach Baufortschritt | betalingen per mijlpaal |
| CCAP / CCTP | standard contract documents | pliegos de condiciones | capitolati d'appalto | Leistungsbeschreibung / Vertragsmuster | lastenboek / algemene voorwaarden |
| DPGF | price breakdown document | desglose de precios | quadro economico | Leistungsverzeichnis | prijzenstaat |
| Garantie décennale | decennial liability (rare hors FR ; sinon omettre) | responsabilidad decenal | garanzia decennale | Gewährleistungsfrist (5 ans DE, ≠ décennale → omettre si précis) | aansprakelijkheid (omettre si précis) |
| Maître d'œuvre / MOE | project manager / design team lead | dirección facultativa | direttore dei lavori | Projektleitung | projectleider |
| BET (bureau d'études) | engineering consultant | consultor técnico | studio tecnico | Ingenieurbüro | studiebureau |
| Contrôleur technique | technical inspector | inspector técnico | collaudatore / tecnico verificatore | Prüfingenieur | technisch controleur |
| Situations de travaux | progress reports / payment applications | certificaciones de obra | stati di avanzamento (SAL) | Baufortschrittsberichte / Abschlagsrechnungen | vooruitgangsrapporten / betalingsstaten |
| Permis purgé | permit final / approval (omettre « purgé ») | licencia firme | permesso definitivo | bestandskräftige Baugenehmigung | definitieve vergunning |

### Catégorie B — Concepts 100% FR (aucun équivalent) → suppression en EN/ES/IT/DE/NL

Le concept **n'existe pas** à l'étranger → **on supprime la mention** (ou on la remplace par un concept générique non-FR).

| Terme FR (garde en FR) | Action en non-FR | Remplacement générique possible |
|---|---|---|
| TVA sur marge | Supprimer | — |
| PTZ (prêt à taux zéro) | Supprimer | « assisted loan » (si pertinent) |
| OAT / TEC10 / TEC20 | Supprimer | — |
| Règle HCSF / 35 % | Supprimer | — |
| Délai de rétractation SRU / 10 jours | Supprimer | « statutory withdrawal period » (générique) |
| Taxe d'aménagement | Supprimer | — |
| SIRENE / SIRET / INSEE | Supprimer | « company registry » |
| BODACC | Supprimer | « public company alerts » |
| RGE | Supprimer | « energy-efficiency certification » |
| FEC / Sage / Cegid (export) | Remplacer | « accounting export (CSV) » |
| J-7 / J-3 / J-1 | Remplacer | « alerts before upcoming milestones » |
| Marchand de biens (page `/marchand-de-biens`) | **Toute la page** : régime FR. Voir §3. | « house flipping » (concept universel, page à réécrire) |

---

## 3. Décisions structurelles (à trancher AVANT toute édition)

1. **Page `/marchand-de-biens`** — 2 options :
   - **Option A (recommandée)** : réécrire la page comme landing **« house flipping » universelle** (achat-rénovation-revente, concept identique partout) → ne garde le contenu FR « marchand de biens » que sur la version FR, et réécrit EN/ES/IT/DE/NL en « flipping ».
   - **Option B** : supprimer/archiver la page (301 vers home), comme le module Foncier.
   - ⚠️ En attendant, ne PAS créer d'erreurs : la landing actuelle est publiée en 6 langues, à traiter d'un bloc.

2. **Pricing TVA** — `home_sections.pricing.disclaimer` :
   - FR : garder « Prix TTC par projet (TVA française 20 % incluse) ».
   - EN/ES/IT/DE/NL : **remplacer** par « Prices per project, VAT excluded » (ou « incl. local VAT », à décider) — jamais « TVA française ».

3. **Feature « Suivi OAT »** (module Bilan) :
   - FR : garder (donnée Banque de France, marché FR).
   - EN/ES/IT/DE/NL : **supprimer** de la liste des features + remplacer par un item réel (ex. « Snapshots & version history »).

---

## 4. Items à retirer dans TOUTES les langues (y compris FR) — véracité, pas FR

Indépendant de la langue : fonctionnalités **annoncées mais non implémentées**. À corriger dans `content_data.py` + les 5 traductions.

| Item | Emplacement | Action |
|---|---|---|
| Serveur MCP (« ChatGPT, Claude, Copilot peuvent piloter BeForBuild ») | `home_sections.api.cards[1]` | Retirer ou remplacer par « API REST complète + endpoint données » (réel) |
| Import planning MS Project / Excel | `products.planning.faqs[0]` | Supprimer la FAQ (non implémenté) |
| Chemin critique | `products.planning.features[0]` + `why` | Retirer le terme (non implémenté) |
| Classification auto du type de document | `products.documents.features[2]` (OCR) + `[3]` (ZIP) | Retirer la promesse « identifie le type / classe automatiquement » |
| Recherche en langage naturel « instantanée » | `products.documents.features[4]` | Nuancer (recherche = filtre sur nom de fichier ; recherche sémantique via chat IA uniquement) |
| Formats DWG / IFC lus par OCR | `products.documents.faqs[0]` | Retirer DWG/IFC (stockés mais non lus) |
| Historisation des prix | `products.commercial.features[0]` + `faqs[0]` | Retirer « chaque modification est historisée » (non implémenté) |
| Acte authentique / notaire / conditions suspensives / acté | `products.commercial.features[1]` + `[5]` + `faqs` | Retirer (non implémenté) + terme FR |
| Documents commerciaux générés (contrat de réservation, notice, appels de fonds) | `products.commercial.features[3]` + `faqs[2]` | Retirer (non implémenté) |
| Simulations financières acquéreurs (PTZ, mensualités, frais de notaire) | `products.commercial.features[4]` | Retirer (non implémenté) + terme FR |
| Délai moyen de vente | `products.commercial.features[5]` | Retirer (non implémenté) |
| Avenants « historique complet » | `products.contrats.features[0]` | Nuancer (« suivi des avenants », pas « historique complet ») |
| Alertes échéances contrats (fin préparation, échéance phase, avenant, garantie) | `products.contrats.features[4]` | Nuancer (seules les échéances de rendus sont alertées) |
| Clauses réutilisables (bibliothèque autonome) | `products.contrats.features[2]` + `faqs[1]` | Remplacer par « templates de contrats (chapitres, articles, variables) » (réel) |
| Catalogue de templates planning (résidence, lotissement, réhabilitation) | `products.planning.features[4]` | Nuancer : « créez et appliquez vos propres templates » (le catalogue système est vide) |
| J-7 / J-3 / J-1 | `products.planning.features[3]` | Retirer les seuils (non implémentés) |
| Tableau de bord consolidé multi-projets (FAQ marchand de biens) | `landings.marchand-de-biens.faqs[2]` | Retirer (dashboard global supprimé) |
| « Bilan promoteur normé » / « structure normée du métier » | `products.bilan.features[0]`, `faqs[0]`, `home` | Remplacer par « bilan structuré avec formules automatiques » (neutre international) — à faire en toutes langues |

---

## 5. Checklist d'exécution (pour ne rien casser)

1. **Toucher uniquement les langues non-FR** pour les catégories A/B (§2). Le FR reste intact SAUF pour le §4 (véracité), où FR et non-FR sont modifiés ensemble.
2. **Fichiers** : FR → `scripts/content_data.py` (puis `npm run seed`, destructif FR uniquement). Non-FR → `scripts/<lang>/*.json` (puis `npm run translate -- --lang <lang>`).
3. **Ne jamais traduire** : prix/montants, URLs, noms d'icônes, `name`/`slug`/`path`, `cta_subject`, `legal`/`company` (FR verbatim).
4. **Style** : pas de tiret cadratin « — » (utiliser « · » ou la virgule).
5. **SEO** : ne pas toucher aux URLs (`/modules/*.html`, `/marchand-de-biens`). Canonical/hreflang se régénèrent seuls.
6. **Vérification finale** : recharger beforbuild.com (~60s), contrôler home + les 5 modules + la landing en 6 langues.

---

## 6. Exemples concrets (avant / après) — pour éviter toute ambiguïté

**Module Commercial — feature « Suivi des réservations et actes » :**

| Langue | Avant | Après |
|---|---|---|
| FR | « Suivez chaque lot depuis la pré-réservation jusqu'à l'acte authentique chez le notaire. Contrats de réservation, appels de fonds, levée des conditions suspensives, signature notariée… » | **INCHANGÉ** (marché FR) |
| EN | « Track each unit from pre-reservation to notary deed. Reservation contracts, fund calls, removal of suspensive conditions, notarial signature… » | « Track each unit from pre-reservation to sale. Reservation status, scheduled payments and automatic alerts at every step. » |
| ES | « …hasta la escritura ante notario… » | « …hasta la venta. Estado de reserva, pagos programados y alertas automáticas… » |

**Module Bilan — feature « Suivi OAT » :**

| Langue | Avant | Après |
|---|---|---|
| FR | « Suivi OAT » (feature complète) | **INCHANGÉ** |
| EN/ES/IT/DE/NL | « OAT tracking / Seguimiento OAT / Monitoraggio OAT / OAT-Überwachung / OAT-tracking » | Remplacée par « Snapshots & version history / Historial de versiones / Cronologia delle versioni / Versionsverlauf / Versiegeschiedenis » |

**Page accueil — `pricing.disclaimer` :**

| Langue | Avant | Après |
|---|---|---|
| FR | « Prix TTC par projet (TVA française 20 % incluse)… » | **INCHANGÉ** |
| EN/ES/IT/DE/NL | « Prices incl. VAT (French VAT 20%)… » | « Prices per project, VAT excluded » (à confirmer) |

---

*Document de référence : toute édition du marketing international doit se conformer à ce document. En cas de doute sur un terme, conserver la version FR et demander avant de modifier les autres langues.*
