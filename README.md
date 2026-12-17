# mateobwe.github.io

Portfolio (Astro). `npm ci && npm run dev` · build: `npm run build` · BubbleHunt lives in `public/bubblehunt/`.

## Add a project / a credential
1. **Project:** copy `docs/examples/project.example.md` to `src/content/projects/<slug>.md` and fill the front matter.
2. **Credential:** copy `docs/examples/credential.example.md` to `src/content/credentials/<slug>.md`; put its image/PDF in `public/credentials/`.
3. Nothing else to edit: the schema (`src/content.config.ts`) validates the file at build time.
4. `draft: true` hides a project; `status: upcoming` shows a credential as "coming soon".
5. Commit & push to `main` → GitHub Actions builds and deploys.
