# SEO

## In place

| Item | Where |
|---|---|
| A unique title per page, 60 characters or fewer with the " \| Akita's AI Lair" suffix (page titles in `meta.title` stay under about 43 characters); the home page uses `site.homeTitle` | `Base.astro`, each namespace's `meta` |
| A meta description per page, 140 to 160 characters | each namespace's `meta.description`, `common.json` `site.description` as the fallback |
| Canonical URL and hreflang (`x-default` + all 6 locales) on every indexable page, trailing slash; omitted on `noindex` pages (such as `/404/`) | `Base.astro`, `trailingSlash: 'always'` |
| Bot-safe first-visit language detection: crawlers and social link previewers stay on the requested canonical URL | `Base.astro`, verified by `scripts/check-language.mjs` |
| Open Graph and full Twitter/X cards (`twitter:site`, `twitter:creator`, title, description, image, alt) with a 1200x630 image | `Base.astro`, `src/assets/img/og.jpg` |
| Structured data: WebSite, unified cross-locale Person (`#author`, linked bidirectionally with apex `akitaonrails.com`), WebPage/CollectionPage, BreadcrumbList on interior pages; Book on `/book/`; SoftwareApplication on the three tool pages; ItemList on `/podcasts/`, `/education/` and `/retro/` | `src/lib/schema.ts`, the pages' `schema` prop |
| One h1 per page, no skipped heading levels | page templates; `Benchmark` takes `level` |
| `alt` on every image; decorative video thumbnails inside a labelled link use an empty `alt` | components |
| Sitemap with `x-default` hreflang and `<lastmod>`, robots.txt (disallowing unpacked `/book/read/`), `X-Robots-Tag: noindex, nofollow` on `/book/read/*` and `/deck/*`, and `llms.txt` | `astro.config.mjs`, `public/robots.txt`, `netlify.toml`, `src/pages/llms.txt.ts` |
| Static HTML, self-hosted fonts, responsive WebP, hashed assets cached for a year | Astro, Fontsource, `netlify.toml` |

## Check before pushing

`npm run build && npm run check:seo` audits every built page: title and description length, one h1, heading order, `alt` on images, canonical, and internal links. It exits 1 on any problem.

## After launch

1. Google Search Console: add `https://ailair.akitaonrails.com/` as a URL-prefix property and submit `sitemap-index.xml`.
2. Bing Webmaster Tools: import from Search Console.
3. Link to the site from the GitHub profile README, the blog's About page and each tool's README. Links from pages that already rank matter more than anything on the page.
4. Check the share card at https://www.opengraph.xyz.
