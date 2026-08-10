# Marketing — Fonctionnalités en place & véracité (argumentaire de vente)

> **Ce document remplace le précédent plan d'intervention** (2026-08-09) qui listait
> des retraits. Depuis, la grande majorité des fonctionnalités ont été **implémentées**
> et déployées. Son rôle devient double :
> 1. **Inventaire des fonctionnalités réellement en place** (argumentaire de vente, FR + 5 langues).
> 2. **Véracité** : ne signaler que ce qui reste absent, pour ne jamais sur-vendre.
>
> Règle d'or : **tout ce qui est listé en section « En place » peut être vendu tel quel.**
> Tout ce qui n'est PAS dans cette liste mais présent sur le site doit être retiré ou nuancé.

Dernière mise à jour : 2026-08-10 · Repo `Beforbuild-LP` · Source de vérité FR : `scripts/content_data.py` → D1 `beforbuild-content`.

---

## 1. Fonctionnalités RÉELLEMENT EN PLACE (à vendre)

Vérifiées dans le code + la base de production (migrations appliquées). Chaque module est présenté
avec les arguments de vente et les emplacements marketing correspondants.

### Module BILAN — bilan financier promoteur

| Argument de vente | Emplacement marketing |
|---|---|
| Bilan promoteur structuré (recettes / dépenses / marge) avec formules automatiques, KPI et ratios clés | `products.bilan` (features[0]) |
| **Trésorerie temps réel** : synthèse mensuelle, détail par source, lignes, courbe cumulée, pic négatif, fonds propres nécessaires, point mort | `products.bilan` (features[1]) |
| **Appels de fonds par lot** : génération depuis l'échéancier, suivi appelé / encaissé / en attente / en retard, **lancement groupé sur tous les lots signés** | `products.bilan` (features[1]) |
| **Simulations & scénarios** : création de simulations, promotion vers le bilan actif, **comparaison côte à côte des grilles** | `products.bilan` (features[2]) |
| **Simulation rapide « Et si ? »** : marge cible → foncier max, prix de vente ajusté, faisabilité financement | (nouveau) |
| **Alertes de dépassement** avec seuils personnalisables + recomputation quotidienne | `products.bilan` (features[3]) |
| **Taux de référence par pays** (ex OAT) : Eurostat par pays UE + ECB 20Y + FRED hors UE + saisie manuelle — capacité d'emprunt acquéreur calculée avec le taux du pays du projet | `products.bilan` (feature OAT — internationalisé) |
| **Budget travaux & marketing** : engagé / facturé / payé, rattaché au bilan | `products.bilan` (features[5]) |
| Snapshots & historique des versions, comités d'engagement | (nouveau) |

### Module CONTRATS — gestion contractuelle

| Argument de vente | Emplacement marketing |
|---|---|
| Cycle de vie complet du contrat (10 statuts) : brouillon → validation interne → envoyé → signé | `products.contrats` |
| **Avenants** : création + chaîne d'avenants avec numérotation automatique | `products.contrats` (features[0]) |
| **Ordres de service (OS)** avec **signature électronique** dédiée + **ordres de facturation (OF)** | `products.contrats` (features[1]) |
| **Situations de travaux** : soumission par l'entrepreneur, **approbation/rejet par le promoteur**, retenue de garantie + **pénalités de retard calculées** automatiquement | `products.contrats` |
| **Templates de contrats WYSIWYG** : chapitres, articles, variables, annexes (CCTP, DPGF, planning, cahier des charges), workflow de validation interne | `products.contrats` (features[2]) |
| **Signature électronique intégrée** (Documenso + Yousign) : liens sécurisés, statut temps réel, archivage | `products.contrats` (features[3]) |
| **Alertes échéances** : contrats (J-30/J-7/J-1), phases, avenants, garanties + échéances de rendus (J-3/J-1) | `products.contrats` (features[4]) |
| **Délégations de signature** par contrat (montant min/max, type, dates) + pouvoirs (POA) avec KYC | `products.contrats` (features[5]) |
| Gestion des intervenants : maître d'œuvre, entreprises, BET, contrôleurs — avec **portail intervenant dédié** (soumission OS/situations/factures/rendus) | `products.contrats` (features[5]) |
| Workflow de validation des factures (étapes, BAP à signer, prêt à payer) + export comptable | — |

### Module PLANNING — planification & suivi

| Argument de vente | Emplacement marketing |
|---|---|
| **Diagramme de Gantt interactif** : glisser-déposer, redimensionnement, 3 vues (jour/mois/trimestre) | `products.planning` (features[0]) |
| **Chemin critique** (méthode CPM) : calcul automatique + surbrillance des phases critiques | `products.planning` (features[0]) |
| **Flèches de dépendances** dessinées sur le Gantt (FD, DD, FF, DF avec décalages) | `products.planning` (features[1]) |
| **Impacts en cascade** : déplacer une barre propage le décalage aux phases dépendantes (avec confirmation pour les grands décalages) | `products.planning` (features[1]) |
| Jalons avec **alertes automatiques J-n** (fenêtre personnalisable) | `products.planning` (features[3]) |
| **Baselines & comparaison** : snapshots du planning, écart en jours entre réel et prévu | `products.planning` (features[2]) |
| **Templates de planning système** : Résidence, Lotissement, Réhabilitation + vos propres modèles | `products.planning` (features[4]) |
| **Détection automatique des retards** + alertes + notifications | `products.planning` (features[3]) |
| Mode **trésorerie** : calage des flux financiers sur le planning | — |

### Module DOCUMENTS — GED intelligente

| Argument de vente | Emplacement marketing |
|---|---|
| **4 modes de vue** (grille, liste, arborescence, accordéon) | `products.documents` (features[0]) |
| **Chat IA contextuel (RAG)** : questions en langage naturel avec sources citées | `products.documents` (features[1]) |
| **OCR automatique** des PDF et images (PyMuPDF + Mistral) — scans, photos, plans rendus cherchables | `products.documents` (features[2]) |
| **Classification automatique du type de document** à partir du texte OCR | `products.documents` (features[2]+[3]) |
| **Upload ZIP avec préservation de la structure** + OCR par fichier | `products.documents` (features[3]) |
| **Types de documents personnalisables** + métadonnées | `products.documents` (features[5]) |

---

## 2. Ce qui reste ABSENT (à ne PAS vendre, à retirer ou nuancer)

| Fonctionnalité | Statut réel | Action marketing |
|---|---|---|
| Serveur **MCP** (« ChatGPT, Claude, Copilot pilotent BeForBuild ») | **Absent** (aucun `/mcp`) | Retirer → remplacer par « API REST complète + endpoint données » |
| **Import MS Project / Excel** (Planning) | Absent | Retirer la FAQ / la promesse |
| Formats **Word/Excel/DWG/IFC lus par OCR** | Stockés mais non lus (OCR = PDF + images) | Retirer DWG/IFC de la FAQ ; nuancer pour Office |
| **Recherche en langage naturel « instantanée »** (page Documents) | Recherche = filtre sur nom de fichier ; sémantique via chat IA | Nuancer |
| **Bibliothèque de clauses autonome** | Supprimée (choix produit) ; remplacée par les templates chapitres/articles | Remplacer « sélectionner des clauses » par « templates structurés » |
| **Template CCAP** | Absent (CCTP/DPGF en annexes uniquement) | Retirer CCAP de la liste |
| **Partage planning aux intervenants** | Planning lecture seule des phases contrat ; pas de Gantt partagé | Nuancer « synchronisation intervenants » |
| **Conversations par document** (threads) | Chat scoped projet, pas par document | Retirer si annoncé |
| **Bugs commerciaux** (acte authentique, documents commerciaux générés, simus acquéreurs, historisation prix, délai moyen) | **Module Commercial en cours** — voir §3 | En attente : ne pas retirer tant que le module n'est pas finalisé |

---

## 3. Module COMMERCIAL — en cours de finalisation (2026-08-10)

Le module Commercial est **en cours de traitement** (bugs de données + M1 historisation prix + M3 alertes
réservations + M7 délai moyen de vente + UI mandats/fiche contact). Une fois finalisé :
- Mettre à jour la grille des arguments de vente Commercial (grille de prix, réservations, CRM, mandats).
- Mettre à jour la section §2 si des fonctionnalités autrefois absentes deviennent réelles.

**Ne pas retirer du marketing les fonctionnalités Commercial tant que le module n'est pas terminé.**

---

## 4. Internationalisation (FR = référence marché, reste en place)

Règle inchangée : le vocabulaire FR (VEFA, TVA sur marge, notaire, CCTP/DPGF…) reste **tel quel sur les
pages FR**. En EN/ES/IT/DE/NL, seuls les termes **sans équivalent** sont substitués ou supprimés :

| Terme FR (garde en FR) | EN | ES | IT | DE | NL |
|---|---|---|---|---|---|
| VEFA | off-plan sale | venta sobre plano | vendita su progetto | Bauträgerkauf | verkoop op plan |
| Appels de fonds VEFA | scheduled milestone payments | pagos por hitos | pagamenti a stati di avanzamento | Ratezahlungen nach Baufortschritt | betalingen per mijlpaal |
| CCTP / CCAP / DPGF | standard contract documents | pliegos de condiciones | capitolati d'appalto | Leistungsbeschreibung | lastenboek |
| Situations de travaux | progress reports | certificaciones de obra | stati di avanzamento | Baufortschrittsberichte | vooruitgangsrapporten |
| Maître d'œuvre | project manager | dirección facultativa | direttore dei lavori | Projektleitung | projectleider |
| Garantie décennale | decennial liability | responsabilidad decenal | garanzia decennale | Gewährleistungsfrist | aansprakelijkheid |

Concepts 100 % FR à supprimer hors FR : TVA sur marge, PTZ, OAT/TEC, règle HCSF, SRU/rétractation 10 j,
taxe d'aménagement, SIRENE/INSEE/BODACC/RGE, FEC/Sage/Cegid, J-7/J-3/J-1 (notation FR).

---

## 5. Checklist d'exécution marketing

1. **Vendre** : utiliser §1 pour construire les pages modules — tout y est réel et vérifié.
2. **Retirer** : appliquer §2 sur le site (FR + 5 langues) — uniquement ce qui est listé.
3. **Fichiers** : FR → `scripts/content_data.py` (puis `npm run seed`) ; non-FR → `scripts/<lang>/*.json`
   (puis `npm run translate -- --lang <lang>`).
4. **Ne jamais traduire** : prix/montants, URLs, noms d'icônes, `name`/`slug`/`path`, `cta_subject`, `legal`/`company`.
5. **Style** : pas de tiret cadratin « — » (utiliser « · » ou la virgule).
6. **SEO** : ne pas toucher aux URLs (`/modules/*.html`, `/marchand-de-biens`).
7. **Page `/marchand-de-biens`** : réécrire EN/ES/IT/DE/NL en « house flipping » (concept universel) — FR inchangée.
8. **Pricing** : FR garde « TVA française 20 % » ; EN/ES/IT/DE/NL → « Prices per project, VAT excluded ».
