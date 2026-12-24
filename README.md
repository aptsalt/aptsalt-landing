# aptsalt-landing

Personal portfolio site: 27 AI engineering projects in four clusters (Foundations, Infrastructure, Agentic Products, In Market & Craft), with architecture diagrams and case-study pages for 19 of them.

**Live:** [aptsalt.github.io/aptsalt-landing](https://aptsalt.github.io/aptsalt-landing/)

## What is on the page

- **Hero timeline**: "From Silicon to Sentience", six eras from the transistor to agents.
- **Constellation**: an interactive Three.js scene where every project is a node orbiting one core, one tilted ring per cluster. Drag to rotate, hover for the project, click to open it. Source: `src/app/components/constellation-scene.ts` (scene) and `constellation.tsx` (React shell).
- **Cluster sections**: project cards with pointer tilt and a canvas fragment per cluster.
- **Project pages**: `/projects/<slug>` with the architecture diagram, decisions and links.

The project list and its copy live in `src/app/page.tsx`. Repos that are private on GitHub are listed in `src/app/lib/private-repos.ts`; their cards and pages show "Private" instead of a dead source link.

## Constellation notes

- three.js is imported dynamically, and only when the stage scrolls near the viewport, so it stays out of the initial bundle.
- The render loop stops when the stage leaves the viewport or the tab is hidden.
- `prefers-reduced-motion` gives a still scene that redraws only on interaction.
- No post-processing: glow is additive sprites, so it runs on integrated GPUs.
- If WebGL is unavailable the canvas is hidden and the cluster links remain.

## Stack

Next.js 16.5 (App Router, static export) · React 19.3 · TypeScript 6 · Tailwind CSS 4 · three.js 0.188 · Lenis · Lucide

## Architecture Diagrams

Each project page features a comprehensive Excalidraw architecture diagram with:
- Multi-zoom layout (summary bar → section boundaries → component detail)
- Evidence artifacts (dark code blocks with real configs, schemas, and metrics)
- 35-55 elements per diagram

Diagrams are generated via `scripts/generate-diagrams.py` and rendered to PNG with the Excalidraw renderer.

## Development

Node 26 (see `.nvmrc`).

```bash
npm install
npm run dev        # http://localhost:3000/aptsalt-landing
npm run lint
npm run typecheck
npm run build      # static export to /out
```

## Deploy

`.github/workflows/deploy.yml` lints, typechecks and builds on every push and pull request, and deploys the static export to GitHub Pages on pushes to `main`. The `basePath` is `/aptsalt-landing`.
