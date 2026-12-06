# Gyčio Bičiūkis

Lithuanian-only website for a beekeeper (Gytis): what he builds, what he learns, what the bees are doing. It is a gift whose purpose is to give him an audience (family, beekeeper friends, honey buyers arriving from a QR code on a jar). Read `docs/superpowers/specs/2026-11-13-gycio-biciukis-site-design.md` before changing anything visible.

## Commands

```bash
npm install
npm run dev          # http://localhost:3000
npm test -- --run    # vitest, one pass (plain `npm test` watches)
npm run build        # static export to ./out
npm run lint
```

## Stack and layout

- Next.js 14 App Router with `output: "export"` and `trailingSlash: true`: everything must work as static files. No server code, API routes, middleware or runtime image optimisation.
- SCSS modules. `styles/_variables.scss`, `_breakpoints.scss` and `_colors.scss` are auto-imported into every module by `next.config.js`.
- Routes: `/` (home), `/irasai` (posts), `/irasai/[slug]`, `/irasai/tema/[topic]`, `/apie` (about), `/rss.xml`.
- Content readers live in `app/utils/` (`blog.ts`, `content.ts`, `posts.ts`, `rss.ts`, `photos.ts`). Site-wide text and settings are in `app/_data/site.ts`, topics in `app/_data/topics.ts`.
- Tests sit next to the code (`*.test.ts`) and run in the node environment.

## Content (edited through Marksman)

- Posts are Markdown with front matter in `app/_data/_blog/` (empty right now). Fields: `title`, `summary`, `topic`, `date`, `photos` (ordered list; the first one is the cover), with the body as Markdown.
- Stats are in `app/_data/stats.md` (`aviliai`, `sodai`, `seimos`).
- `.cms.json` describes these to [Marksman](https://github.com/marciukasb/marksman), the CMS that writes them. If you change a field name, type or folder, change `.cms.json` and the readers together.
- Commits starting with `cms:` were made by Marksman. Don't use that prefix yourself.
- `app/utils/photos.ts` (`galleryOutsideBody`) leaves photos that are already placed inline in the body out of the gallery. Marksman has the same rule; keep the two in step.
- Images live in `public/images/` and are referenced as `/images/...`. Wrap plain `<img>`/CSS URLs in `assetPath()`, because the GitHub Pages preview serves the site under `/GycioBiciukis/` (`NEXT_PUBLIC_BASE_PATH`).

## Design rules

- Lithuanian UI only (`<html lang="lt">`). Fonts must render ą č ę ė į š ų ū ž.
- "Workshop journal" look: warm paper and honey colours, never pure white or black, photos as scrapbook prints, mobile first.
- The site must never look empty or sad with 0, 1 or many posts: every list needs a friendly empty state.
- Not a shop: no prices, ordering, contact form or contact details.

## ⚠️ Deploys

Every push to `master` runs two workflows:
- `main.yml` tests, builds and rsyncs `out/` to the **live domain gyciobiciukis.lt**.
- `pages.yml` builds a preview with the base path and publishes it to GitHub Pages.

So work on a branch and open a pull request; don't push to `master` unless you mean to publish. Add `[skip ci]` to a commit message to skip both deploys for docs-only changes.

## Workflow

Built with the Superpowers plugin: brainstorm → spec and plan in `docs/superpowers/` → test-first implementation. `.superpowers/` (scratch files) is gitignored. Commit messages use `feat:`, `fix:`, `ci:`, `docs:`, `chore:`.

## Open items

- `HERO_IMAGE` in `app/_data/site.ts` is empty, so the hero falls back to a gradient until a real photo is added.
- The newsletter form stays hidden until an email service is configured (`app/_data/newsletter.ts`).
