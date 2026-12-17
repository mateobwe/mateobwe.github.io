# DECISIONS — portfolio v2

Choix faits en autonomie (nuit du 16→17 déc. 2026). Tout est réversible ; rien n'est mergé dans `main`.

## Repo & git
- **Branche `portfolio-v2`** créée depuis `main` (commit `7813539`). `main` n'est pas touchée.
- **BubbleHunt → `public/bubblehunt/`** via `git mv` (historique conservé). Dans Astro, tout ce qui
  est dans `public/` est copié tel quel à la racine du build, donc le jeu est servi à
  `/bubblehunt/` sans aucune modification. Tous ses chemins sont relatifs (`./js/code.js`,
  `./styles/styles.css`, `./images/image.png`) et `code.js` ne charge aucune ressource : rien à réécrire.
- Remarque : l'ancien `index.html` n'avait pas de front matter `title: BubbleHunt`, seulement
  `<title>BubbleHunt</title>`. Rien à adapter.
- **`.gitignore`** : `_inbox/` (sources privées, jamais publiées), `reprise.bat` (script local
  avec un chemin machine), `node_modules/`, `dist/`, `.astro/`.

## Stack
- **Astro 7.5** (dernière version stable au 17/12/2026), TypeScript strict, content collections
  via `src/content.config.ts` + loader `glob`, schémas Zod (`astro/zod`, Zod 4).
- **`@astrojs/sitemap`** pour le sitemap ; `@astrojs/check` + `typescript` pour le typecheck.
- **Node ≥ 22.23** (exigence d'Astro 7) ; la CI utilise Node 24.
- **Zéro police web** : piles système (sans + mono). Meilleur score perf, pas de FOUT.

## Content collections
- `projects` : `title, summary, date?, tags, stack, links[{label, href}], cover?, featured,
  draft, order` + bloc optionnel `i18n.fr / i18n.ja` pour surcharger title/summary.
  - **`date` est optionnelle** : je n'invente pas de date (BubbleHunt → TODO).
  - **`links` est une liste `{label, href}`** plutôt qu'un objet figé : un projet peut avoir
    repo, démo, slides… sans toucher au schéma.
- `credentials` : `title, issuer, issuedOn?, type: badge|certificate|award, verifyUrl?, image?,
  file?, status: obtained|upcoming, order` + `i18n`. Règle : `issuedOn` obligatoire si `obtained`.
- Le corps Markdown d'un projet = contenu de sa page détail. Le texte est en anglais
  (langue par défaut) ; le résumé a une version FR via `i18n.fr`.

## Badges
- Le PDF annoncé `_inbox/IBM_Quantum_Badges.pdf` **n'existe pas** ; il y a deux PDF :
  `IBMDesign20260315-33-d9rb7h.pdf` (Basics of Quantum Information) et
  `QuantumEnigmas_Badge20260305-31-q7fxe8.pdf`. Images extraites avec `pdfimages -png` (MiKTeX)
  → `public/credentials/ibm-basics-of-quantum-information.png` (1080², 46 Ko) et
  `public/credentials/ibm-quantum-enigmas.png` (600², 14 Ko). Les masques alpha (coins) ne sont
  pas appliqués (Pillow/PyMuPDF absents) : les visuels sont carrés, le CSS arrondit les coins.

## i18n
- Anglais par défaut (sans préfixe), français sous `/fr/`. Routing natif Astro.
- `src/i18n/{en,fr,ja}.json` ; `ja.json` est **vide** et `ja` n'est **pas publié**
  (`PUBLISHED_LOCALES` dans `src/i18n/index.ts` + `locales` dans `astro.config.mjs`).
  Les clés manquantes retombent sur l'anglais.
- Les titres Dirac (`|about⟩`…) restent en anglais dans les deux langues (c'est une signature visuelle).

## Design
- Sombre par défaut (`data-theme="dark"` sur `<html>`), clair en option ; le choix est mémorisé
  dans `localStorage` et appliqué par un petit script inline (pas de flash).
  Je n'ai **pas** suivi `prefers-color-scheme` : la consigne dit « sombre par défaut ».
- Palette froide : fond bleu nuit `#070b14`, accent cyan lumineux `#5ee6ff`, second accent violet.
  En clair, l'accent devient `#006d8a` pour garder le contraste AA.
- Anneau de focus jaune (`--focus`), distinct de l'accent, pour la navigation clavier.

## Environnement local (important)
- Sur ce PC, **la stratégie de contrôle d'application Windows (Smart App Control / WDAC) bloque
  les binaires natifs non signés** de la chaîne Astro 7 (`@rolldown/binding-win32-x64-msvc`,
  `@astrojs/compiler-binding`). `astro build` / `astro dev` ne peuvent donc pas tourner nativement.
- Je n'ai **pas** contourné cette politique (pas de WSL/WASM/binaire alternatif) : la vérification
  du build se fait dans **GitHub Actions** (Ubuntu), via `.github/workflows/ci.yml` sur la branche
  `portfolio-v2`. Pour builder en local, il faudra autoriser ces fichiers ou builder dans
  WSL/Docker toi-même.

## PHASE 2
- **Sphère de Bloch** : SVG statique calculé au build (`src/lib/bloch.ts`, projection maison
  azimut −35° / élévation 18°) + un seul script client qui déplace le vecteur. La pointe suit
  exactement le pointeur (projection inverse sur l'hémisphère visible). Sans pointeur : lente
  précession. Avec `prefers-reduced-motion` : pas de précession, le vecteur saute directement à la
  position du pointeur (pas d'interpolation). Boucle `requestAnimationFrame` coupée hors écran et
  onglet caché. La sphère est décorative pour les lecteurs d'écran (`role="img"` + `aria-label`).
- **Parcours en circuit** : `src/data/journey.ts`, une `<ol>` (lisible sans CSS) posée sur un fil
  `|0⟩ → … → mesure`. Portes : H (INSA), X (Sopra Steria), SWAP (échange Hamburg), CX (GEISER),
  mesure (Master actuel). _(Remplacé : voir « Corrections et projets » plus bas.)_
  Seule date affichée : INSA 2026 (donnée fournie). En mobile, le fil devient vertical.
- **Effet superposition** : deux contours fantômes (cyan |0⟩ / violet |1⟩) qui se séparent au
  survol ou au focus puis se recombinent ; désactivé sous `prefers-reduced-motion`. La carte entière
  est cliquable via un seul lien (pas de liens dupliqués pour les lecteurs d'écran).
- **Contact** : `src/data/profile.ts` ; un lien vide n'est pas affiché ; sans aucun lien, la section
  entière est masquée (voir « Corrections et projets »).
  Je n'ai pas utilisé d'adresse e-mail ni de profil que je pourrais deviner.
- **Textes** : j'ai retiré deux phrases que j'avais d'abord écrites mais qui n'étaient pas fondées
  (« based in Turin », « open to internships »). La phrase de contact reste neutre.
- **Pages projet** : le corps Markdown est en anglais ; la version FR affiche une note
  « Le détail de ce projet est rédigé en anglais » et `lang="en"` sur le contenu.
- **Image OG** : rendue avec Chrome headless depuis `docs/og/og.html` (pas de dépendance d'image).
- **SEO** : canonical, hreflang (en/fr/x-default), OG/Twitter, JSON-LD `Person` (faits fournis
  uniquement), sitemap avec `/bubblehunt/`, 404 en `noindex`, robots.txt.
- **CSS inline** (`inlineStylesheets: 'always'`) : ~10 Ko, supprime la requête bloquante.
- **CI** (`ci.yml`) : job `build` (npm ci → astro check → build → présence des fichiers clés →
  lychee hors-ligne liens + ancres) puis job `quality` : axe-core (puppeteer-core + Chrome du
  runner, 5 pages × thèmes sombre et clair, WCAG 2.2 AA) **bloquant**, Lighthouse CI
  (3 runs, médiane, mobile par défaut, seuil 0,95 sur les 4 catégories) **bloquant**, pa11y-ci
  **informatif**. Les résultats remontent en annotations GitHub (lisibles sans accès aux logs).
- **pa11y vs axe** : pa11y-ci 5 signale des erreurs de contraste sur presque tous les liens et
  boutons (en-tête, CTA), y compris en thème sombre où les ratios mesurés sont de 12 à 16:1.
  axe-core lancé directement et Lighthouse (axe lui aussi) donnent 0 violation et 100/100.
  Je l'ai laissé non bloquant plutôt que de masquer le problème : à regarder (cf. PROGRESS).
- **Lighthouse « en local »** : impossible sur ce PC (pas de build local, cf. plus haut) ; il
  tourne dans la CI, sur le build réel.

## Corrections et projets (17/12/2026, après-midi)

### Méthode
- Chaque repo a été cloné dans un dossier temporaire **hors du repo du portfolio** et lu (README,
  code, rapports), sans exécuter son code. Les PDF/DOCX/PPTX de `_inbox/` ont été lus en local ;
  `_inbox/` reste ignoré par git.
- Le fichier de slides s'appelle `_inbox/Presentation.pptx` (et non `Presentation_1.pptx`).
- Aucune adresse e-mail, aucun numéro, aucune IP, aucun nom de coéquipier repris (le Jenkinsfile de
  FirePulse contient une IP, le rapport PIR les noms et e-mails de l'équipe, le lien de présentation
  QuTOHack le nom d'un coéquipier : rien de cela n'est publié).

### 1. Ancien projet de quiz
- Supprimé du contenu, de la CI (smoke test, axe, pa11y), du schéma (commentaire d'exemple) et des docs.
  L'image OG et le JSON-LD ne le citaient pas : rien à régénérer.

### 2. Textes « méta » supprimés (EN et FR, clés i18n retirées)
- Hero : l'indication « move your pointer over the sphere » ; le libellé ARIA de la sphère est
  réduit à « Bloch sphere of a single qubit » (il décrivait le comportement).
- About : « Journey, as a quantum circuit » et « Each gate is a step… ». Le circuit garde un titre
  Dirac `|journey⟩` (h3) pour la structure et l'accessibilité.
- Projects : « Things I've built or hacked on. Each card is one Markdown file. »
- Credentials : « Verified badges and certificates… » et « Certificate pending, will appear here once
  issued. » (le badge « coming soon » reste).
- Lab : « Experiments and side quests. The first version of this website lives here. » et la phrase
  « Originally the whole of mateobwe.github.io. » ; corps du projet BubbleHunt réécrit sans parler du site.
- Contact : la phrase d'accroche (doute → supprimée) et « Contact links are on their way. » ;
  la section est masquée s'il n'y a aucun lien.
- Pages projet (FR) : la note « Le détail de ce projet est rédigé en anglais » (l'attribut
  `lang="en"` reste sur le contenu).
- Pied de page : « Built with Astro. No tracking. » et le lien « Source » vers le code du site.
- Conservés : le texte de la 404 (« This page collapsed into |∅⟩… »), qui n'explique pas le site.

### 3. Parcours : circuit à deux fils
- Fil 0 (cyan) = cursus ; fil 1 (violet) = engagements et travail. Lecture gauche → droite
  (haut → bas sur mobile), ordre chronologique :
  - **H** — INSA (2021–2026) : point de départ qui ouvre une superposition de possibles.
  - **SWAP** — Hamburg : l'échange, dessiné comme un vrai SWAP (× sur les deux fils, reliés).
  - **CX** — GEISER : contrôle ● sur le fil INSA, cible ⊕ sur le second fil. Montre que la
    présidence a eu lieu *pendant* l'INSA et en dépend.
  - **CZ** (contrôle ● + porte Z) — Forum by INSA : lui aussi conditionné par l'INSA.
  - **U** — Sopra Steria : porte générique (transformation) sur le second fil ; une seule étape
    avec les deux périodes (stage puis alternance).
  - **Mesure** — Politecnico di Torino, toujours en dernier.
- Dates telles que fournies (mois abrégés EN/FR).

### 4–5. About et contact
- Langues dans une liste de définitions, compétences en étiquettes. L'ancien encadré « Quick facts » est remplacé.
- `about.p2` mis à jour (stage puis alternance chez Sopra Steria, une année de présidence GEISER).
- LinkedIn affiché décodé (`pérez`) ; liens avec `rel="me"`.

### 6–10. Projets
- **Couvertures** : vraies figures quand elles sont lisibles :
  - QuTOHack : oscillation de parité GHZ-20 sur Emerald (run « readout-aware »), copiée telle quelle.
  - FirePulse : deux panneaux d'une figure de debug du jeu de test (image VIIRS de nuit avec les
    zones de feu, et le masque de feu), recadrés côte à côte en 16:9. Pas les courbes de métriques
    ni les grilles de validation (pleines de scores de confiance).
  - PIR : le graphique du benchmark TTS du rapport (c'est la partie de Mateo), centré en 16:9.
  - Spotify : le box plot « popularité par genre » du repo.
  - SDCI : aucune figure dans le repo, donc couverture **abstraite** en SVG (boucle MAPE-K autour de K,
    palette du site).
- Nouveau champ optionnel **`coverAlt`** dans le schéma : texte alternatif de la figure sur la page
  détail (sur les cartes l'image reste décorative). La page détail affiche la figure entière
  (`object-fit: contain`, ratio 16:9 réservé, pas de décalage de mise en page).
- **Dates** : précision au mois (le schéma garde une date complète ; le 1er du mois est indiqué
  en commentaire comme « month precision ») ; cartes et pages détail n'affichent que mois + année.
  SDCI et BubbleHunt n'ont pas de date (aucune fournie ; je n'ai pas déduit de date des commits) :
  la carte n'affiche alors rien (plus de « — »).
- **QuTOHack** : uniquement le README. La machine 5 qubits s'y appelle « Lagrange Spark » : j'ai
  gardé ce nom. Le chiffre clé est formulé comme dans le README (fidélité brute GHZ-20 0,470 → 0,569).
- **FirePulse** : tout vérifié dans le code (YOLO segmentation, GeoTIFF via rasterio, sortie
  feu/confiance/sévérité/polygones, `/run-detection`, `/health`, APScheduler, modèles v1→v15,
  CodeCarbon, Dockerfile multi-étapes, CI → GHCR, Jenkins + docker compose). Le « rollback »
  correspond à la politique `failure_action: rollback` du docker-compose, à côté du healthcheck :
  décrit tel quel. La simulation est décrite comme elle est codée (image de test au hasard → alerte).
- **PIR** : chiffres repris du rapport (15,26 s vs 0,74 s, plus de 30 voix FR, ~20×). L'enquête
  ASEI/UCRM est mentionnée sans résultat. Titre de la page : le nom du jeu dans le rapport, « Sound Quest ».
- **Spotify (AEVD)** : le repo est **privé** (404 pour les visiteurs) → pas de lien. Son README
  décrit un autre jeu de données ; j'ai suivi le rapport et le code R. Pas de modèle prédictif :
  analyse exploratoire → **non featured**.

### 11. Tags, ordre, filtre, CI
- Tags : quantum · ML · computer vision · DevOps · cloud · Kubernetes · accessibility · speech AI ·
  data, plus `game` pour BubbleHunt (seule exception, faute d'équivalent dans la liste).
- **Filtre par tag** : simple et accessible. Groupe de boutons `aria-pressed`, annonce du nombre de
  projets via une région `aria-live`, aucun effet sans JavaScript (le filtre reste caché, tout est visible).
- CI : smoke test de chaque page projet EN + FR et de sa présence dans le sitemap ; axe sur toutes
  les pages projet (+ une FR) dans les deux thèmes ; Lighthouse sur la home EN/FR et les 6 pages
  projet ; échec si « TODO » apparaît dans le HTML publié.
- Vérification de la CI : la limite de 60 requêtes/heure de l'API GitHub non authentifiée a été
  atteinte une fois ; j'ai ensuite relevé l'intervalle de sondage à 60 s.
- Sections 2 et 5 ont été poussées ensemble : la section 2 seule masquait la section contact
  (liens encore vides), ce qui cassait l'ancre `#contact` vérifiée par lychee.

## Mise à jour BubbleHunt et sources
- **`datePrecision`** (`month` par défaut, ou `year`) : BubbleHunt n'a qu'une année (2022). Sans ce
  champ, la carte aurait affiché « Jan 2022 », un mois inventé. Avec `year`, elle affiche « 2022 », et
  l'attribut `datetime` suit la même précision (`2022`, ou `2026-01` pour un mois).
- **`paper`** : un champ dédié plutôt qu'une entrée dans `links`, pour que la valeur vide soit valide et
  n'affiche rien. Rempli, il s'ajoute à la liste des liens de la page détail avec le libellé
  « Research paper » / « Article de recherche ». Le commentaire du front matter ne contient pas le
  mot TODO (la CI vérifie le HTML publié, mais autant garder les sources propres) ; la tâche est suivie
  dans PROGRESS.md.
