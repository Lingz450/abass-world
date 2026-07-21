# Abass World

An experimental 3D portfolio that turns Abass Ibrahim's work, experience, writing, and contact paths into an explorable island.

> **Status:** Active development. The repository is public for portfolio review, but no production deployment is currently listed in the repository metadata.

![Abass World at night](./screenshots/abass-world-night.png)

## Experience

- Explore a compact 3D island with distinct About, Projects, Career, Writing, and Contact zones.
- Move an animated avatar through the world and open contextual portfolio panels.
- Switch between day and night presentation with themed lighting and materials.
- Navigate with an adaptive camera rig and on-screen interaction guidance.
- Browse a motion-rich HTML interface layered over the real-time scene.
- Ask the built-in portfolio guide about the content stored in this project.

The guide is a deterministic, client-side content navigator—not a hosted language model or external AI service.

## Technical approach

```text
Next.js application
├── app/                 Route, metadata, and global presentation
├── components/world/    Three.js scene, island, avatar, zones, lighting, and camera
├── components/ui/       HUD, panels, loading flow, guide, and audio controls
├── store/               Zustand world and interface state
├── lib/                 Portfolio content, palette, layout, and guide responses
└── public/              Approved public assets
```

The real-time scene is rendered with React Three Fiber. Drei provides scene helpers, Zustand coordinates world/UI state, Framer Motion handles interface transitions, and the post-processing pipeline adds ambient occlusion and bloom.

## Stack

| Layer | Technology |
| --- | --- |
| Application | Next.js 16, React 19, TypeScript |
| 3D | Three.js, React Three Fiber, Drei |
| Visual treatment | React Three Postprocessing, N8AO, Bloom |
| Interface motion | Framer Motion |
| State | Zustand |
| Styling | Tailwind CSS |

## Local setup

### Prerequisites

- A current Node.js LTS release
- npm
- A browser with WebGL support

### Install and run

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`.

The current application does not require environment variables. If integrations are added later, document variable names in a committed `.env.example` and keep all real values out of Git.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local Next.js development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run the configured Next.js lint command |

## Content updates

Portfolio copy and links live in [`lib/content.ts`](./lib/content.ts). Navigation anchors are defined in [`lib/layout.ts`](./lib/layout.ts), while palette choices live in [`lib/palette.ts`](./lib/palette.ts).

Review every public claim and external link before publishing a content change. Do not add private client information, credentials, personal addresses, or unreleased work.

## Performance and accessibility

Real-time 3D experiences are more demanding than conventional portfolio pages. Changes should preserve:

- keyboard-accessible interface controls;
- readable HTML fallbacks and panel content;
- responsive layouts at narrow widths;
- bounded post-processing cost;
- clear loading and interaction feedback;
- usable contrast in both day and night modes.

Test on integrated graphics and mobile hardware before describing the experience as production-ready.

## Verification

For documentation-only changes, validate Markdown, images, and links. For application changes, run:

```bash
npm run build
```

The repository currently has no automated test suite or CI workflow, so interactive scene behavior also requires a browser pass.

## Deployment

No canonical deployment is documented yet. Before publishing one:

1. run a production build;
2. test desktop and mobile input;
3. verify every public portfolio claim and link;
4. confirm asset loading and acceptable frame rate;
5. add the canonical URL to the repository homepage and this README.

## Security and privacy

- Keep credentials and deployment files out of Git; the existing ignore rules cover `.env*`, `.pem`, and `.vercel`.
- Treat all files under `public/` as publicly downloadable.
- Sanitize and validate any future remote content before rendering it.
- Keep the portfolio guide local unless a reviewed server-side integration is introduced.

## Ownership and licence

This is Abass Ibrahim's personal portfolio experiment. No open-source licence is currently granted; public visibility does not by itself permit reuse, modification, or redistribution.

For professional enquiries, use the contact links exposed in the portfolio or visit [abassibrahim.xyz](https://abassibrahim.xyz).
