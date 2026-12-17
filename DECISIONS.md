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
  - **`date` est optionnelle** : je n'invente pas de date (QuizUp, BubbleHunt → TODO).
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
  mesure (Master actuel). **L'ordre est une supposition** (je n'ai pas les dates) : à vérifier.
  Seule date affichée : INSA 2026 (donnée fournie). En mobile, le fil devient vertical.
- **Effet superposition** : deux contours fantômes (cyan |0⟩ / violet |1⟩) qui se séparent au
  survol ou au focus puis se recombinent ; désactivé sous `prefers-reduced-motion`. La carte entière
  est cliquable via un seul lien (pas de liens dupliqués pour les lecteurs d'écran).
- **Contact** : `src/data/profile.ts` ; un lien vide n'est pas affiché. Tant que les trois sont
  vides, la section affiche « Contact links are on their way. » (pas de TODO visible).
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
