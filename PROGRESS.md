# PROGRESS — portfolio v2 (branche `portfolio-v2`)

_Récap final, 17/12/2026 (Europe/Paris). Toutes les tâches 1→9 sont faites. **CI verte** sur la
branche : typecheck, build, liens, axe 0 violation (2 thèmes), Lighthouse **100/100/100/100**
sur `/`, `/fr/` et `/projects/qutohack-2026/`._

## ⚠️ À lire d'abord
- **Le build Astro ne tourne pas en local sur ce PC** : la politique de contrôle d'application
  Windows bloque les binaires natifs non signés (rolldown, compilateur Astro). Je ne l'ai pas
  contournée ; tout est vérifié dans GitHub Actions. Pour développer en local : autoriser ces
  fichiers, ou utiliser WSL / Docker / Codespaces. Détails : `DECISIONS.md` § « Environnement local ».
- **Rien n'a été vu dans un vrai navigateur** (à part l'image OG). Les tests automatiques passent,
  mais relis le rendu visuel (hero, circuit, cartes, vitrine) avant de merger.
- État CI (sans authentification) :
  `curl -s "https://api.github.com/repos/mateobwe/mateobwe.github.io/actions/runs?branch=portfolio-v2&per_page=2"`
  puis `…/actions/runs/<id>/jobs` et `…/check-runs/<job_id>/annotations`.

## Merger et mettre en ligne
1. Relire la branche : `git log main..portfolio-v2 --oneline`, puis ouvrir une PR `portfolio-v2 → main`
   (la CI tourne sur la PR).
2. Remplir les TODO(mateo) ci-dessous (au minimum les liens de contact).
3. GitHub → **Settings → Pages → Build and deployment → Source : « GitHub Actions »**.
   (Sans ça, Pages continue de servir `main` tel quel, et la racine n'aurait plus d'`index.html`.)
4. Merger la PR. `deploy.yml` builde et déploie. Vérifier https://mateobwe.github.io/ et
   https://mateobwe.github.io/bubblehunt/.

## TODO(mateo) — infos à fournir
- [ ] **Contact** : GitHub, LinkedIn, e-mail → `src/data/profile.ts` (section masquée tant que vide).
- [ ] **QuizUp** : date, stack, liens, rôle, contexte, résultats → `src/content/projects/quizup.md`
      (le résumé et la page affichent des « TODO(mateo) » visibles, comme demandé).
- [ ] **QuTOHack 2026** : problème traité, approche, résultat, stack, liens → `qutohack-2026.md` (TODO visibles).
- [ ] **BubbleHunt** : date de création → `bubblehunt.md` (sinon la carte affiche « — »).
- [ ] **Certificat QuTOHack** : déposer le fichier dans `public/credentials/`, puis dans
      `qutohack-2026-participation.md` : `status: obtained`, `issuedOn`, `file`, `image`.
- [ ] **Parcours** : dates et ordre réel (Sopra Steria, Hamburg, GEISER, début du Master) → `src/data/journey.ts`.
- [ ] **Japonais** : `src/i18n/ja.json` + ajouter `ja` dans `astro.config.mjs` et `PUBLISHED_LOCALES`
      (il faudra aussi créer `src/pages/ja/…`, sur le modèle de `src/pages/fr/`).

## Points ouverts
- **pa11y-ci** (non bloquant) signale des erreurs de contraste qu'axe-core et Lighthouse ne
  reproduisent pas (cf. DECISIONS). À vérifier à l'œil ou avec l'extension axe DevTools.
- Les actions `upload/download-artifact`, `upload-pages-artifact` et `deploy-pages` peuvent
  afficher un avertissement de dépréciation Node 20 ; sans impact aujourd'hui.

## Fait (PHASE 1)
- [x] Audit du repo, branche `portfolio-v2`, `DECISIONS.md`, `PROGRESS.md`.
- [x] BubbleHunt → `public/bubblehunt/` via `git mv`. Vérifié avec un serveur statique local :
      `/bubblehunt/`, `js/code.js`, `styles/styles.css`, `images/image.png` → HTTP 200 ; `code.js` parse.
- [x] `_inbox/` et `reprise.bat` dans `.gitignore`.
- [x] Squelette Astro 7.5 + TypeScript strict + `@astrojs/sitemap` + `@astrojs/check`.
- [x] Schémas Zod `projects` et `credentials` (`src/content.config.ts`).
- [x] Contenus : `quizup`, `qutohack-2026`, `bubblehunt` ; credentials IBM ×2 + QuTOHack (upcoming).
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
