# Notify — Landing, Examples & Docs

The public website of [`@samline/notify`](https://www.npmjs.com/package/@samline/notify). Home, Examples and Docs share one component library, typography system, palette, clipboard behavior and accessibility conventions. Every word and code sample describes the real package runtime in this repository.

[Live site](https://samline.github.io/notify/) · [Adaptation guide](ADAPTATION.md) · [Upstream changes](UPSTREAM.md) · [Package changelog](../CHANGELOG.md)

## Table of contents

- [Installation](#installation)
- [Quick start](#quick-start)
- [Capabilities](#capabilities)
- [API at a glance](#api-at-a-glance)
- [Documentation](#documentation)
- [Changelog](#changelog)
- [AI agent skill](#ai-agent-skill)
- [License](#license)

## Installation

Use Node **22.12+** with pnpm and Bun. Install from the parent package and run the website scripts here.

```sh
pnpm --dir .. install --frozen-lockfile
```

## Quick start

<a id="start"></a>

```sh
bun run dev
```

Open `http://127.0.0.1:4330/notify/`. Landing runs on 4330; Docs owns its Astro development module origin on 4331. Article links redirect there, and Docs Home/Examples links return to 4330. The production build remains one origin. For indexed search and the exact deployable site:

```sh
bun run build
bun run preview
```

The combined artifact is **landing/dist/**. Search uses local Pagefind, generated after the docs build; it needs no backend or API key. An unbuilt development server has a recoverable search fallback.

### How this site was configured

The site was configured from the package it documents. The importer reads the source package's manifest, inventory and README/changelog snapshots. It changes only this website's `project.config.json`, `brief/` and `content-audit.json`; it never changes or executes the source package.

```sh
bun run configure -- --package .. \
  --site-url https://samline.github.io/notify/ \
  --accent-light '#b45309' --accent-dark '#fbbf24'
```

Identity, deployment base and the amber accent live in `project.config.json`. The amber pair is the maintainer's choice: `#b45309` on light surfaces and `#fbbf24` on dark ones, both above 4.5:1 contrast against the surfaces they are used on. The CDN entries point at the `@samline/notify@5.1.1` assets; keep them on a published version.

Re-running the importer resets the content audit, so review that diff. `bun run check:release` rejects an adaptation whose audit, theme review or capability review is unfinished.

The [adaptation workflow](ADAPTATION.md) covers standalone sites and embedding the three directories into an existing package without replacing its manifest, runtime scripts or public README.

Use [package-landing-docs](https://github.com/samline/package-landing-docs) as the canonical design and behavior reference. See [REFERENCE.md](REFERENCE.md) for package-specific adaptations.

## Capabilities

- Home, Examples and Docs with shared components, typography and light/dark colors.
- Astro content collections, local Pagefind search and reusable highlighted code/file tabs.
- Responsive navigation, exact code copying and accessible keyboard controls.
- Package inventory and content-audit workflows for complete documentation adaptation.
- One GitHub Pages artifact supporting domain roots and repository base paths.
- A repository-local agent skill and checks for design, links, accessibility and adaptation.

## API at a glance

This workspace configures and renders the Notify website. The package runtime API lives one directory above it.

### Where to edit

| Input                                                                                     | Owner                                                 |
| ----------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| Name, npm name, version, description, URLs, theme storage namespace and two accent colors | `project.config.json`                                 |
| Landing copy, FAQ and navigation                                                          | `landing/src/i18n/translations/en/`                   |
| Shared control messages and scenario copy                                                 | `shared/i18n/translations/en/`                        |
| Docs shell messages and page labels                                                       | `docs/src/i18n/translations/en/`                      |
| Generated guides, references and MDX compositions                                         | `docs/src/content/docs/`                              |
| Single release-note source                                                                | `../CHANGELOG.md`, loaded into the collection         |
| Shared UI, highlighting and design tokens                                                 | `shared/components/`, `shared/styles/`, `shared/lib/` |
| Package evidence and semantic coverage                                                    | `brief/`, `content-audit.json`                        |

Use `site.template: true` while writing the package content: generated metadata and robots discourage indexing. Set it to false only after adaptation and review. `bun run check:release` rejects starter mode or incomplete/mismatched audit evidence; it does not prove prose is correct. The target version may be prepared before npm publication, but do not claim CDN execution against a published artifact until it exists.

| Command                                              | Purpose                                         |
| ---------------------------------------------------- | ----------------------------------------------- |
| `bun run configure -- --package PATH --site-url URL` | Import package evidence and configure identity. |
| `bun run dev`                                        | Start the supervised Landing and Docs servers.  |
| `bun run build`                                      | Build and audit the combined site.              |
| `bun run preview`                                    | Preview the production artifact.                |
| `bun run verify`                                     | Run the full adaptation validation.             |
| `bun run check:release`                              | Reject unfinished package adaptations.          |

## Documentation

Edit package reference prose in `../docs/`, then run `bun run sync:docs`. `documentation-map.json` defines the 22 source-to-article mappings; `check:docs` rejects drift. The migration inventory in `brief/documentation-migration.json` preserves 35 historical articles and 323 sections, including meaningful fragment destinations.

The eleven task scenarios and their ESM/CDN copies share `demo-behavior.js`, scenario markup and scoped styles. Framework files have separate compiler checks; CMS fixtures exercise lifecycle behavior locally, without claiming a hosted Shopify or WordPress deployment. The live site and the CDN files use 4.0.0.

Start with [ADAPTATION.md](ADAPTATION.md). Maintenance conventions live in [AGENTS.md](AGENTS.md); the committed visual reference is recorded in [REFERENCE.md](REFERENCE.md).

### Checks

```sh
npm exec -- playwright install chromium
bun run verify
```

This runs configuration/contrast checks, both Astro checks, formatting, unit tests, alternate-package builds at root and nested bases, combined build/link validation and browser tests. Browser tests cover shared typography/highlighting, exact copying and reset, executable separate/complete files, repeated previews, responsive/enlarged text, both themes, search, ToC, drawer focus/scroll and no JavaScript. Run `bun run check:release` as well for an adapted package.

### Deploy

The workflows under `../.github/workflows/` validate changes and publish **one** Pages artifact. Set GitHub Pages to **GitHub Actions**, set `site.url` to the actual public root, then run the Deploy workflow. Deployment is opt-in; add a main push trigger only when the new package site is ready. Both a repository base (`/my-package/`) and a domain root (`/`) are supported; Docs always lives below the configured root at `docs/`. Never hardcode the old template base in links, search paths, metadata, tests or redirects.

This repository is a private npm workspace (`private: true`) and is not intended for npm publication. When embedded in a public package, preserve its runtime-only `files` allowlist and exclude all website/tooling directories from npm. [LICENSE.md](../LICENSE.md) covers the theme; bundled font licenses are under `shared/assets/fonts/` and included in the generated font-licenses directory.

Reviewed upstream changes and their template equivalents are recorded in [UPSTREAM.md](UPSTREAM.md). Website fonts use local WOFF2; social rendering retains separate TTF inputs. Component scripts use function setup with shared lifecycle cleanup, and code copying reads the live highlighted source. The shared build policy inlines small CSS while keeping larger styles cacheable.

### Performance validation

The permanent policy is the [PageSpeed performance contract](AGENTS.md#pagespeed-performance-contract), shared by Home, Examples and Docs. Every adaptation retains that policy and measures its own production artifact. Targets are at least 95 mobile performance, 100 desktop and 100 accessibility/best practices/SEO after adaptation; they are goals, not results. Starter mode deliberately remains noindex.

Record the commit/dirty state, date, route, browser/Lighthouse versions, device, throttling and cache state, then compare medians from at least three equivalent cold mobile runs before/after a performance change. Track FCP/LCP/TBT/CLS/Speed Index, compressed HTML/CSS/JS/fonts, requests and repeat navigation. Measure a representative article separately from Home and Examples. Use the same environment and avoid concurrent builds/tests while timing.

## Changelog

The release notes are the package's own [`../CHANGELOG.md`](../CHANGELOG.md) — a single source of truth that the documentation app renders. [UPSTREAM.md](UPSTREAM.md) records the reviewed ports and the validation evidence inherited from the template. Record incompatible adaptation or configuration changes explicitly under Breaking changes.

## AI agent skill

For agents integrating Notify, use the public [`../skills/notify/SKILL.md`](../skills/notify/SKILL.md), also served at `/skills/notify/SKILL.md`.

**For website maintenance:** the [package-site skill](https://github.com/samline/package-landing-docs/blob/main/.agents/skills/package-site/SKILL.md) in the template carries the full adaptation and maintenance contracts for this website.

Open a session in the package root and send:

> Use this skill to maintain the landing, examples and complete documentation for this package: https://github.com/samline/package-landing-docs/blob/main/.agents/skills/package-site/SKILL.md

### Agent skill inventory

Agent work skills live in the repository root (`../.agents/skills`); `../skills-lock.json` records their sources and hashes. Keep upstream files intact, apply only relevant guidance, and retain the root PageSpeed policy.

## License

MIT — [LICENSE.md](../LICENSE.md). Bundled font licenses are documented under [shared/assets/fonts/](shared/assets/fonts/).

## Import evidence

The package context, source README and source changelog in `brief/` document the original 3.2.0 import. Consult the parent package for current release information. Keep `brief/documentation-migration.json` synchronized with the migration checks and redirect tests.
