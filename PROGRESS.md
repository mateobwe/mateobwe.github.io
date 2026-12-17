# PROGRESS — portfolio v2 (branche `portfolio-v2`)

_Mis à jour le 17/12/2026 (après-midi) : corrections et ajout de projets (sections 1 à 11 du
second brief). Résultat CI : voir « Vérifications » ci-dessous._

## ⚠️ À lire d'abord
- **Le build Astro ne tourne pas en local sur ce PC** (contrôle d'application Windows, non
  contourné) : tout est vérifié dans GitHub Actions. Détails : `DECISIONS.md` § « Environnement local ».
- **Pas vu dans un vrai navigateur.** Seuls le circuit (aperçu reconstruit avec le vrai CSS, desktop
  et mobile, thèmes sombre et clair) et les images de couverture ont été rendus avec Chrome headless.
  Relis le reste (hero, cartes, filtre, vitrine) avant de merger.
- État CI (sans authentification, limite 60 requêtes/heure) :
  `curl -s "https://api.github.com/repos/mateobwe/mateobwe.github.io/actions/runs?branch=portfolio-v2&per_page=2"`
  puis `…/actions/runs/<id>/jobs` et `…/check-runs/<job_id>/annotations`.

## Merger et mettre en ligne
1. Relire la branche : `git log main..portfolio-v2 --oneline`, puis ouvrir une PR `portfolio-v2 → main`.
2. GitHub → **Settings → Pages → Build and deployment → Source : « GitHub Actions »**, **avant**
   de merger (sinon Pages sert `main` tel quel, et la racine n'aurait plus d'`index.html`).
3. Merger la PR. `deploy.yml` builde et déploie. Vérifier https://mateobwe.github.io/ et
   https://mateobwe.github.io/bubblehunt/.

## Fait — corrections et ajout de projets
1. **Ancien projet de quiz supprimé** partout (contenu, CI, docs) ; la recherche `git grep -i` sur
   son nom ne renvoie rien. L'image OG et le JSON-LD ne le mentionnaient pas.
2. **Textes « méta » retirés** (EN/FR, clés i18n supprimées) — liste exacte dans DECISIONS.md.
3. **Parcours** : 6 étapes chronologiques sur un circuit à **deux fils** ; GEISER et Forum by INSA
   sont des portes **contrôlées par le fil INSA**.
4. **About** : langues (FR, ES, EN TOEIC 990, DE) et compétences techniques.
5. **Contact** : GitHub et LinkedIn ; e-mail vide, donc non affiché.
6. **QuTOHack 2026** réécrit depuis le README du repo, figure GHZ-20 (Emerald) en couverture.
7. **FirePulse** (moteur de détection) vérifié dans le code ; aucune métrique de modèle.
8. **Sound Quest (PIR)** depuis le rapport, les slides et le repo ; graphique du benchmark TTS en couverture.
9. **Contrôleur auto-adaptatif Kubernetes (SDCI)** vérifié dans le code ; couverture abstraite (boucle MAPE-K).
10. **Analyse Spotify (AEVD)** depuis le rapport et le code R ; **repo privé → aucun lien affiché** ;
    projet créé (analyse aboutie avec rapport et conclusions), **non featured** (analyse
    exploratoire de cours, sans modèle).
11. Ordre QuTOHack → FirePulse → PIR → SDCI → Spotify → BubbleHunt ; tags harmonisés ; **filtre par
    tag** accessible ; toutes les pages projet (EN + 1 FR) dans axe, pa11y et Lighthouse ; présence
    de chaque page dans le sitemap vérifiée en CI ; la CI échoue si un `TODO` apparaît dans une page publiée.

## Mise à jour (BubbleHunt, sources)
- BubbleHunt : date 2022, affichée à l'année (« 2022 ») grâce au nouveau champ `datePrecision: year` ;
  mention « 2nd year, INSA Toulouse » (EN, résumé + texte) et « 2e année, INSA Toulouse » (résumé FR).
- Nouveau champ optionnel `paper` dans le schéma des projets, prêt pour l'article du PIR.

## Vérifications
- **CI verte** sur `5ad50db` (run 50072949687) : typecheck, build, smoke tests (chaque page
  projet EN + FR, présence dans le sitemap, aucun « TODO » dans le HTML publié),
  lychee liens + ancres, axe-core sans violation (10 pages × thèmes sombre et clair), Lighthouse ≥ 0,95
  sur la home EN/FR et les 6 pages projet.
- Chaque section a eu son run vert (sections 2 et 5 vérifiées ensemble, cf. DECISIONS).

## TODO(mateo) — restants (aucun n'est visible sur le site)
- [ ] **SDCI** : date du projet (non trouvée dans le README ; je n'ai pas utilisé les dates de commit)
      → `src/content/projects/sdci-kubernetes-controller.md`.
- [ ] **Certificat QuTOHack** : déposer le fichier dans `public/credentials/`, puis dans
      `qutohack-2026-participation.md` : `status: obtained`, `issuedOn`, `file`, `image`.
- [ ] Passer le repo https://github.com/mateobwe/insa-5a-aevd-spotify en public, puis ajouter
      son lien dans `src/content/projects/spotify-data-analysis.md` (liste `links:`, par exemple
      `- label: Code` / `href: https://github.com/mateobwe/insa-5a-aevd-spotify`).
- [ ] Ajouter l'article de recherche du PIR comme source sur la page Sound Quest. Avant de publier le
      PDF, retirer les adresses e-mail des auteurs ; sinon, mettre un lien vers une version hébergée
      ailleurs. **Fichier à remplir : `src/content/projects/pir-voice-game.md`, champ `paper:`**
      (vide aujourd'hui = rien d'affiché). Valeur : une URL absolue, ou un PDF déposé dans
      `public/projects/` (par exemple `paper: /projects/pir-paper.pdf`). Le lien apparaît alors sous
      « Links » avec le libellé « Research paper » / « Article de recherche ».
- [ ] **Japonais** : `src/i18n/ja.json` + `ja` dans `astro.config.mjs` et `PUBLISHED_LOCALES`
      (+ `src/pages/ja/…` sur le modèle de `src/pages/fr/`).

## Points ouverts
- **pa11y-ci** (non bloquant) signale des erreurs de contraste qu'axe-core et Lighthouse ne
  reproduisent pas (cf. DECISIONS). À vérifier à l'œil ou avec l'extension axe DevTools.
- **README du repo Spotify** : il décrit un autre jeu de données (30 000 morceaux, Kaggle) que
  celui réellement utilisé (114 000 morceaux, Hugging Face, cf. rapport). La page suit le rapport.
- Avertissements de dépréciation Node 20 sur certaines actions GitHub ; sans impact aujourd'hui.

## Fait (PHASE 1)
- [x] Audit du repo, branche `portfolio-v2`, `DECISIONS.md`, `PROGRESS.md`.
- [x] BubbleHunt → `public/bubblehunt/` via `git mv`. Vérifié avec un serveur statique local :
      `/bubblehunt/`, `js/code.js`, `styles/styles.css`, `images/image.png` → HTTP 200 ; `code.js` parse.
- [x] `_inbox/` et `reprise.bat` dans `.gitignore`.
- [x] Squelette Astro 7.5 + TypeScript strict + `@astrojs/sitemap` + `@astrojs/check`.
- [x] Schémas Zod `projects` et `credentials` (`src/content.config.ts`).
- [x] Contenus : `qutohack-2026`, `bubblehunt` ; credentials IBM ×2 + QuTOHack (upcoming).
- [x] Images des badges extraites des PDF → `public/credentials/`.
- [x] i18n : `src/i18n/{en,fr,ja}.json` + helpers (`useTranslations`, `localizePath`, `pick`). JA vide, non publié.
- [x] Design system : `src/styles/tokens.css` (sombre par défaut + clair), `global.css`, utilitaires `.ket`, `.card`, `.tag`, `.btn`.
- [x] Layout : `BaseLayout` (meta, OG de base, hreflang, canonical, skip link, script thème sans flash),
      `Header` (nav |section⟩, langue, thème), `Footer`, `Ket`, `ThemeToggle`. Favicon `|ψ⟩` SVG.
- [x] Pages `/` et `/fr/` = **placeholder** (`src/components/pages/HomePage.astro`) qui liste les contenus.
- [x] Workflow `CI` (npm ci → astro check → build → smoke test des fichiers BubbleHunt).
- [x] README (5 lignes) + exemples commentés dans `docs/examples/`.

## Fait (PHASE 2)
5. [x] Sections de la home : hero + **sphère de Bloch** (SVG + petite île JS, vecteur suit la souris,
       statique si `prefers-reduced-motion`), |about⟩ avec **parcours en circuit quantique**
       (portes sur un fil), |projects⟩ (cartes + effet « superposition » au survol),
       |credentials⟩ (vitrine très visible, slot « à venir »), |lab⟩ (BubbleHunt), |contact⟩.
       Pages détail `src/pages/projects/[slug].astro` + `src/pages/fr/projects/[slug].astro`.
       → Fait : `BlochSphere.astro` + `lib/bloch.ts` (projection testée : erreur aller-retour ~1e-14),
       `Circuit.astro` + `data/journey.ts`, `ProjectCard.astro`, `sections/*`, `pages/ProjectPage.astro`.
       Non vérifié visuellement (pas de build local) : à relire dans le navigateur au matin.
6. [x] i18n : déplacer tous les textes de sections dans en/fr.json ; SEO : image OG `public/og.png`
       (référencée par `BaseLayout` mais **pas encore créée**), robots.txt, vérifier sitemap.
       → Fait : `public/og.png` (source `docs/og/og.html`), `robots.txt`, `404.astro` (noindex),
       JSON-LD `Person`, `og:*`, sitemap (404 exclue, `/bubblehunt/` ajoutée).
7. [x] `deploy.yml` (push `main` → build → `actions/upload-pages-artifact` → `actions/deploy-pages`) ;
       ajouter vérification des liens (lychee sur `dist/`) au CI.
       → Fait. lychee en mode hors-ligne (liens internes + ancres) ; a trouvé et fait corriger
       les liens de langue de la page 404.
8. [x] Tests en CI : axe-core (bloquant, 2 thèmes), Lighthouse CI (bloquant, ≥ 0.95 ; obtenu 100 partout), pa11y-ci (informatif).
9. [x] Récap final ici : TODO(mateo), comment merger, activer Pages (Settings → Pages → Source : GitHub Actions).
