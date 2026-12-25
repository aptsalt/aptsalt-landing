# aptsalt-landing

Personal portfolio site: 27 AI engineering projects told as one scroll story in four chapters (Weights, Plumbing, Trust, Market), then a second act, The workshop, about the films, sets, models and tools built at home. There are case-study pages under `/projects` for the repos and for five of the workshop tools.

**Live:** [aptsalt.github.io/aptsalt-landing](https://aptsalt.github.io/aptsalt-landing/)

## What is on the page

- **One particle sculpture** sits behind the whole page and re-forms per chapter: a seed, a layered network, a request router, a hash chain, a globe, a road, and the seed again. Source: `src/app/components/story-scene.ts`.
- **Scroll logic**: `src/app/components/story-stage.tsx` runs one scroll loop that drives the sculpture, the chapter rail, the word-by-word prologue and the text reveals.
- **Ledger**: each chapter lists its projects with one real figure each. Lead projects get a full row; the rest sit in a two-column index.
- **Project pages**: `/projects/<slug>` with the architecture diagram, decisions and links.

The project list, experience and skills live in `src/app/lib/work.ts`. Repos that are private on GitHub are listed in `src/app/lib/private-repos.ts`; they show "Private source" instead of a dead link.

## The workshop act

The second half of the home page (`src/app/components/workshop.tsx`) is a record of work done at home on three machines. It runs in ten numbered plates and ends with a list of failures and the rule each one left.

- **Machines**: `machines-diorama.tsx` draws the desk as an isometric SVG. No data behind it.
- **Worlds**: `worlds-splat.tsx` shows a still frame first. The 14 MB Gaussian splat (`public/splat/ramen-450k.splat`) and its renderer load only when the section is near the viewport, and not at all with reduced motion or data saver on. If it cannot load, the still stays.
- **Clips**: `loop-video.tsx` plays a silent loop only while it is on screen (`preload="none"`, poster first). With reduced motion the clip gets controls and does not autoplay.
- **Images**: everything in `public/workshop` is lazy-loaded with fixed width and height, so the page does not jump.
- **Tools and research**: Rehearsal Studio, Karkhana, ShotLoop, Taste Brain and the token-sparsity study each link to a case-study page. They are local tools, so those pages show "Local tool" and no code link (`localTool` in `project-layout.tsx`).
- **Without JavaScript** all text and images are visible: the reveal styles only apply once the script has added `story-on`.

Rules for what goes in this act: only the owner's own generated work, no real people other than the owner, no third-party footage or music. Two pieces carry a credit or disclosure in their caption: the rack teardown uses NVIDIA's SimReady model (CC BY 4.0), and the cathedral set was built to match a frame from a public Google demo.

The share image (`public/og.png`, 1200x630) is a rendered card that uses frames from this act.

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
