# Gyčio Bičiūkis

Lithuanian-only website for a beekeeper (Gytis): what he builds, what he learns, what the bees are doing. It is a gift whose purpose is to give him an audience (family, beekeeper friends, honey buyers arriving from a QR code on a jar). Read `docs/superpowers/specs/2026-11-13-gycio-biciukis-site-design.md` before changing anything visible.

## Commands

```bash
nvm use              # Node 24 from .nvmrc, same as CI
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
- The About page is `app/_data/about.md` (`title`, `photo`, Markdown body), also edited in Marksman. Its title is shown on the home page too.
- `.cms.json` describes these to [Marksman](https://github.com/marciukasb/marksman), the CMS that writes them. If you change a field name, type or folder, change `.cms.json` and the readers together.
- Commits starting with `cms:` were made by Marksman. Don't use that prefix yourself.
- `app/utils/photos.ts` (`galleryOutsideBody`) leaves photos that are already placed inline in the body out of the gallery. Marksman has the same rule; keep the two in step.
- Images live in `public/images/` and are referenced as `/images/...`. Wrap plain `<img>`/CSS URLs in `assetPath()`, because the GitHub Pages preview serves the site under `/GycioBiciukis/` (`NEXT_PUBLIC_BASE_PATH`).

## Design rules

- Lithuanian UI only (`<html lang="lt">`). Fonts must render ą č ę ė į š ų ū ž.
- "Workshop journal" look: warm paper and honey colours, never pure white or black, photos as scrapbook prints, mobile first.
- The site must never look empty or sad with 0, 1 or many posts: every list needs a friendly empty state.
- Not a shop: no prices, ordering, contact form or contact details.
- Kept out of search engines on purpose (owner's wish, 2026-12-24): `public/robots.txt` lets search engines crawl (so they see the noindex and drop old pages) but blocks AI crawlers, every page has a noindex meta tag (`app/layout.tsx`), and `public/.htaccess` sends `X-Robots-Tag`. Don't add a sitemap or remove these.

## ⚠️ Deploys

The site is live since 2026-12-21, so every push to `master` publishes it:
- `main.yml` tests, builds and rsyncs `out/` to the **live domain gyciobiciukis.lt**.
- `pages.yml` (the old GitHub Pages preview) is disabled in GitHub Actions since the launch.

So work on a branch and open a pull request; don't push to `master` unless you mean to publish. Add `[skip ci]` to a commit message to skip the deploy for docs-only changes.

## Workflow

Built with the Superpowers plugin: brainstorm → spec and plan in `docs/superpowers/` → test-first implementation. `.superpowers/` (scratch files) is gitignored. Commit messages use `feat:`, `fix:`, `ci:`, `docs:`, `chore:`.

## Open items

- **Newsletter sign-up is NOT implemented.** The site launched without it. Only the shell exists: `app/_components/Newsletter/Newsletter.tsx` renders nothing because `NEWSLETTER` in `app/_data/newsletter.ts` is `null`. It is used in the footer (`app/layout.tsx`) and at the end of each post (`app/irasai/[slug]/page.tsx`). Still to do (see "Newsletter" in the design spec):
  1. Choose a service (candidates: MailerLite, Buttondown, Kit). It must include **RSS-to-email on a free plan** at under 100 subscribers, plus double opt-in and unsubscribe (GDPR).
  2. Fill in `NEWSLETTER` (`action`, `emailField`, any `hidden` fields) from that service's form markup, and point its RSS-to-email at `https://gyciobiciukis.lt/rss.xml`.
  3. Add the success and error messages in Lithuanian that the spec asks for. Today the form just posts to the service in a new tab (`target="_blank"`) and shows no feedback on the site.
  4. Check that a post page doesn't show two sign-up forms (one at the end of the post, one in the footer).
