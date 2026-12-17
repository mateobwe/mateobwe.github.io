# PROGRESS — portfolio v2 (branche `portfolio-v2`)

_Dernière mise à jour : PHASE 2 en cours, 17/12/2026 (Europe/Paris). **CI verte** sur `01c686e` (typecheck + build + smoke test + liens/ancres)._


## ⚠️ À lire d'abord
- **Le build Astro ne tourne pas en local sur ce PC** : la politique de contrôle d'application
  Windows bloque les binaires natifs non signés (rolldown, compilateur Astro). Je ne l'ai pas
  contournée. **La vérification se fait par GitHub Actions** (`CI` sur chaque push de
  `portfolio-v2`). État via l'API publique :
  `curl -s "https://api.github.com/repos/mateobwe/mateobwe.github.io/actions/runs?branch=portfolio-v2&per_page=1"`
  puis `…/actions/runs/<id>/jobs` pour voir l'étape en échec, et
  `…/check-runs/<job_id>/annotations` pour le message d'erreur.
- Détails dans `DECISIONS.md` § « Environnement local ».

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

## Reste à faire (PHASE 2)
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
8. [ ] Tests en CI : pa11y-ci ou axe sur `dist/` servi, Lighthouse CI (lhci) avec seuils 0.95.
9. [ ] Récap final ici : TODO(mateo), comment merger, activer Pages (Settings → Pages → Source : GitHub Actions).

## Prochaine étape exacte
Point 8 : Lighthouse CI + pa11y (axe) dans un job `quality`, résultats remontés en annotations.

## TODO(mateo) — infos à fournir
- [ ] Liens GitHub, LinkedIn, e-mail (section contact + footer).
- [ ] QuizUp : date, stack, liens, rôle, contexte, résultats (`src/content/projects/quizup.md`).
- [ ] QuTOHack 2026 : problème traité par l'équipe, approche, résultat, stack, liens (`qutohack-2026.md`).
- [ ] BubbleHunt : date de création (`bubblehunt.md`).
- [ ] Certificat QuTOHack : fichier à déposer dans `public/credentials/` puis passer `status: obtained`.
- [ ] Dates du parcours (Sopra Steria, Hamburg, présidence GEISER, début du Master) pour le circuit.
- [ ] Traductions japonaises (`src/i18n/ja.json`) si souhaité.
