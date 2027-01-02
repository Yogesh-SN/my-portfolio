# My Portfolio — Yogesh Singh Negi

A single-page portfolio styled like a biochemistry textbook chapter: cream paper,
condensed blue titles, orange chapter numbers, pink “enzyme” labels, and thin
reaction arrows that carry information instead of just decorating.

Built with **Astro** (static output, minimal JS) + **Vue islands** for the
interactive parts (project mechanism sheets, timeline filters, site-wide search).

## Run locally

```bash
npm install
npm run dev        # http://localhost:4321/my-portfolio/
npm run build      # production build into dist/
npm run preview    # preview the production build
```

> The site is configured for a GitHub Pages project path (`/my-portfolio`).
> To serve from the root instead, build with `BASE_PATH='' npm run build`.

## Editing content

All content lives in [`src/data/site.ts`](src/data/site.ts):

- `profile` — name, contact links, latest update shown on the cover.
- `projects` — each project is a “reaction”: input → enzyme (method) → output,
  plus mechanism paragraphs, metrics, optional pipeline stages, tags and links.
  Setting `id` values keeps `Catalyzed Reactions` and `Bench Notes` links working.
- `reactions` — the “Catalyzed Reactions” timeline (internships, training,
  awards & leadership). Each entry has a `kind` used by the filters. Projects
  live only in `projects` (Chapter 03).
- `benchNotes` — latest additions / papers-being-read style entries.
- `coursework` — Course Work cards; the first two entries stay visible and any
  further entries sit behind the section’s expand/collapse button.
- `education`, `skills` — profile chapter data.

Wrap organism names in single asterisks so they render italic with the correct
capitalisation, e.g. `*Escherichia coli*` and `*E. coli*`; the same markup works
in titles, hooks, inputs, captions, tags and mechanism paragraphs. Search
strips the markup for matching and re-applies italics in excerpts automatically.

To add a project: append an object to `projects` (copy the Jatamansi entry for
the staged-pipeline format). To log new history: prepend an entry to
`reactions` with the newest date first. Give every reaction and bench note a
unique `id`: search results use these for deep links (`#reaction-<id>`,
`#note-<id>`).

Search is generated at build time from all of the content above; there is no
backend. It covers projects, coursework (including collapsed cards), timeline
entries and abstracts, bench notes, profile/education/skills and contact.
Optional aliases and keywords can be added in
[`src/lib/searchIndex.ts`](src/lib/searchIndex.ts).

## Images

Protein artwork is rendered from RCSB PDB coordinates with PyMOL
([`scripts/render-proteins.pml`](scripts/render-proteins.pml)) — no textbook
scans or publisher artwork are used. Renders were cropped/optimised to WebP in
`public/images/`.

Mechanism-sheet images live in `public/images/sheets/` (WebP, 1400 px longest
edge). Three kinds are used, and every mechanism-sheet caption states which:

- **Presentation and report exports** — cropped from this portfolio's own
  project/coursework presentations (Canva/Google Slides) and assignment PDFs;
  source links (including Google Docs) are listed in each entry.
- **Original representative illustrations** — diagrams drawn for this site
  (sources in [`scripts/illustrations/`](scripts/illustrations/)) for projects
  that have no visual output yet; captions explicitly mark them as
  representative, not project output.
- **Existing PyMOL renders** — e.g. `vit1-6iu3.webp`.

Each entry in `projects`, `coursework` and abstract `reactions` can carry
`image` (path under `public/images/`) and `imageCaption`; the drawer renders
both above the reaction box.

## Deploy to GitHub Pages

1. Create a repository named `my-portfolio` under `Yogesh-SN` and push this folder.
2. In the repository settings: **Pages → Source → GitHub Actions**.
3. Push to `main` — [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)
   builds and deploys to `https://Yogesh-SN.github.io/my-portfolio/`.

## Tech notes

- Astro 6 + Vue 3 via `@astrojs/vue`; fonts self-hosted with Fontsource.
- No backend, database or analytics. The CV PDF is served from `public/cv/`.
- Reveal animations run once on entry and respect `prefers-reduced-motion`;
  content remains visible without JavaScript.
