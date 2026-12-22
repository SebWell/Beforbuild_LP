#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Source de vérité du contenu FR de beforbuild.com.

Ce fichier est la seule source pour le seed FR (seed_content.py) :
  - MODULES : les 5 pages satellites (/modules/<slug>.html)
  - HOME    : le blob de la page d'accueil (section_key='home')
  - PRICES  : table prix (jetons/JSON-LD)
  - SETTINGS: nav, footer, légal
  - LINKS   : liens stables

Contenu repris verbatim de l'ancien site statique (index.html + modules/*.html),
après retrait du module Foncier et passage de « 6 modules » à « 5 modules ».
Les autres langues (en/es/it/de/nl) vivent dans scripts/<lang>/*.json et sont
injectées par translate.py — jamais ici.

Règles d'écriture : pas de tiret cadratin « — » ; utiliser « · » ou la virgule.
"""
from __future__ import annotations

# ── Liens stables ─────────────────────────────────────────────────────────────
LINKS = {
    "site": "https://beforbuild.com",
    "app": "https://app.beforbuild.com",
    "cal": "https://cal.com/sebastien-mignot/rendez-vous-decouverte-avec-beforbuild.com",
    "email": "contact@beforbuild.com",
    "api": "https://api.beforbuild.com",
    "mcp": "https://mcp.beforbuild.com/mcp",
    "mcp_health": "https://mcp.beforbuild.com/health",
    # L'inscription/paiement en ligne (Stripe) est temporairement désactivée.
    # Les CTA renvoient vers la démo (cal), en attendant la refonte du tunnel de paiement.
    "register": "https://cal.com/sebastien-mignot/rendez-vous-decouverte-avec-beforbuild.com",
    "register_discovery": "https://cal.com/sebastien-mignot/rendez-vous-decouverte-avec-beforbuild.com",
    "register_solo": "https://cal.com/sebastien-mignot/rendez-vous-decouverte-avec-beforbuild.com",
    "register_team": "https://cal.com/sebastien-mignot/rendez-vous-decouverte-avec-beforbuild.com",
    "register_pro": "https://cal.com/sebastien-mignot/rendez-vous-decouverte-avec-beforbuild.com",
    "register_scale": "https://cal.com/sebastien-mignot/rendez-vous-decouverte-avec-beforbuild.com",
}

# ── Prix (montant en EUR + affichage). Clé utilisée par les jetons {{prix:cle}} ──
# amount sert au JSON-LD (offers) et à une éventuelle conversion d'affichage.
# Une seule offre « Pro » par projet : paiement unique à vie OU annuel. Prix HT.
PRICES = {
    "pro_onetime": (1490, "1 490 € HT"),
    "pro_annual": (690, "690 € HT"),
    "credits_200": (200, "200 € HT"),
    "credits_500": (500, "500 € HT"),
    "credits_1000": (1000, "1 000 € HT"),
    "signatures_50": (100, "100 € HT"),
}

# ── Modules (pages satellites) ─────────────────────────────────────────────────
MODULES = [
    {
        "slug": "bilan",
        "name": "Bilan",
        "subtitle": "Module Bilan · Suivi financier & bilan promoteur",
        "card": {
            "icon": "dollar",
            "subtitle": "Suivi financier & bilan promoteur",
            "features": [
                "Bilan promoteur normé (recettes, dépenses, marge)",
                "Trésorerie et appels de fonds",
                "Simulations et scénarios",
                "Alertes de dépassement et suivi OAT",
            ],
            "benefit": "Fini les bilans Excel. Visibilité financière en temps réel.",
        },
        "title": "Bilan promoteur, trésorerie et simulations | BeForBuild",
        "meta": "Logiciel bilan promoteur immobilier. Bilan normé, trésorerie temps réel, simulations et scénarios, alertes de dépassement, suivi OAT. Demandez une démo.",
        "h1": "Bilan promoteur, trésorerie et simulations",
        "desc": "Remplacez vos fichiers Excel par un bilan promoteur structuré et connecté en temps réel. Recettes, dépenses, marge, trésorerie, simulations : pilotez la rentabilité de chaque opération immobilière avec des données fiables et à jour, partagées entre tous les collaborateurs.",
        "features_section": {
            "title": "Fonctionnalités du module Bilan",
            "desc": "Tout ce dont un promoteur immobilier a besoin pour piloter la rentabilité de ses opérations et maîtriser sa trésorerie.",
        },
        "features": [
            {"icon": "dollar", "title": "Bilan promoteur normé", "desc": "Structurez vos opérations avec un bilan promoteur aux normes du métier : recettes (ventes en VEFA, lots commerciaux, parkings), dépenses (foncier, travaux, honoraires, frais financiers) et marge nette. Chaque ligne est catégorisée selon la structure standard des promoteurs immobiliers, avec calcul automatique des ratios clés."},
            {"icon": "trending", "title": "Trésorerie et appels de fonds", "desc": "Suivez votre trésorerie en temps réel avec un tableau de bord dédié. Visualisez les flux entrants (appels de fonds VEFA, déblocages bancaires) et sortants (situations de travaux, honoraires, taxes) mois par mois. Anticipez les besoins de financement et évitez les impasses de trésorerie avant qu'elles ne surviennent."},
            {"icon": "monitor", "title": "Simulations et scénarios", "desc": "Testez l'impact de chaque hypothèse sur votre marge : variation du prix de vente, hausse des coûts de construction, délais de commercialisation, évolution des taux. Comparez plusieurs scénarios côte à côte pour prendre des décisions éclairées et présenter des projections solides à vos partenaires financiers."},
            {"icon": "alert", "title": "Alertes de dépassement", "desc": "Soyez prévenu automatiquement dès qu'un poste de dépenses dépasse le budget prévisionnel. Les alertes se déclenchent sur des seuils personnalisables (5 %, 10 %, 15 % de dépassement) et remontent en temps réel dans votre tableau de bord. Plus besoin de vérifier manuellement chaque ligne de votre bilan."},
            {"icon": "bars", "title": "Suivi OAT", "desc": "Suivez l'évolution des taux OAT (Obligations Assimilables du Trésor) directement dans la plateforme. Ces taux de référence impactent le coût de financement de vos opérations et les conditions de crédit de vos acquéreurs. BeForBuild intègre les données en temps réel pour que vous anticipiez l'effet des variations de taux sur vos bilans."},
            {"icon": "budget", "title": "Budget travaux et marketing", "desc": "Détaillez vos budgets travaux (gros œuvre, second œuvre, VRD, aménagements) et marketing (plaquettes, maquettes 3D, publicité, commercial) avec un suivi engagé/facturé/payé. Chaque dépense est rattachée au bilan global pour une vision consolidée de la rentabilité de votre opération immobilière."},
        ],
        "why": {
            "title": "Pourquoi abandonner Excel pour votre bilan promoteur ?",
            "paragraphs": [
                "Le bilan financier est l'outil de pilotage central d'un promoteur immobilier. Pourtant, la grande majorité des promoteurs le gèrent encore sur Excel : formules fragiles, versions multiples, aucune connexion avec la trésorerie réelle, risque d'erreur à chaque mise à jour manuelle.",
                "Le module Bilan de BeForBuild remplace ces fichiers par un outil structuré et connecté. Le bilan normé se met à jour automatiquement avec les données réelles (ventes signées, situations de travaux, factures enregistrées). La trésorerie prévisionnelle est recalculée en temps réel. Les écarts sont détectés instantanément.",
                "Résultat : vous gagnez des heures chaque semaine sur la consolidation financière, vous partagez une version unique et fiable du bilan avec vos associés et vos banquiers, et vous détectez les dérives budgétaires avant qu'elles ne deviennent critiques. L'IA intégrée peut même analyser vos écarts et suggérer des actions correctives.",
            ],
        },
        "faq_title": "Questions fréquentes · Module Bilan",
        "faqs": [
            ["Quelle est la structure du bilan promoteur dans BeForBuild ?", "Le bilan suit la structure normée du métier de promoteur : recettes (ventes VEFA par lot, parkings, locaux commerciaux), dépenses ventilées par poste (foncier, travaux, honoraires techniques, frais financiers, commercialisation, assurances, taxes), et marge nette avec calcul automatique des ratios clés (marge sur chiffre d'affaires, marge sur coût de revient)."],
            ["Comment fonctionne le suivi de trésorerie ?", "La trésorerie est alimentée automatiquement par les données du bilan : appels de fonds VEFA programmés, déblocages bancaires prévus, situations de travaux validées, factures enregistrées. Vous visualisez mois par mois le solde de trésorerie prévisionnel et pouvez anticiper les besoins de financement ou les excédents. Les écarts entre prévu et réalisé sont mis en évidence."],
            ["Puis-je comparer plusieurs scénarios financiers ?", "Oui. Le module Simulations permet de créer autant de scénarios que nécessaire en faisant varier les hypothèses : prix de vente, coût de construction, rythme de commercialisation, taux de financement, délais. Chaque scénario affiche son impact sur la marge et la trésorerie, et vous pouvez les comparer côte à côte pour vos comités d'investissement."],
            ["Le module Bilan est-il connecté aux autres modules ?", "Oui. Le bilan est alimenté par les données des autres modules : les contrats signés (module Contrats) remontent automatiquement dans les dépenses travaux, les ventes (module Commercial) alimentent les recettes, le planning (module Planning) permet de caler les flux de trésorerie sur le phasage réel, et les documents financiers sont centralisés dans le module Documents."],
        ],
        "cta": {
            "title": "Pilotez vos finances en temps réel",
            "desc": "Demandez une démonstration personnalisée du module Bilan et découvrez comment BeForBuild peut transformer le pilotage financier de vos opérations immobilières.",
            "subject": "Module%20Bilan%20-%20Prise%20de%20contact",
        },
    },
    {
        "slug": "contrats",
        "name": "Contrats",
        "subtitle": "Module Contrats · Gestion contractuelle",
        "card": {
            "icon": "file-text",
            "subtitle": "Gestion contractuelle",
            "features": [
                "Suivi des contrats, phases et avenants",
                "Ordres de service (OS) et ordres de facturation (OF)",
                "Templates de contrats structurés",
                "Signatures dématérialisées",
            ],
            "benefit": "Zéro échéance oubliée. Traçabilité complète.",
        },
        "title": "Gestion contractuelle pour la promotion immobilière | BeForBuild",
        "meta": "Gestion contractuelle pour promoteurs immobiliers. Suivi des contrats, phases, OS/OF, templates, clauses, signatures électroniques. Demandez une démo.",
        "h1": "Gestion contractuelle pour la promotion immobilière",
        "desc": "Pilotez l'intégralité du cycle de vie de vos contrats de promotion immobilière : marchés de travaux, avenants, ordres de service, ordres de facturation et signatures électroniques. Du premier contrat cadre à la réception des ouvrages, chaque échéance est suivie, chaque document est archivé.",
        "features_section": {
            "title": "Fonctionnalités du module Contrats",
            "desc": "Tout ce dont un promoteur immobilier a besoin pour structurer sa gestion contractuelle et sécuriser chaque étape de ses opérations.",
        },
        "features": [
            {"icon": "file-text", "title": "Suivi des contrats, phases et avenants", "desc": "Centralisez tous vos marchés de travaux, contrats de maîtrise d'œuvre et prestations intellectuelles dans un tableau de bord unique. Chaque contrat est découpé en phases avec suivi d'avancement, montants engagés et historique complet des avenants. Vous gardez une vision claire de l'état contractuel de chaque opération."},
            {"icon": "clipboard", "title": "Ordres de service (OS) et ordres de facturation (OF)", "desc": "Émettez vos ordres de service en quelques clics : démarrage de phase, suspension, reprise. Validez les situations de travaux et générez les ordres de facturation (OF) associés, avec montants, retenues de garantie et pénalités éventuelles. Chaque OS et OF est horodaté, signé électroniquement et lié au contrat. Les montants validés alimentent votre bilan et préparent les factures émises dans votre logiciel comptable."},
            {"icon": "layout", "title": "Templates de contrats WYSIWYG", "desc": "Créez des templates de contrats structurés : chapitres, articles, variables et annexes (CCTP, DPGF, planning, cahier des charges). Rédigez et validez vos contrats en quelques minutes, avec un workflow de validation interne, sans repartir de zéro."},
            {"icon": "shield", "title": "Signature électronique intégrée", "desc": "Faites signer vos contrats, avenants et ordres de service directement depuis la plateforme grâce à la signature électronique intégrée. Chaque signataire reçoit un lien sécurisé, le statut de signature est suivi en temps réel, et le document signé est automatiquement archivé dans le dossier du projet."},
            {"icon": "clock", "title": "Alertes échéances", "desc": "Ne manquez plus aucune date critique : fin de période de préparation, échéance de phase, date butoir d'avenant, expiration de garantie. BeForBuild vous envoie des alertes automatiques à l'approche de chaque échéance pour que vous puissiez anticiper et agir avant qu'il ne soit trop tard."},
            {"icon": "users", "title": "Parties prenantes et délégations", "desc": "Gérez l'ensemble des intervenants de vos opérations : maître d'œuvre, entreprises, bureaux d'études, contrôleurs techniques, sous-traitants. Attribuez des rôles, définissez des délégations de signature et donnez un accès sécurisé à chaque partie prenante pour consulter les documents qui la concernent."},
        ],
        "why": {
            "title": "Pourquoi digitaliser votre gestion contractuelle ?",
            "paragraphs": [
                "En promotion immobilière, chaque opération génère des dizaines de contrats, avenants, ordres de service et factures. La gestion manuelle · emails, courriers, fichiers éparpillés · expose le promoteur à des risques majeurs : échéances oubliées, avenants non formalisés, pénalités non appliquées, litiges faute de traçabilité.",
                "Le module Contrats de BeForBuild centralise l'ensemble de la chaîne contractuelle dans un outil unique : création de contrats à partir de templates, découpage en phases, émission d'OS et d'OF, signature électronique, suivi des échéances avec alertes et gestion des parties prenantes avec délégations.",
                "Résultat : vous sécurisez vos opérations, vous gagnez du temps sur la rédaction et le suivi, et chaque collaborateur dispose d'une vision en temps réel de l'état contractuel de chaque projet. Le module est connecté au Bilan pour que chaque engagement contractuel soit automatiquement reflété dans vos projections financières.",
            ],
        },
        "faq_title": "Questions fréquentes · Module Contrats",
        "faqs": [
            ["Comment fonctionne la signature électronique ?", "BeForBuild intègre une solution de signature électronique directement dans la plateforme. Lorsque vous créez un contrat, un avenant ou un ordre de service, vous pouvez l'envoyer à la signature en un clic. Chaque signataire reçoit un lien sécurisé par email, signe en ligne, et le document signé est automatiquement archivé dans le projet."],
            ["Puis-je créer mes propres templates de contrats ?", "Oui. Vous pouvez créer autant de templates que nécessaire : marchés de travaux, contrats de maîtrise d'œuvre, CCTP, DPGF, etc. Chaque template est structuré en chapitres, articles, variables et annexes. Vous gagnez un temps considérable en ne partant jamais d'une page blanche."],
            ["Les engagements contractuels sont-ils liés au bilan financier ?", "Oui. Le module Contrats est connecté au module Bilan. Chaque contrat signé, avenant validé ou ordre de facturation émis met automatiquement à jour les dépenses engagées dans le bilan du projet. Vous disposez ainsi d'une vision financière toujours à jour, sans double saisie."],
            ["Comment gérer les intervenants extérieurs et les délégations ?", "Vous pouvez inviter chaque intervenant (architecte, entreprise, BET, OPC...) sur la plateforme avec un accès restreint aux contrats et documents qui le concernent. Les délégations de signature permettent de définir qui peut signer quoi, avec des niveaux de validation configurables selon votre organisation."],
        ],
        "cta": {
            "title": "Zéro échéance oubliée",
            "desc": "Demandez une démonstration personnalisée du module Contrats et découvrez comment BeForBuild peut sécuriser l'ensemble de votre gestion contractuelle.",
            "subject": "Module%20Contrats%20-%20Prise%20de%20contact",
        },
    },
    {
        "slug": "planning",
        "name": "Planning",
        "subtitle": "Module Planning · Planification & suivi",
        "card": {
            "icon": "calendar-list",
            "subtitle": "Planification & suivi",
            "features": [
                "Diagramme de Gantt interactif",
                "Jalons et dépendances",
                "Baselines et comparaison de versions",
                "Alertes planning automatiques",
            ],
            "benefit": "Vision partagée du planning. Plus de jalons oubliés.",
        },
        "title": "Planning de chantier pour promoteurs immobiliers | BeForBuild",
        "meta": "Planning de chantier pour promoteurs immobiliers. Gantt interactif, jalons, dépendances, baselines, alertes planning automatiques. Demandez une démo.",
        "h1": "Planning de chantier pour promoteurs immobiliers",
        "desc": "Pilotez vos chantiers avec un diagramme de Gantt interactif, des jalons clairs, des dépendances entre tâches et des baselines pour mesurer l'avancement réel. Alertes automatiques, templates réutilisables et partage avec tous vos intervenants : gardez la maîtrise de vos délais.",
        "features_section": {
            "title": "Fonctionnalités du module Planning",
            "desc": "Tout ce dont un promoteur immobilier a besoin pour planifier ses opérations, suivre l'avancement et anticiper les retards.",
        },
        "features": [
            {"icon": "calendar-list", "title": "Diagramme de Gantt interactif", "desc": "Visualisez l'ensemble de votre opération dans un Gantt interactif : phases, tâches, durées et chemin critique. Déplacez les barres par glisser-déposer, ajustez les durées en temps réel et obtenez une vue d'ensemble immédiate de votre chantier. Fini les fichiers MS Project que personne ne met à jour."},
            {"icon": "check-circle", "title": "Jalons et dépendances", "desc": "Définissez des jalons clés (permis purgé, démarrage fondations, hors d'eau, livraison...) et reliez vos tâches par des dépendances fin-début, début-début ou fin-fin. BeForBuild calcule automatiquement les impacts en cascade : si une tâche glisse, vous voyez immédiatement les conséquences sur tout le planning."},
            {"icon": "trending", "title": "Baselines et comparaison", "desc": "Enregistrez des baselines à chaque étape clé de votre projet et comparez l'avancement réel avec le planning initial. Identifiez en un coup d'œil les dérives, mesurez les écarts en jours et documentez les causes de retard. Un outil indispensable pour vos reportings investisseurs et vos réunions de chantier."},
            {"icon": "bell", "title": "Alertes planning automatiques", "desc": "Recevez des alertes automatiques lorsqu'un jalon approche, qu'une tâche prend du retard ou qu'une dépendance critique est impactée. Configurez vos seuils d'alerte (J-7, J-3, J-1) et ne découvrez plus les retards en réunion de chantier. Anticipez au lieu de subir."},
            {"icon": "file-text", "title": "Templates planning", "desc": "Créez des templates de planning type (résidence collective, lotissement, réhabilitation...) et appliquez-les en un clic sur vos nouveaux projets. Gagnez des heures de saisie et standardisez vos opérations. Chaque template est personnalisable : ajoutez ou supprimez des phases selon la spécificité du projet."},
            {"icon": "users", "title": "Vue intervenants", "desc": "Les intervenants (architecte, entreprises, maître d'œuvre) disposent d'une vue lecture seule des phases contractuelles qui les concernent, avec les jalons et les échéances à venir."},
        ],
        "why": {
            "title": "Pourquoi remplacer Excel et MS Project ?",
            "paragraphs": [
                "La plupart des promoteurs immobiliers gèrent encore leur planning sur des fichiers Excel partagés ou des licences MS Project que seul le directeur technique maîtrise. Résultat : le planning n'est jamais à jour, les intervenants travaillent sur des versions obsolètes, et les retards sont découverts trop tard.",
                "Le module Planning de BeForBuild est conçu spécifiquement pour les promoteurs immobiliers : Gantt interactif accessible depuis n'importe quel navigateur, jalons et dépendances avec calcul automatique du chemin critique, baselines pour mesurer les dérives, alertes proactives et partage instantané avec tous les intervenants.",
                "Résultat : vous maîtrisez réellement vos délais, chaque intervenant sait ce qu'il doit livrer et quand, et vous disposez d'un historique complet pour vos reportings. Le planning est connecté aux autres modules · un retard chantier impacte automatiquement vos prévisions de trésorerie dans le module Bilan.",
            ],
        },
        "faq_title": "Questions fréquentes · Module Planning",
        "faqs": [
            ["Comment fonctionnent les baselines ?", "Une baseline est une photo de votre planning à un instant donné. Vous pouvez en enregistrer autant que nécessaire (baseline initiale, post-permis, post-démarrage...). BeForBuild superpose la baseline et le planning réel pour visualiser les écarts en jours sur chaque tâche et chaque jalon."],
            ["Les intervenants externes peuvent-ils consulter le planning ?", "Oui. Vous pouvez inviter vos intervenants (architecte, entreprises, maître d'œuvre) à consulter les phases contractuelles qui les concernent, avec les jalons et les échéances, en lecture seule, sans accès aux données financières."],
            ["Le module Planning est-il connecté aux autres modules ?", "Oui. Le planning est connecté au module Bilan (un retard chantier impacte les prévisions de trésorerie), au module Contrats (les phases contractuelles sont synchronisées avec les jalons planning), et au module Documents (les documents de chantier sont rattachés aux phases correspondantes). Les données circulent entre les modules pour une vision unifiée de l'opération."],
        ],
        "cta": {
            "title": "Partagez un planning fiable avec tous vos intervenants",
            "desc": "Demandez une démonstration personnalisée du module Planning et découvrez comment BeForBuild peut transformer le pilotage de vos chantiers.",
            "subject": "Module%20Planning%20-%20Prise%20de%20contact",
        },
    },
    {
        "slug": "documents",
        "name": "Documents",
        "subtitle": "Module Documents · Gestion documentaire intelligente",
        "card": {
            "icon": "folder",
            "subtitle": "Gestion documentaire intelligente",
            "features": [
                "4 modes de vue (grille, liste, arbre, accordéon)",
                "Chat IA sur vos documents",
                "Lecture automatique des documents scannés",
                "Upload ZIP avec classement auto",
            ],
            "benefit": "Tous vos documents au même endroit. Recherche instantanée par l'IA.",
        },
        "title": "GED intelligente pour promoteurs immobiliers | BeForBuild",
        "meta": "GED pour promoteurs immobiliers avec IA et OCR. 4 modes de vue, chat IA contextuel, lecture automatique de documents, upload ZIP avec classement. Demandez une démo.",
        "h1": "GED intelligente pour promoteurs immobiliers",
        "desc": "Remplacez les dossiers Drive dispersés, les pièces jointes perdues dans les emails et les clés USB qui circulent de main en main. La GED de BeForBuild centralise tous les documents de vos opérations immobilières avec une IA intégrée qui les lit, les classe et les retrouve pour vous en quelques secondes.",
        "features_section": {
            "title": "Fonctionnalités du module Documents",
            "desc": "Tout ce dont un promoteur immobilier a besoin pour organiser, retrouver et exploiter ses documents de chantier et d'opération.",
        },
        "features": [
            {"icon": "grid", "title": "4 modes de vue", "desc": "Naviguez dans vos documents en mode grille, liste, arborescence ou accordéon selon votre préférence. Chaque vue est pensée pour un usage précis : aperçu visuel rapide en grille, tri détaillé en liste, exploration hiérarchique en arbre, ou consultation par catégorie en accordéon. Passez d'un mode à l'autre en un clic."},
            {"icon": "message", "title": "Chat IA contextuel (RAG)", "desc": "Posez des questions en langage naturel sur vos documents et obtenez des réponses précises avec les sources citées. L'IA s'appuie sur la technologie RAG (Retrieval-Augmented Generation) pour fouiller l'intégralité de votre base documentaire et extraire l'information pertinente en quelques secondes, même dans des PDF de centaines de pages."},
            {"icon": "file-text", "title": "OCR et lecture automatique", "desc": "Chaque document uploadé est automatiquement analysé par OCR. Plans, courriers scannés, factures, PV de chantier : l'IA extrait le texte, identifie le type de document et le rend cherchable. Plus besoin de renommer manuellement vos fichiers ni de les classer à la main · BeForBuild le fait pour vous."},
            {"icon": "upload", "title": "Upload ZIP avec classement auto", "desc": "Importez un dossier complet en un seul ZIP. BeForBuild décompresse l'archive, analyse chaque fichier par OCR, détecte le type de document (permis, étude de sol, CCTP, plan...) et le classe automatiquement dans l'arborescence du projet. Des centaines de documents organisés en quelques minutes au lieu de plusieurs heures."},
            {"icon": "search", "title": "Recherche et filtres", "desc": "Filtrez vos documents par nom de fichier et par type en un clic. Pour interroger le contenu en langage naturel, posez votre question au chat IA : il répond avec les sources."},
            {"icon": "file-plus", "title": "Types de documents personnalisables", "desc": "Créez vos propres catégories de documents pour coller à votre organisation : DCE, DOE, études techniques, documents administratifs, pièces marché... Chaque type peut avoir ses métadonnées spécifiques. L'arborescence s'adapte à vos processus, pas l'inverse."},
        ],
        "why": {
            "title": "Pourquoi adopter une GED intelligente plutôt que Drive ou les emails ?",
            "paragraphs": [
                "Sur un projet de promotion immobilière, des centaines de documents circulent : plans, études, PV de réunion, factures, courriers administratifs, rapports de contrôle. La plupart des promoteurs les stockent sur Google Drive, dans des dossiers partagés ou en pièces jointes d'email. Résultat : des fichiers dupliqués, des versions contradictoires, et des heures perdues à chercher le bon document.",
                "Le module Documents de BeForBuild va plus loin qu'un simple stockage. Grâce à l'OCR et à l'IA, chaque document est lu, indexé et classé automatiquement dès l'upload. Vous pouvez poser des questions en langage naturel à votre base documentaire et obtenir des réponses sourcées en quelques secondes, au lieu de parcourir manuellement des dizaines de PDF.",
                "Résultat : vous retrouvez n'importe quel document en quelques secondes, vos collaborateurs et intervenants travaillent sur les mêmes versions, et l'IA transforme vos documents passifs en une base de connaissances active qui répond à vos questions. Un gain de temps considérable sur chaque opération.",
            ],
        },
        "faq_title": "Questions fréquentes · Module Documents",
        "faqs": [
            ["Quels formats de documents sont pris en charge ?", "BeForBuild prend en charge les formats courants du BTP : PDF, images (JPG, PNG) et documents Office (Word, Excel). L'OCR s'applique automatiquement aux PDF et aux images pour extraire le texte et rendre le contenu cherchable."],
            ["Comment fonctionne le chat IA sur les documents ?", "Le chat IA utilise la technologie RAG (Retrieval-Augmented Generation). Quand vous posez une question, l'IA cherche les passages pertinents dans tous vos documents indexés, puis génère une réponse précise en citant ses sources. Vous pouvez vérifier chaque réponse en cliquant sur les documents sources référencés."],
            ["Puis-je importer mes documents existants en masse ?", "Oui. La fonction d'upload ZIP vous permet d'importer un dossier complet en une seule opération. BeForBuild décompresse l'archive, analyse chaque fichier par OCR et le classe automatiquement selon son type. Vous pouvez également glisser-déposer plusieurs fichiers simultanément."],
            ["Le module Documents est-il connecté aux autres modules ?", "Oui. Les documents sont rattachés à chaque projet et accessibles depuis tous les modules. Un contrat signé dans le module Contrats, une facture suivie dans le module Bilan, un planning partagé dans le module Planning : tout est centralisé et retrouvable depuis la GED. L'IA peut croiser les informations entre les documents de tous les modules."],
        ],
        "cta": {
            "title": "Retrouvez n'importe quel document en quelques secondes",
            "desc": "Demandez une démonstration personnalisée du module Documents et découvrez comment l'IA de BeForBuild transforme votre gestion documentaire.",
            "subject": "Module%20Documents%20-%20Prise%20de%20contact",
        },
    },
    {
        "slug": "commercial",
        "name": "Commercial",
        "subtitle": "Module Commercial · Ventes & CRM acquéreurs",
        "card": {
            "icon": "users",
            "subtitle": "Ventes & CRM acquéreurs",
            "features": ["Grille de prix dynamique", "Suivi des réservations", "Contrat de réservation signé électroniquement", "CRM acquéreurs"],
            "benefit": "Pilotez vos ventes. Fini la grille Excel.",
        },
        "title": "CRM et commercialisation VEFA pour promoteurs | BeForBuild",
        "meta": "CRM et commercialisation VEFA pour promoteurs immobiliers. Grille de prix dynamique, suivi réservations et actes, documents commerciaux automatisés. Demandez une démo.",
        "h1": "CRM et commercialisation VEFA pour promoteurs",
        "desc": "Remplacez vos grilles de prix Excel et vos CRM dispersés par un outil unique pensé pour la vente en VEFA. Suivez chaque lot, chaque acquéreur et chaque réservation de la première visite à la signature du contrat de réservation, avec une vision consolidée de votre commercialisation en temps réel.",
        "features_section": {
            "title": "Fonctionnalités du module Commercial",
            "desc": "Tout ce dont un promoteur immobilier a besoin pour piloter sa commercialisation VEFA et gérer ses acquéreurs.",
        },
        "features": [
            {"icon": "table", "title": "Grille de prix dynamique", "desc": "Construisez et ajustez votre grille de prix lot par lot, avec calcul automatique du prix au m², TVA, remises et options. Visualisez en un coup d'oeil les lots disponibles, réservés et vendus. Chaque modification est historisée pour garder la trace de l'évolution tarifaire de votre programme."},
            {"icon": "check-circle", "title": "Suivi des réservations", "desc": "Suivez chaque lot de la pré-réservation à la signature du contrat de réservation. Dates clés, dépôt de garantie, conditions de prêt, lien vers le contrat et alertes automatiques à chaque étape, pour ne rien oublier."},
            {"icon": "users", "title": "CRM acquéreurs", "desc": "Centralisez toutes les informations de vos acquéreurs : coordonnées, historique des échanges, visites, documents transmis et préférences. Qualifiez vos prospects, relancez au bon moment et ne laissez plus aucun acquéreur potentiel passer entre les mailles du filet. Un pipeline visuel vous donne l'état de chaque relation en temps réel."},
            {"icon": "file-text", "title": "Contrat de réservation signé électroniquement", "desc": "Générez automatiquement le contrat de réservation VEFA pré-rempli (lot, acquéreur, prix, dépôt de garantie, conditions suspensives, rétractation) et envoyez-le en signature électronique directement depuis la plateforme."},
            {"icon": "bars", "title": "Tableau de bord commercial", "desc": "Pilotez votre commercialisation avec des indicateurs clés en temps réel : taux de commercialisation, chiffre d'affaires réservé vs vendu, délai moyen de vente, stock disponible par typologie. Identifiez les lots qui se vendent mal, ajustez vos prix et anticipez vos flux de trésorerie."},
        ],
        "why": {
            "title": "Pourquoi un outil dédié à la commercialisation VEFA ?",
            "paragraphs": [
                "La commercialisation est le moteur de trésorerie d'une opération de promotion immobilière. Pourtant, la plupart des promoteurs gèrent encore leur grille de prix sur Excel, leurs acquéreurs sur un CRM générique (voire des Post-it), et leurs documents commerciaux à la main. Le résultat : des erreurs de prix, des acquéreurs oubliés, des réservations qui traînent et aucune visibilité fiable sur l'avancement commercial.",
                "Le module Commercial de BeForBuild centralise toute la chaîne de vente dans un seul outil : grille de prix dynamique, CRM acquéreurs, suivi des réservations, contrat de réservation signé et tableau de bord en temps réel. Chaque lot est suivi de la mise en vente jusqu'à la signature du contrat de réservation.",
                "Résultat : vous accélérez vos ventes, vous réduisez les erreurs, et vous disposez d'une vision consolidée de votre commercialisation en temps réel. Le module est connecté au Bilan financier pour un impact immédiat sur vos projections de trésorerie et de marge.",
            ],
        },
        "faq_title": "Questions fréquentes · Module Commercial",
        "faqs": [
            ["Comment fonctionne la grille de prix dynamique ?", "La grille de prix se construit lot par lot avec les surfaces, typologies, étages, orientations et options. Le prix au m², la TVA et les remises sont calculés automatiquement. Vous pouvez ajuster les prix individuellement ou par lot, et chaque modification est historisée. Le statut de chaque lot (disponible, réservé, vendu) est mis à jour en temps réel."],
            ["Les ventes sont-elles connectées au bilan financier ?", "Oui. Chaque réservation et chaque contrat signé remontent automatiquement dans le module Bilan. Votre chiffre d'affaires, votre trésorerie prévisionnelle et votre marge sont mis à jour en temps réel en fonction de l'avancement commercial. Vous n'avez plus besoin de ressaisir les données entre les outils."],
            ["Peut-on générer automatiquement les contrats de réservation ?", "Oui. À partir des informations du lot et de l'acquéreur, BeForBuild génère automatiquement le contrat de réservation pré-rempli, la notice descriptive et les annexes obligatoires. Les documents sont conformes à la réglementation VEFA et peuvent être signés électroniquement directement depuis la plateforme."],
            ["Le CRM gère-t-il les relances acquéreurs ?", "Oui. Le CRM acquéreurs intègre un pipeline visuel avec les étapes de qualification (prospect, visite effectuée, offre envoyée, réservation). Vous pouvez programmer des rappels et des relances, consulter l'historique complet des échanges, et identifier rapidement les acquéreurs à relancer pour maintenir le rythme de commercialisation."],
        ],
        "cta": {
            "title": "Pilotez vos ventes avec un vrai outil",
            "desc": "Demandez une démonstration personnalisée du module Commercial et découvrez comment BeForBuild peut accélérer votre commercialisation VEFA.",
            "subject": "Module%20Commercial%20-%20Prise%20de%20contact",
        },
    },
]

# ── Réglages site (nav, footer, légal) ────────────────────────────────────────
SETTINGS = {
    "nav": {
        "links": [
            ["/#modules", "Modules"],
            ["/#ia", "IA"],
            ["/#process", "Comment ça marche"],
            ["/tarifs", "Tarifs"],
            ["/#contact", "Contact"],
        ],
        "cta": "Se connecter",
        "cta_href": "https://app.beforbuild.com",
        "cta_outline": "Se connecter",
    },
    "footer": {
        "text": "BeForBuild, nom commercial de MIGNOT Sébastien Cyril Alain, Entrepreneur individuel (micro-entreprise). SIREN 829 062 231.",
        "rights": "© 2025 BeForBuild. Tous droits réservés.",
    },
    "legal": {
        "editor": "Éditeur du site : BeForBuild, nom commercial de MIGNOT Sébastien Cyril Alain, Entrepreneur individuel (micro-entreprise). SIREN 829 062 231 · SIRET 829 062 231 00057 · Code APE 6201Z (Programmation, conseil et autres activités informatiques). Siège : Lieu-dit Pelven, 56610 Arradon, France. Contact : contact@beforbuild.com. Directeur de la publication : Sébastien Mignot.",
        "registration": "Registre National des Entreprises (RNE), immatriculé le 4 mai 2026.",
        "vat": "Franchise en base de TVA (micro-entreprise). TVA non applicable, article 293 B du CGI.",
        "hosting": "Hébergement | Cloudflare · cloudflare.com",
        "ip": "L'ensemble des contenus présents sur ce site (textes, images, logos, etc.) sont la propriété exclusive de BeForBuild, sauf mention contraire. Toute reproduction, représentation, modification, publication, adaptation de tout ou partie des éléments du site est interdite sans autorisation écrite préalable.",
    },
    "company": {
        "brand": "BeForBuild",
        "status": "Société en cours d'immatriculation en France",
        "email": "contact@beforbuild.com",
        "founder": "Sébastien Mignot",
        "founder_years": "17 ans d'expérience en promotion immobilière en tant que responsable de programme",
        "founded": "2025",
    },
}

# ── Home (blob unique, section_key='home') ────────────────────────────────────
HOME = {
    "title": "Logiciel Promoteur Immobilier : gestion d'opérations et agents IA",
    "meta_desc": "Logiciel promoteur immobilier avec agents IA intégrés : Bilan, Contrats, Planning, Documents, Commercial. Signature électronique. Demandez une démo.",
    "og_title": "Logiciel Promoteur Immobilier : gestion d'opérations et agents IA",
    "og_desc": "Logiciel promoteur immobilier avec agents IA. 5 modules métier, signature électronique. Demandez une démo.",
    "theme_color": "#171717",
    "hero": {
        "badge": "Plateforme SaaS · 5 modules · IA intégrée",
        "h1": "Le logiciel promoteur immobilier assisté par agents IA",
        "subtitle": "5 modules métier, une seule plateforme, vos agents IA en renfort.",
        "desc": "Bilan, Contrats, Planning, Documents, Commercial · fini les Excel et les outils disjoints. Tout ce dont un promoteur a besoin pour piloter ses opérations, avec des agents IA qui vous assistent au quotidien.",
        "cta_demo": "Demander une démo",
        "cta_modules": "Découvrir les modules",
        "photo_alt": "BeForBuild - Logiciel promoteur immobilier",
    },
    "stats": [
        {"val": "5 modules", "label": "Bilan, Contrats, Planning, Documents, Commercial"},
        {"val": "IA intégrée", "label": "Recherche intelligente, lecture automatique de documents, assistant transversal"},
        {"val": "Signature électronique", "label": "intégrée nativement dans tous vos processus contractuels"},
    ],
    "video": {
        "src": "/teaser.mp4",
        "captions_src": "/captions-en.vtt",
        "captions_lang": "en",
        "captions_label": "English",
    },
    "painpoints": {
        "title": "Les défis des promoteurs immobiliers",
        "desc": "En promotion immobilière, certains sujets méritent de meilleurs outils. BeForBuild les adresse un par un.",
        "items": [
            {"icon": "monitor", "title": "Des bilans promoteur longs à produire", "desc": "La compilation des données financières prend un temps considérable, et la trésorerie reste difficile à suivre en temps réel.", "points": ["Bilan normé avec formules automatiques", "Trésorerie et appels de fonds", "Simulations et alertes de dépassement"]},
            {"icon": "file-text", "title": "Un suivi contractuel qui demande beaucoup de vigilance", "desc": "Les échéances, avenants et ordres de service sont nombreux. Sans outil dédié, le risque d'oubli est réel.", "points": ["Suivi des contrats, OS et OF", "Alertes automatiques sur les échéances", "Signature électronique intégrée"]},
            {"icon": "clock", "title": "Un planning difficile à partager", "desc": "Chaque intervenant travaille avec sa propre version du planning. Synchroniser l'ensemble reste un défi au quotidien.", "points": ["Gantt interactif avec dépendances", "Jalons et baselines", "Alertes planning automatiques"]},
            {"icon": "folder", "title": "Des documents répartis sur plusieurs supports", "desc": "Entre les emails, le drive et les échanges terrain, retrouver la bonne version d'un document prend du temps.", "points": ["Gestion documentaire centralisée avec 4 modes de vue", "Chat IA sur vos documents", "Lecture automatique des documents scannés"]},
            {"icon": "alert", "title": "Une commercialisation qui mérite un vrai outil", "desc": "Le suivi des acquéreurs, des réservations et de la grille de prix gagne à être centralisé pour ne rien laisser passer.", "points": ["Grille de prix dynamique", "Suivi réservations et actes", "Documents commerciaux automatisés"]},
        ],
    },
    "why": {
        "title": "Pourquoi BeForBuild",
        "args": [
            {"icon": "layers", "title": "Pensée pour le métier, pas adaptée d'un outil générique", "desc": "Chaque fonctionnalité répond à un besoin réel de la promotion immobilière. Pas un ERP généraliste avec un thème immobilier."},
            {"icon": "sun", "title": "L'IA qui connaît vos projets", "desc": "Pas un ChatGPT générique. L'IA de BeForBuild accède à vos documents, vos bilans, vos contrats. Elle comprend le contexte de vos opérations."},
            {"icon": "user", "title": "Conçue par un responsable de programme, pour les promoteurs", "desc": "17 ans d'expérience en promotion immobilière. Chaque écran, chaque workflow est né d'un besoin vécu sur le terrain."},
        ],
        "highlights": [
            {"label": "Secteur cible", "value": "Promoteurs immobiliers · PME < 50 salariés · Indépendants"},
            {"label": "Sécurité", "value": "Serveurs souverains · Contrôle élevé de protection de vos données · Possibilité d'héberger la solution"},
            {"label": "Cloud", "value": "SaaS 100% web · Rien à installer · Accessible partout · Mises à jour automatiques"},
        ],
    },
    "engagement": {
        "eyebrow": "Le véritable outil de gestion du risque",
        "title": "Votre capital protégé à chaque étape",
        "desc": "Chaque contrat est structuré en phases (études, permis, travaux, livraison) avec des missions claires par phase. Aucune phase ne démarre sans ordre de service : un contrat signé ne suffit pas à engager le chantier. Le passage d'une phase à l'autre est validé par un comité d'engagement, et le système bloque tout engagement qui dépasserait l'enveloppe allouée.",
        "phases_title": "Une opération découpée en phases maîtrisées",
        "phases": [
            {"num": "01", "title": "Études", "desc": "Études, permis, acquisition : chaque jalon est planifié et suivi avant tout engagement financier. Vous savez où vous en êtes, à chaque étape."},
            {"num": "02", "title": "Permis", "desc": "Le permis obtenu lève les risques réglementaires avant la moindre commande. Rien ne se déclenche tant que cette étape n'est pas sécurisée."},
            {"num": "03", "title": "Travaux", "desc": "Chaque lot démarre sur ordre de service, uniquement lorsque le projet est dans la phase autorisée. Le contrôle se fait côté serveur, pas par simple avertissement."},
            {"num": "04", "title": "Livraison", "desc": "Les dernières tranches ne sont libérées qu'une fois les risques de toutes les phases précédentes levés. Le capital est préservé jusqu'à la fin."},
        ],
        "gates_title": "Quatre verrous protègent votre capital",
        "gates": [
            {"icon": "file-text", "title": "Ordre de service obligatoire", "desc": "Aucune phase ne démarre sans OS : un contrat signé ne suffit pas à engager le chantier."},
            {"icon": "shield", "title": "Contrôlé côté serveur", "desc": "Les OS ne peuvent être émis que lorsque le projet est dans la phase autorisée. Une règle bloquante, pas un simple avertissement."},
            {"icon": "users", "title": "Comité d'engagement", "desc": "Chaque comité valide le passage d'une phase à l'autre et l'engagement de la tranche budgétaire correspondante."},
            {"icon": "alert", "title": "Blocage des dépassements", "desc": "Le système bloque tout dépassement : impossible de signer un engagement au-delà de l'enveloppe allouée à la phase."},
        ],
        "result": {
            "title": "Le capital préservé là où il compte le plus",
            "desc": "Aucune dépense supplémentaire n'est engagée tant que les risques de la phase précédente ne sont pas levés. Votre capital est protégé à chaque étape.",
        },
    },
    "modules_section": {
        "title": "5 modules métier pour la promotion immobilière",
        "desc": "Du bilan à la commercialisation : chaque étape de l'opération est couverte. Les modules fonctionnent ensemble sur une base de projets partagée.",
        "links": [
            {
                "text": "Vous êtes marchand de biens ? Découvrez notre page dédiée à l'achat-revente.",
                "href": "/marchand-de-biens",
            },
            {
                "text": "Qu'est-ce qu'un logiciel promoteur immobilier ? Découvrez notre guide complet.",
                "href": "/logiciel-promoteur-immobilier",
            },
        ],
    },
    "ia": {
        "title": "Intelligence artificielle pour la promotion immobilière",
        "desc": "Pas une IA générique. Une IA contextuelle qui accède à vos documents, vos bilans, vos contrats · et qui comprend la promotion immobilière.",
        "cards": [
            {"icon": "search", "title": "Recherche intelligente", "desc": "Posez une question en langage naturel, l'IA cherche dans tous vos documents (PDF, plans, CR, marchés) et répond avec les sources. Fini les heures à chercher un document."},
            {"icon": "image", "title": "Lecture automatique", "desc": "Chaque document importé est automatiquement lu et indexé. Même vos scans, fax et photos de chantier deviennent cherchables instantanément."},
            {"icon": "layers", "title": "Agent IA transversal", "desc": "L'IA croise les informations entre modules : bilans, contrats, planning, documents. Elle vous alerte, synthétise, et vous aide à prendre les bonnes décisions."},
        ],
    },
    "api": {
        "title": "Une plateforme ouverte et connectable",
        "desc": "BeForBuild n'est pas une boîte noire. Votre écosystème se branche directement dessus : services, outils et agents IA.",
        "cards": [
            {"icon": "activity", "title": "API REST complète", "desc": "Toutes les données de BeForBuild sont accessibles via une API REST complète : projets, bilans, contrats, documents. Connectez vos outils existants, automatisez vos processus, intégrez BeForBuild dans votre écosystème."},
            {"icon": "layers", "title": "Serveur MCP pour agents IA", "desc": "Vos agents IA (ChatGPT, Claude, Copilot, Perplexity...) peuvent interroger et piloter BeForBuild via le serveur MCP intégré. Vos assistants virtuels accèdent à vos projets, documents et bilans en temps réel."},
        ],
        "docs_note": "Toute la documentation API et MCP est disponible directement dans l'application.",
    },
    "collaboration": {
        "title": "Conçue pour travailler à plusieurs",
        "desc": "Vos opérations mobilisent des équipes et des intervenants : chacun accède exactement à ce qu'il doit voir.",
        "cards": [
            {"icon": "user", "title": "Autorisations granulaires", "desc": "Des droits paramétrés par opération, par service et par poste : chaque collaborateur et chaque intervenant ne voit que ce qui le concerne."},
            {"icon": "users", "title": "Collaboration en temps réel", "desc": "Toute l'équipe travaille sur la même base de projets, avec un historique complet des actions, validations et documents."},
            {"icon": "shield", "title": "Délégations et signatures", "desc": "Définissez qui peut valider, modifier ou signer, avec des niveaux adaptés à votre organisation et à chaque opération."},
        ],
    },
    "process": {
        "title": "Comment digitaliser votre promotion immobilière",
        "steps": [
            {"num": "01", "title": "Demandez une démo", "desc": "Prenez rendez-vous pour une démonstration personnalisée. On vous présente la plateforme sur vos cas concrets.", "points": ["30 minutes, sans engagement", "Présentation sur vos projets réels", "Réponses à toutes vos questions"]},
            {"num": "02", "title": "Importez vos projets", "desc": "Documents, bilans, paramétrage : la plateforme s'adapte à votre organisation existante. Migrez à votre rythme.", "points": ["Upload de documents par lot (ZIP)", "Saisie ou import des bilans", "Paramétrage des intervenants"]},
            {"num": "03", "title": "Pilotez vos opérations", "desc": "Dashboards temps réel, alertes automatiques, IA à votre service. Concentrez-vous sur les décisions, pas sur la compilation.", "points": ["Tableaux de bord en temps réel", "Alertes proactives par module", "IA contextuelle à la demande"]},
        ],
    },
    "pricing": {
        "header_title": "Tarification logiciel promoteur immobilier",
        "header_desc": "Une <strong>offre unique par projet</strong>, sans abonnement mensuel. Choisissez le <strong>paiement unique à vie</strong> ou l'<strong>abonnement annuel</strong>. Membres internes et externes illimités, tous les modules inclus. Prix hors taxes.",
        "plan": {
            "name": "Pro",
            "tagline": "Tout-en-un pour votre projet",
            "price_onetime": "1 490 € HT",
            "price_annual": "690 € HT",
            "detail_onetime": "paiement unique à vie, par projet",
            "detail_annual": "par an, par projet",
            "includes_onetime": [
                "Tous les modules inclus (Bilan, Planning, Documents+RAG, Contrats+signature, Commercial, Assistant IA, API)",
                "Études de faisabilité illimitées (module Bilan)",
                "Membres internes & externes illimités par projet",
                "Utilisation illimitée dans le temps",
                "Support prioritaire",
            ],
            "includes_annual": [
                "Tous les modules inclus (Bilan, Planning, Documents+RAG, Contrats+signature, Commercial, Assistant IA, API)",
                "Études de faisabilité illimitées (module Bilan)",
                "Membres internes & externes illimités par projet",
                "Support prioritaire",
            ],
            "highlights_onetime": [2, 3],
            "highlights_annual": [2],
            "signatures_onetime": "150 signatures électroniques incluses",
            "signatures_annual": "50 signatures électroniques incluses",
            "credits_gift_onetime": "100 € de crédits IA offerts",
            "credits_gift_annual": "100 € de crédits IA offerts par an",
            "cta_onetime": "Choisir le paiement unique",
            "cta_annual": "Choisir l'annuel",
        },
        "consumables_title": "Consommables (en option)",
        "consumables": [
            {"name": "Crédits IA · pack 200", "price": "200 € HT"},
            {"name": "Crédits IA · pack 500", "price": "500 € HT"},
            {"name": "Crédits IA · pack 1000", "price": "1 000 € HT"},
            {"name": "Recharge signatures · 50", "price": "100 € HT"},
        ],
        "disclaimer": "Prix hors taxes par projet (TVA française 20 % en sus). Paiement unique : une fois, pour toute la durée du projet. Les packs de crédits IA et les recharges de signatures sont optionnels. Vous souhaitez que vos données soient complètement contrôlées et souveraines ? <strong>Demandez-nous une solution autohébergée</strong> : nous mettons en place une solution personnalisée à vos besoins.",
        "custom": {
            "text": "<strong>Plus de 10 projets actifs ou besoin d'un accompagnement dédié ?</strong> Bénéficiez d'un onboarding personnalisé avec notre équipe, adapté à votre organisation.",
            "cta": "Parler à l'équipe",
        },
    },
    "faq": {
        "title": "Questions fréquentes · Logiciel promoteur immobilier",
        "items": [
            {"q": "C'est quoi BeForBuild ?", "a": "BeForBuild est une plateforme SaaS pour les promoteurs immobiliers. Elle couvre l'ensemble du cycle d'une opération avec 5 modules : <strong>Bilan</strong> (suivi financier, trésorerie), <strong>Contrats</strong> (gestion contractuelle, signatures), <strong>Planning</strong> (Gantt, jalons), <strong>Documents</strong> (GED avec IA) et <strong>Commercial</strong> (grille de prix, CRM). Tous les modules sont interconnectés sur une seule plateforme."},
            {"q": "A qui s'adresse BeForBuild ?", "a": "Aux promoteurs immobiliers de moins de 50 salariés : les indépendants, les PME, les sociétés de promotion qui gèrent encore leurs opérations sur Excel et des outils disjoints. BeForBuild remplace cette mosaïque par une plateforme unique, pensée pour le métier."},
            {"q": "Comment fonctionne l'IA ?", "a": "L'IA de BeForBuild est contextuelle : elle connaît vos projets, vos documents, vos données. Elle combine le <strong>Recherche intelligente</strong> (recherche dans vos fichiers en langage naturel, avec les sources), l'<strong>Lecture automatique</strong> (indexation des scans et photos) et un <strong>agent transversal</strong> qui croise les informations entre modules pour vous aider à prendre les bonnes décisions."},
            {"q": "Combien ça coûte ?", "a": "<strong>Tarification sur devis</strong>, adaptée à votre portefeuille de projets. Tous les modules et l'IA sont inclus. L'accès se fait sur démonstration et rendez-vous."},
            {"q": "Mes données sont-elles sécurisées ?", "a": "Oui. Serveurs hébergés en Europe, base de données PostgreSQL avec isolation par utilisateur (Row Level Security), chiffrement HTTPS et headers de sécurité stricts. Chaque promoteur n'accède qu'à ses propres données. Vos données restent les vôtres."},
            {"q": "Puis-je utiliser un seul module ?", "a": "Oui. Les 5 modules sont tous inclus dans le forfait, mais vous pouvez utiliser uniquement ceux dont vous avez besoin. Ils partagent la même base de projets, donc les données circulent naturellement entre eux quand vous les activez."},
            {"q": "Est-ce que ça remplace Excel ?", "a": "Oui, module par module. Votre bilan promoteur Excel devient le module <strong>Bilan</strong> avec formules automatiques et trésorerie en temps réel. Votre suivi de contrats devient le module <strong>Contrats</strong> avec alertes et signatures. Votre grille de prix Excel devient le module <strong>Commercial</strong> avec CRM acquéreurs. Migrez à votre rythme, un module à la fois."},
            {"q": "Qu'est-ce qu'un logiciel promoteur immobilier ?", "a": "Un logiciel promoteur immobilier centralise le pilotage d'une opération de promotion : bilan financier, suivi des contrats, planning de chantier, documents et commercialisation, avec des agents IA intégrés. BeForBuild remplace les fichiers Excel et les outils disjoints par une plateforme unique pensée pour le métier."},
            {"q": "Pourquoi passer d'Excel à un logiciel promoteur immobilier ?", "a": "Excel multiplie les fichiers, les versions et les risques d'erreur. Un logiciel dédié réunit bilan, contrats, planning, documents et ventes dans une base unique, avec alertes automatiques et IA. Vous gagnez du temps et sécurisez vos opérations."},
        ],
    },
    "tarifs": {
        "title": "Tarifs BeForBuild : une offre unique par projet, paiement à vie ou annuel",
        "meta_desc": "Tarifs BeForBuild : une offre unique par projet. Paiement unique à vie 1 490 € HT ou abonnement annuel 690 € HT. Membres illimités, tous modules inclus. Packs de crédits IA (200, 500, 1 000 €) et recharges de signatures (100 €) en option.",
        "intro": "Une <strong>offre unique par projet</strong>, sans abonnement mensuel. Choisissez le <strong>paiement unique à vie</strong> (1 490 € HT) ou l'<strong>abonnement annuel</strong> (690 € HT). Membres internes et externes illimités, tous les modules inclus.",
        "faq_title": "Questions fréquentes · Tarifs",
        "faqs": [
            ["Quel est le prix de BeForBuild ?", "BeForBuild propose <strong>une seule offre par projet</strong> : le paiement unique à vie à 1 490 € HT, ou l'abonnement annuel à 690 € HT. Plus d'abonnement mensuel. Tous les modules sont inclus et les membres illimités par projet."],
            ["Quelle est la différence entre le paiement unique et l'annuel ?", "Le <strong>paiement unique à vie</strong> (1 490 € HT) vous appartient définitivement : 150 signatures électroniques incluses, 100 € de crédits IA offerts et utilisation illimitée dans le temps. L'<strong>abonnement annuel</strong> (690 € HT/an) renouvelle l'accès chaque année et inclut 50 signatures par an, avec 100 € de crédits IA offerts chaque année."],
            ["Puis-je faire des études de faisabilité avant d'acheter un projet ?", "Oui. Dès le <strong>premier projet signé</strong>, créez vos <strong>études de faisabilité en illimité</strong> avec le module Bilan seul, sans coût supplémentaire. Un promoteur peut ainsi tester des opportunités librement : dès qu'une faisabilité est validée, elle bascule en projet."],
            ["Le prix est-il par utilisateur ?", "Non, le prix est <strong>par projet</strong>, pas par utilisateur. Les membres internes et externes sont <strong>illimités</strong> et inclus, sur le même projet."],
            ["Comment fonctionnent les crédits IA et les signatures ?", "Les <strong>crédits IA</strong> sont vendus en packs optionnels de 200 €, 500 € ou 1 000 €, débités au coût réel d'utilisation. <strong>100 € de crédits IA sont offerts</strong> avec la licence (une fois pour le paiement unique, chaque année pour l'annuel), pour tester l'IA sans coût dès l'activation. Les <strong>recharges de signatures</strong> (50 signatures) coûtent 100 €."],
            ["Les prix sont-ils TTC ?", "Les prix affichés sont <strong>hors taxes</strong> (HT). La TVA française de 20 % s'ajoute au montant."],
            ["Comment activer mon projet ?", "L'inscription en ligne est en cours de refonte. <strong>Demandez une démo</strong> ou contactez-nous pour activer votre projet sur l'offre de votre choix."],
        ],
    },
    "contact": {
        "title": "Rejoignez les promoteurs qui digitalisent leurs opérations",
        "desc": "Réservez une démonstration personnalisée. 5 modules, IA intégrée, signature électronique.",
        "cta_demo": "Demander une démo",
        "cta_contact": "Nous contacter",
        "mailto_subject": "Prise%20de%20contact%20BeForBuild",
    },
}

# ── Landings (pages métier SEO, ex. marchand de biens) ─────────────────────────
LANDINGS = [
    {
        "slug": "marchand-de-biens",
        "title": "Logiciel marchand de biens : bilan, travaux et revente | BeForBuild",
        "meta": "Logiciel marchand de biens. Bilan d'opération achat-revente, budget travaux, suivi de chantier de rénovation, TVA sur marge, CRM de revente. Demandez une démo.",
        "h1": "Le logiciel marchand de biens : pilotez chaque opération de l'achat à la revente",
        "lead": "Bilan d'opération, budget travaux, suivi de chantier, fiscalité : tout ce qu'un marchand de biens doit maîtriser, réuni dans une seule plateforme.",
        "desc": "BeForBuild structure votre activité d'achat-revente comme un promoteur structure ses opérations. Chaque bien est un projet : bilan d'acquisition, budget travaux, suivi de chantier, fiscalité sur marge et revente, le tout connecté et partagé avec vos partenaires.",
        "pains_title": "Les défis du marchand de biens",
        "pains": [
            {"icon": "dollar", "title": "Des bilans d'opération fragiles", "desc": "Chaque bien mérite un bilan précis : prix d'achat, travaux, frais, marge. Sur Excel, chaque opération est un nouveau fichier fragile, sans vision globale de votre portefeuille."},
            {"icon": "monitor", "title": "Un suivi des travaux dispersé", "desc": "Devis, factures, situations d'entreprises, avancement réel : sans outil dédié, le budget travaux dérive et la marge fond sans que vous le voyiez."},
            {"icon": "alert", "title": "Une fiscalité marge délicate", "desc": "TVA sur marge, droits de mutation, plus-value : le régime du marchand de biens exige une traçabilité propre entre le prix d'achat et le prix de revente."},
            {"icon": "users", "title": "Une revente sans CRM", "desc": "Prospects, visites, offres, mandats : sans suivi des acquéreurs, vous revendez au premier venu au lieu de maximiser la marge."},
        ],
        "modules_title": "Les 5 modules, pensés pour l'achat-revente",
        "modules_desc": "BeForBuild couvre tout le cycle de votre opération : les modules fonctionnent ensemble sur une base de biens partagée.",
        "highlights_title": "Ce que BeForBuild change pour vous",
        "highlights": [
            {"icon": "dollar", "title": "Bilan d'opération achat-revente", "desc": "Prix d'acquisition, travaux, frais de mutation, frais financiers, marge nette : un bilan structuré par bien, avec simulations de rentabilité avant d'acheter."},
            {"icon": "bars", "title": "TVA sur marge et fiscalité", "desc": "Suivez prix d'achat et prix de revente pour calculer la marge imposable et préparer vos déclarations TVA sans ressaisie."},
            {"icon": "calendar-list", "title": "Suivi de chantier et budget travaux", "desc": "Planifiez la rénovation, suivez l'avancement, engagez chaque lot et validez les situations de travaux pour garder la maîtrise de votre marge."},
            {"icon": "users", "title": "CRM de revente", "desc": "Centralisez prospects, visites, offres et acquéreurs pour revendre au meilleur prix, au bon moment."},
        ],
        "faq_title": "Questions fréquentes · Logiciel marchand de biens",
        "faqs": [
            ["Comment BeForBuild calcule-t-il la marge d'une opération ?", "Le module Bilan structure chaque opération : prix d'acquisition, frais de mutation et de notaire, budget travaux, frais financiers, frais de commercialisation. La marge nette et les ratios clés sont calculés automatiquement, avec des simulations pour tester l'impact du prix d'achat, des travaux ou du prix de revente."],
            ["Le logiciel gère-t-il la TVA sur marge ?", "Oui. Vous renseignez le prix d'achat et le prix de revente de chaque bien ; BeForBuild calcule la marge et vous aide à préparer la déclaration TVA sur marge, avec l'historique de chaque opération."],
            ["Puis-je suivre plusieurs biens en même temps ?", "Oui. Chaque bien est un projet indépendant, avec son bilan, son budget travaux, son planning et ses documents. Un tableau de bord consolidé vous donne la vision de l'ensemble de votre portefeuille : marge par bien, trésorerie globale, chantiers en cours."],
            ["Le suivi de chantier est-il adapté à la rénovation ?", "Oui. Le module Planning suit vos lots et vos délais (plomberie, électricité, peinture...), le module Contrats gère les devis et valide les situations de travaux des entreprises, et le module Documents centralise tous les justificatifs. BeForBuild est conçu pour les opérations de rénovation comme pour la construction."],
            ["Est-ce que ça remplace mon Excel ?", "Oui, sans tout réécrire. Vous importez vos bilans existants et vos données, puis BeForBuild structure le reste : bilan par bien, budget travaux, suivi de chantier, CRM de revente. Un seul outil au lieu d'une dizaine de fichiers."],
        ],
        "cta_title": "Prêt à structurer votre activité d'achat-revente",
        "cta_desc": "Demandez une démonstration personnalisée et découvrez BeForBuild sur vos propres opérations : bilan, travaux, fiscalité et revente.",
    },    {
        "slug": "logiciel-promoteur-immobilier",
        "title": "Logiciel Promoteur Immobilier : définition, fonctionnalités et tarifs | BeForBuild",
        "meta": "Logiciel promoteur immobilier : bilan d'opération, suivi des contrats, planning de chantier, documents et commercialisation, avec agents IA. Fonctionnalités, tarifs et démo.",
        "h1": "Logiciel promoteur immobilier : pilotez vos opérations de la conception à la commercialisation",
        "lead": "Bilan, contrats, planning, documents, commercial : le logiciel promoteur immobilier BeForBuild réunit tout le pilotage de vos opérations dans une seule plateforme.",
        "desc": "Un logiciel promoteur immobilier centralise la gestion d'une opération de promotion : le bilan financier, les contrats et marchés, le planning de chantier, les documents et la commercialisation. Conçu par un responsable de programme, BeForBuild remplace les fichiers Excel et les outils disjoints par une plateforme unique, enrichie d'agents IA.",
        "pains_title": "Ce qu'un logiciel promoteur immobilier doit résoudre",
        "pains": [
            {"icon": "dollar", "title": "Des bilans fragiles sur Excel", "desc": "Chaque opération mérite un bilan fiable. Sur Excel, les formules cassent, les versions divergent et la marge réelle reste floue."},
            {"icon": "file-text", "title": "Un suivi contractuel dispersé", "desc": "Marchés, avenants, ordres de service et facturation : sans outil dédié, les échéances s'oublient et la traçabilité manque."},
            {"icon": "calendar-list", "title": "Des plannings jamais à jour", "desc": "Chaque intervenant a sa propre version du planning ; les retards se découvrent trop tard, en réunion de chantier."},
            {"icon": "folder", "title": "Des documents éparpillés", "desc": "Emails, drive, classeurs : retrouver le bon document, la bonne version, prend des heures sur chaque opération."},
        ],
        "modules_title": "Les 5 modules du logiciel promoteur immobilier",
        "modules_desc": "Tout le cycle de l'opération, du bilan à la commercialisation, dans une base de projets partagée.",
        "highlights_title": "Ce que couvre un logiciel promoteur immobilier",
        "highlights": [
            {"icon": "dollar", "title": "Bilan d'opération et trésorerie", "desc": "Bilan promoteur structuré, trésorerie prévisionnelle, simulations et alertes de dépassement."},
            {"icon": "file-text", "title": "Contrats et marchés", "desc": "Suivi des contrats, avenants, ordres de service et facturation, avec signatures électroniques."},
            {"icon": "calendar-list", "title": "Planning de chantier", "desc": "Gantt interactif, jalons, dépendances, baselines et alertes automatiques."},
            {"icon": "users", "title": "Documents, IA et commercialisation", "desc": "GED avec IA, recherche intelligente, grille de prix et CRM acquéreurs."},
        ],
        "faq_title": "Questions fréquentes · Logiciel promoteur immobilier",
        "faqs": [
            ["Qu'est-ce qu'un logiciel promoteur immobilier ?", "Un logiciel promoteur immobilier est un outil qui centralise le pilotage d'une opération de promotion : bilan financier, suivi des contrats et marchés, planning de chantier, gestion documentaire et commercialisation. BeForBuild réunit ces fonctions dans une plateforme unique, avec des agents IA intégrés."],
            ["Quelles sont les fonctionnalités d'un logiciel promoteur immobilier ?", "Les fonctionnalités essentielles : bilan d'opération et trésorerie, suivi contractuel (contrats, avenants, OS/OF, signatures), planning de chantier (Gantt, jalons, alertes), gestion documentaire avec IA, et commercialisation (grille de prix, CRM acquéreurs)."],
            ["Quel est le prix d'un logiciel promoteur immobilier ?", "BeForBuild propose <strong>une seule offre par projet</strong> : le paiement unique à vie à 1 490 € HT, ou l'abonnement annuel à 690 € HT. Sans abonnement mensuel. Membres internes et externes illimités, tous les modules inclus. <a href=\"/tarifs\">Découvrez tous les tarifs</a>."],
            ["Un logiciel promoteur immobilier remplace-t-il Excel ?", "Oui, module par module. Votre bilan Excel devient le module Bilan, votre suivi de contrats devient le module Contrats, votre grille de prix devient le module Commercial. Vous importez vos données et migrez à votre rythme."],
            ["À qui s'adresse un logiciel promoteur immobilier ?", "Aux promoteurs immobiliers de moins de 50 salariés : indépendants, PME et sociétés de promotion qui pilotent leurs opérations sur Excel et des outils disjoints."],
        ],
        "cta_title": "Prêt à piloter vos opérations avec un vrai logiciel promoteur immobilier ?",
        "cta_desc": "Demandez une démonstration personnalisée et découvrez BeForBuild sur vos propres opérations : bilan, contrats, planning, documents et commercialisation.",
    },

]
