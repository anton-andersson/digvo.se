# digvo.se

Company website for **Digvo AB**: static, Swedish by default (`/`), English under `/en/`.

Stack: [Astro](https://astro.build) (static output) · React islands · TypeScript · Tailwind CSS v4 · pnpm.

```sh
pnpm install
pnpm dev       # http://localhost:4321
pnpm build     # type-check + static build to dist/
pnpm preview   # serve dist/
pnpm lint      # ESLint (incl. architecture boundaries)
pnpm format    # Prettier
```

## Common tasks

| Task                                   | Where                                                                              |
| -------------------------------------- | ---------------------------------------------------------------------------------- |
| Change colours, fonts, radii, shadows  | `src/styles/global.css` (`@theme` block), the only theme file                      |
| Add a news post                        | `src/content/news/<sv\|en>/<slug>.md`                                              |
| Add a project                          | `src/content/projects/<sv\|en>/<slug>.md`                                          |
| Link translations of a post/project    | Same filename in `sv/` and `en/`, or the same `translationKey` if filenames differ |
| Edit UI text                           | `src/i18n/ui.ts` (Swedish and English, keys type-checked)                          |
| Company details (email, phone, org nr) | `src/config/site.ts`                                                               |
| Add a page / change a URL              | `src/config/routes.ts`, then `src/app/routes/` and `src/pages/`                    |
| Graphical profile (style page)         | `src/features/styleguide/data/profile.ts`                                          |

## Writing news and projects

Each news post and project is one Markdown file per language:

```
src/content/news/sv/<slug>.md       → /nyheter/<slug>/
src/content/news/en/<slug>.md       → /en/news/<slug>/
src/content/projects/sv/<slug>.md   → /projekt/<slug>/
src/content/projects/en/<slug>.md   → /en/projects/<slug>/
```

The filename becomes the URL. Use lowercase letters, digits and hyphens, and avoid spaces, capitals and å/ä/ö (e.g. `hoganas-kommun.md`). Lists are sorted by `date`, newest first. Run `pnpm dev` to preview; a missing or misspelled field shows as an error in the terminal and fails `pnpm build`.

### News post

`src/content/news/sv/ny-webbplats.md`:

```md
---
title: Digvo lanserar ny webbplats # required
summary: En kort ingress som visas i listor och sökresultat. # required
date: 2026-11-30 # required, YYYY-MM-DD
tags: [Nyhet] # optional
cover: ./images/ny-webbplats.jpg # optional, path relative to this file
coverAlt: Teamet framför kontoret # optional, alt text for the cover
draft: false # optional, true = only visible in `pnpm dev`
translationKey: new-website # optional, see "Translations" below
---

The body text is ordinary Markdown: paragraphs, `## Headings`, lists, links, images.
```

### Project

`src/content/projects/sv/hoganas-kommun.md` takes the same fields as a news post, plus:

```md
---
title: Ny e-tjänst för Höganäs kommun
summary: En kort beskrivning som visas på projektkortet.
date: 2026-09-01
client: Höganäs kommun # required, shown on card and project page
services: [UX-design, Webbutveckling] # optional, shown as badges
featured: true # optional, show on the home page (max 2, newest first)
url: https://www.hoganas.se # optional, links the client name
cover: ./images/hoganas.jpg # optional, otherwise a coloured placeholder is shown
coverAlt: Skärmbild av e-tjänsten
---

## Utmaningen

...
```

Without `cover`, the project card shows a gradient with the client name. If no project has `featured: true`, the home page shows the two newest projects.

### Translations

- **Same filename in `sv/` and `en/`:** the two files are paired automatically. The language switcher and the hreflang tags for search engines link them.
- **Different filenames** (e.g. a Swedish slug and an English slug): set the same `translationKey` in both files.
- **No translation:** that's fine. Leave the file out of the other language, and its language switcher goes to the other language's list page instead.

Don't copy `translationKey` from another file without changing it, or the two entries will link to each other.

### Images

Put images next to the content, e.g. `src/content/projects/sv/images/`, and reference them with a relative path in `cover` or in the body (`![Alt text](./images/photo.jpg)`). Astro optimises them at build time. To use the same image in both languages, reference it from one folder (e.g. `../sv/images/photo.jpg`).

## Structure (bulletproof-react, adapted to Astro)

```
src/
  pages/        Astro routing only: thin files that render an app route with a lang
  app/routes/   Page composition: layout + features (bulletproof "app" layer)
  features/     home, news, projects, about, contact, styleguide
                each with api/, components/, data/ and an index.ts public API
  components/   Shared UI (ui/, layout/, seo/)
  layouts/      BaseLayout (head, SEO, hreflang, header, footer)
  i18n/         UI strings + helpers
  config/       Site info + localized routes
  lib/          Generic helpers (dates, content collections, cn)
  content/      Markdown for news and projects
  styles/       global.css (theme)
```

Imports flow one way: **shared → features → app → pages**. Features never import each other. ESLint (`import-x/no-restricted-paths`) enforces this.

## Style page

`/grafisk-profil` and `/en/brand` are linked only from the footer and marked `noindex`. They are also left out of the sitemap. Their interactive parts (colour swatches with copy-to-clipboard, logo background preview) are React islands loaded with `client:visible`, so that JS only downloads on that page. Swatches read the live CSS variables, so they always match `global.css`.

Everything on the page is **placeholder** until the graphical profile is done. The same applies to the logo (`src/components/ui/Logo.astro`, `public/favicon.svg`).
