# Gyčio Bičiūkis

Website for a beekeeping hobby/business. Next.js 14 (App Router) static export, SCSS modules, Vitest.

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm test        # vitest
npm run build   # static site in ./out
```

## Content

Blog posts are Markdown files with frontmatter in `app/_data/_blog/`, read at build time by `app/utils/blog.ts`.
They are managed through [Marksman](https://github.com/marciukasb/marksman) via `.cms.json`.
Images live in `public/images` and are referenced as `/images/...`.

## Credits

Drawings from the [Doodle Library](https://vectordoodle.gumroad.com/l/FOCLd) by vectordoodle, used under the [CC BY license](https://www.svgrepo.com/page/licensing/#CC%20Attribution):

- `public/images/bee.svg`: ["Bee"](https://www.svgrepo.com/svg/452873/bee/)
- `public/images/tornado.svg`: ["Tornado"](https://www.svgrepo.com/svg/452429/tornado/)
