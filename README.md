# Aayush Tiwari — Portfolio

A production-oriented portfolio for [Aayush Tiwari](https://aayushktiwari.tech), a software and AI engineer working across backend systems, real-time data infrastructure, ML platforms, and applied AI. He is currently pursuing a B.Tech in Artificial Intelligence & Data Science at K.J. Somaiya School of Engineering, with an expected completion date of July 2027.

The site opens as a readable document on every phone and desktop visit. A separate, explicitly selected Orrery view maps the experience and projects onto an interactive orbital scene. Both views share the same content, clear navigation, and evidence boundaries. It is a static-first Next.js application with no CMS, database, API server, or runtime environment variables.

The durable visual decisions live in [`DESIGN.md`](DESIGN.md); the product truth the design serves lives in [`PRODUCT.md`](PRODUCT.md).

## Technology

- Next.js App Router, React, and strict TypeScript
- Tailwind CSS v4 with a custom design-token layer
- Space Grotesk, Inter Tight, and JetBrains Mono, self-hosted through `next/font`
- Native CSS motion, a collaborative cursor canvas, hand-authored project figures, and an optional WebGL Orrery
- Radix primitives and `cmdk` for accessible interactive controls
- Vitest and Testing Library for focused automated coverage
- ESLint flat config and GitHub Actions for delivery checks

## Architecture

Server Components render the core portfolio, project diagrams, and case studies. Client Components are reserved for behavior that needs browser state, such as navigation, the command palette, the saved color theme, copy-to-clipboard, and the local clock.

All verified portfolio content lives in [`data/portfolio.ts`](data/portfolio.ts). The home page, `/resume`, project routes, metadata, sitemap, and generated social images consume that source instead of duplicating content in JSX.

```text
app/                    Routes, layouts, metadata, sitemap, and social images
components/             Section, layout, interaction, and visual components
data/portfolio.ts       Typed identity, links, experience, projects, and metrics
lib/                    Portfolio selectors and shared utilities
public/                 Static assets and an optional supplied résumé PDF
.github/workflows/      Continuous-integration checks
```

Each project is rendered at `/projects/[slug]` as its own numbered sub-document — brief, architecture, decisions with their costs, validation, evidence, limits, technology — and carries a system-specific SVG figure. Open Graph images are generated with Next.js image routes, so no checked-in social preview bitmap is required.

## Local development

Requirements:

- Node.js 22 (64-bit)
- pnpm 11.16.0 (the version declared in `package.json`)

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). Production metadata never uses the local URL; its canonical origin comes from `portfolio.metadata.siteUrl`.

## Color themes

The interface includes independently designed light and dark systems. Light is the first-visit default, chosen from the use scene: the site is read during a working day, on a laptop, beside an ATS and a mail client. An explicit choice is stored locally under `portfolio-theme` and applied by a small synchronous head script before the page paints, preventing a flash. Theme switching does not require a provider, server state, environment variable, or external dependency.

Dark is not a mechanical inversion — it is the same document read on a lit screen at night, and its tokens are tuned separately. When adjusting the palette, update the semantic tokens and the project-visual `--v-*` tokens together, and verify contrast in **both** themes rather than assuming one follows from the other. Validate home, project, résumé, dialog, mobile-navigation, reduced-motion, and print states in each.

## Quality commands

```bash
pnpm lint       # ESLint, with warnings treated as failures
pnpm typecheck  # Strict TypeScript without emitting files
pnpm test       # Vitest suite
pnpm build      # Optimized Next.js production build
pnpm start      # Serve a completed production build
```

The CI workflow runs install, lint, type-check, tests, and the production build for pull requests and pushes to `main`.

## Editing portfolio content

Update `data/portfolio.ts` for identity details, social links, navigation, experience, education, capabilities, project content, contact copy, and SEO metadata. Keep claims and metrics source-backed; the site intentionally avoids inferred traffic, users, uptime, awards, or performance claims.

To add a project:

1. Add a fully typed project entry to the `projects` collection in `data/portfolio.ts` with a unique URL-safe slug.
2. Supply its overview, architecture stages, engineering highlights, stack, repository URL, and only verified metrics.
3. Map its `visualKind` to a purposeful project visualization when the existing visual registry does not cover it.
4. Write its `figureCaption` — see below. This is not optional and it is not boilerplate.
5. Run all quality commands. The case-study route, sitemap entry, and project Open Graph image are generated from the data entry.

Social and contact destinations are also data-driven. Change them in `portfolio.links`; do not duplicate URLs inside components.

### Three fields that carry the site's argument

`figureCaption` (per project) states what that project's diagram shows **and what it does not**. It must be written against the figure's actual contents, one caption per figure. A shared template is the failure mode this field exists to prevent: three of the five diagrams display measured values, so any caption claiming "no measured performance is represented" is false on those three. When you change a diagram, re-read its caption.

`nonGoals` (site-wide) drives the `Non-goals` section — the claims this work explicitly does not make. Each entry restates an evidence boundary that already governs a case study, so the site says out loud what it will not let a reader assume. Adding a project with a scope limit means adding its boundary here too.

`metadata.lastUpdated` is the document date shown in the title block. It is maintained by hand, not generated: update it when the content materially changes, and leave it alone for a redeploy that changes nothing.

The `/resume` route is a web-readable résumé generated from the same portfolio data.

To offer a PDF download, drop a current PDF into `public/resume/` — any `.pdf` file in that directory is picked up. [`lib/resume.ts`](lib/resume.ts) resolves it at build time and renders a download link with the file size; when the directory is empty or missing, the link is omitted entirely rather than shipping a dead or placeholder download. No configuration or code change is needed either way.

Keep these evidence boundaries intact when editing public copy or structured data:

- CivicLens is a credentialed Supabase-to-Storacha/IPFS archival utility plus a deployed static archive dashboard. It is not a municipal issue-submission or case-management platform.
- The real-time fraud pipeline is an academic collaboration with Aditya Ravi and Atharva Indulkar. Its throughput and latency come from a simulated local streaming benchmark, not a deployed payment system; the public repository is owned by Aditya Ravi.
- Aayush’s B.Tech is in progress through July 2027. Use a current educational affiliation in structured data, not `alumniOf`.

## Performance and progressive enhancement

- Core content is server-rendered and remains readable before client enhancement runs.
- Document uses a ruled engineering canvas with coloured cursor agents that assemble section outlines and headings. See `SWARM-OVERHAUL.md` for the reference analysis and implementation plan.
- Reduced motion and data saving disable the cursor animation. Document includes pause/play, a rotating triangular cursor orbit at rest, and an inertial chase during pointer movement. It sleeps after inactivity without a pointer and stops in hidden tabs or Orrery mode.
- Cursor workers trace temporary selections and guides over semantic HTML. Mobile reflows the layout and uses fewer workers. The native pointer and all document links remain functional.
- Project figures remain hand-authored SVGs showing real pipelines. The optional WebGL scene loads only after the reader selects Orrery; it never promotes a visitor automatically.
- CSS-native motion and the small custom renderer avoid a general-purpose animation runtime. The scene occupies a separate panel, so it cannot overlap reading content.

The title block, outline, calls to action, and current professional context remain complete without JavaScript. Once-only content reveals use early intersection detection and cached positions, avoiding layout reads while scrolling. Focus, disclosures, reduced motion, and data saving keep the relevant content immediately readable.

## Accessibility

The interface is designed around semantic landmarks, a logical heading order, a skip link, visible keyboard focus, keyboard-operable navigation, theme, and command-palette controls, descriptive link labels, sufficient contrast in both color themes, and non-color-only status communication. Motion honors `prefers-reduced-motion`; touch targets and project flows adapt for small screens without requiring hover.

Before release, manually verify keyboard navigation, command palette focus handling, responsive navigation, external links, copy-email feedback, reduced-motion behavior, and horizontal overflow at the target viewport sizes.

## SEO

Canonical metadata targets `https://aayushktiwari.tech`. Next.js metadata routes provide:

- `/sitemap.xml`, including every data-defined project
- `/robots.txt`
- a generated favicon
- a branded root Open Graph image
- a data-driven Open Graph image for every project case study

Project page metadata should use each entry’s `seoDescription`, while structured data must remain limited to verifiable Person and CreativeWork facts.

## Vercel deployment

The canonical production site is currently served by Vercel at `https://aayushktiwari.tech`; `https://www.aayushktiwari.tech` redirects to the apex hostname. The repository’s GitHub Actions workflow performs quality checks only. Production deployment is managed through the Vercel project or its Git integration, not a deployment workflow committed here.

To link or recreate the Vercel project:

1. Import `aayushtiwari845/portfolio` from GitHub into Vercel.
2. Keep the repository root as the project root and let Vercel detect Next.js.
3. Use `pnpm install --frozen-lockfile` for installation and `pnpm build` for the build; keep the default Next.js output settings.
4. Do not add environment variables for the core site—none are required.
5. Keep `aayushktiwari.tech` as the primary production domain and redirect `www` to it. If the project is recreated, use the DNS records Vercel reports for that project rather than copying hard-coded values.
6. Keep `portfolio.metadata.siteUrl` and `portfolio.links.website` aligned with the primary hostname.
7. Re-run the production checks and verify canonical URLs, social previews, `robots.txt`, and `sitemap.xml` on the production domain.

## License

This repository is available under the [MIT License](LICENSE).
