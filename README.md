# aptsalt-landing

Personal portfolio site: 27 AI engineering projects told as one scroll story in four chapters (Weights, Plumbing, Trust, Market), with architecture diagrams and case-study pages for 19 of them.

**Live:** [aptsalt.github.io/aptsalt-landing](https://aptsalt.github.io/aptsalt-landing/)

## What is on the page

- **One particle sculpture** sits behind the whole page and re-forms per chapter: a seed, a layered network, a request router, a hash chain, a globe, a road, and the seed again. Source: `src/app/components/story-scene.ts`.
- **Scroll logic**: `src/app/components/story-stage.tsx` runs one scroll loop that drives the sculpture, the chapter rail, the word-by-word prologue and the text reveals.
- **Ledger**: each chapter lists its projects with one real figure each. Lead projects get a full row; the rest sit in a two-column index.
- **Project pages**: `/projects/<slug>` with the architecture diagram, decisions and links.

The project list, experience and skills live in `src/app/lib/work.ts`. Repos that are private on GitHub are listed in `src/app/lib/private-repos.ts`; they show "Private source" instead of a dead link.

## Sculpture notes

- three.js is imported dynamically, so it stays out of the initial bundle.
- One draw call: about 11,000 points on desktop and 5,200 on phones, morphing between two target buffers in the vertex shader.
- The render loop stops when the tab is hidden.
- `prefers-reduced-motion` removes drift, pulses and reveals; shapes switch without easing.
- If WebGL is unavailable the page reads the same without the sculpture.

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
