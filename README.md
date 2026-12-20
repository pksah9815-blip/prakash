# The Sea Journal — Prakash Kumar Sah

A complete, static Astro cruise and travel journal configured for **https://prakashkumarsah.com.np**. No backend, subscription, database, analytics, or external runtime API is required.

## Quick start (Windows / PowerShell, macOS, Linux)

Install Node.js 24 LTS or another compatible Node.js 24+ release and Git. Open a terminal in this directory (the folder containing `package.json`).

```sh
npm ci
npm run dev
```

Open http://localhost:4321. To test the production site, including the built-in search:

```sh
npm run check
npm run build
npm run preview
```

The optimized site is in `dist/`. Do not commit the generated dist directory, dependencies, or build caches. Search is generated at production build time and is not available on the development server.

## Before the public launch

1. Open `src/lib/site.ts` and confirm the publication name and author. The working title is **The Sea Journal**; the visible wordmark uses the central configuration; review the home copy and SEO wording when renaming.
2. Replace the brief generic author introduction in `src/pages/about.astro` with your genuine bio. Add your own contact email to `contactEmail` or leave it unset. Do not use a guessed domain email.
3. The included sample, **A first-timer’s guide to a Mediterranean cruise**, is an editorial example, **not a firsthand trip account**. The two photographs are AI-generated illustrative assets. They are explicitly labelled. Replace the sample with your own article and photographs, or retain the labelled guide if desired. Sample articles are intentionally noindex and excluded from the sitemap; they remain browsable and searchable.
4. Empty and shallow taxonomy pages are excluded from the sitemap with noindex. Once you have substantive content (and at least two articles for relevant guide/destination hubs), review the page and make it indexable.
5. Review your live site configuration before connecting the production deployment. The ZIP does not modify GitHub, DNS or Cloudflare.

## Publish a new article

```sh
npm run new-post -- "My first voyage"
```

This creates:
```
src/content/posts/my-first-voyage/
├── cover.png       # Neutral draft placeholder (replace!)
└── index.md
```

Edit `index.md`. Add real photographs beside it, for example `sunrise.jpg` and `harbour.jpg`. Rename or replace the placeholder cover and update the frontmatter cover path.

```yaml
---
title: "My first voyage"
description: "A concise, useful description of my voyage and what readers will learn."
pubDate: 2026-12-19
author: "Prakash Kumar Sah"
category: "Cruise guide"
tags: ["First cruise", "Cruise tips"]
destination: "Mediterranean"
country: "Italy"
cruiseLine: "Your actual cruise operator"
cruiseShip: "Your actual ship name"
cover: "./sunrise.jpg"
coverAlt: "Sunrise seen from the ship over a calm sea"
coverCredit: "Photograph by Prakash Kumar Sah"
draft: true
sample: false
---
```

Write your article under the second `---`. Use Markdown headings and local image paths. For richer posts, rename index.md to index.mdx; MDX supports importing the Gallery and TravelFigure components from src/components with local photographs. Do not keep both index.md and index.mdx in the same directory.

```md
## A morning on deck

Write your observations here.

![A view over the harbour with boats](./harbour.jpg)

*Photograph by Prakash Kumar Sah.*
```

Drafts and future-dated articles are excluded from generated public article routes, listings and feeds. The validated frontmatter checks title lengths, dates and images. Before publishing, remove the draft placeholder and change `draft: false`. Do not change an article's directory name after publishing unless you create an appropriate permanent redirect. Future-dated articles require a new build after their date to become visible.

```sh
npm run check
npm run build
git add .
git commit -m "Publish my first voyage"
git push origin main
```

If Cloudflare's Git integration is enabled, pushing the production branch triggers a new deployment.

## Deploy with your existing GitHub repository

**Do not delete your old Git repository or overwrite the hidden .git folder.** Clone the existing repo first, then copy the contents of the ZIP's project folder into it (not the wrapping folder). Review existing files and resolve collisions before committing. Preserve any prior verification files and Cloudflare-specific settings you need. For example:

```sh
git clone https://github.com/YOUR-ACCOUNT/YOUR-REPOSITORY.git
cd YOUR-REPOSITORY
# Copy the project contents to this directory using your file manager.
npm ci
npm run build
git status
git add .
git commit -m "Launch The Sea Journal"
git push origin main
```

For Cloudflare Pages, select the Git repository and its production branch, with these settings:

| Setting | Value |
|---|---|
| Framework preset | Astro |
| Build command | npm run build |
| Build output directory | dist |
| Root directory | Repository root (or your actual project subdirectory) |
| NODE_VERSION | 24 (if needed) |

The existing domain should stay connected. If you instead use Workers static assets, use `dist` as the static asset directory with an appropriate Workers deployment configuration; do not assume the Pages dashboard settings apply there.

After deployment, verify https://prakashkumarsah.com.np/ and submit https://prakashkumarsah.com.np/sitemap-index.xml in Google Search Console. Set domain ownership in GSC using the verification record/file provided by Google. The site already emits canonical URLs, Open Graph tags, schema.org JSON-LD, RSS, robots.txt, and a sitemap.

## Automatic image optimization

Original photos belong under `src/content/posts/<article>/`, not `public/`. They will not be served as oversized originals. The build uses Astro's built-in Sharp service with a small local customization:

- Explicit responsive WebP covers, hero images and cards; 320, 480, 768, 1024 and 1440 px candidate widths as appropriate.
- Regular Markdown images are capped at 1440 px with responsive sizes for the reading column and quality 74 by default.
- Original photographs are never enlarged; smaller originals retain their native width.
- Covers use quality 78. Native lazy loading below the fold, eager/high priority for the hero, intrinsic dimensions and asynchronous decoding are included.
- Sharp rotates from original orientation as needed and writes web images without keeping unnecessary EXIF metadata. **Original source files remain unchanged in your repository**: remove location metadata from originals before committing them if the repository is public.
- Build output generates hashed, immutable image URLs and no third-party image requests.
- Animated GIFs and SVGs are not treated as photographic WebP inputs by the custom service. Keep these rare or use deliberate video/image embeds.
- Do not use remote photo URLs or raw HTML img tags if you want local image optimization.

The audit warns for an optimized file above 350 KiB and checks local image sources, alt attributes, dimensions, canonical URLs and internal links. Check `build-audit.json` locally after a build; it is excluded from Git. Compression varies by photo. Large source photo libraries increase Git repository and build cost; use a private repo or a future R2-backed source workflow if appropriate.

## Project structure

```
astro.config.mjs                  # Astro build, images, sitemap
src/content.config.ts             # Validated content model
src/content/posts/                # One folder per post
src/components/                   # Shared UI
src/layouts/Base.astro            # Site shell and SEO
src/pages/                        # Static pages and collections
src/lib/site.ts                   # Brand/contact configuration
src/lib/posts.ts                  # Content queries
src/lib/image-service.mjs         # Sharp inline photo defaults
src/styles/global.css             # Responsive, dependency-light design
public/_headers                   # Cloudflare Pages cache/security headers
scripts/new-post.mjs              # Draft generator
scripts/prune-sitemap.mjs         # Exclude noindex routes
scripts/audit.mjs                 # Production build checks
```

The navigation exposes the existing content instead of filling the site with empty pages. Destination and topic/category archives update automatically (thin archives are noindex); tags, country, cruise line and cruise ship metadata are available for future taxonomy expansion. Related stories are suggested automatically as new articles are published. The look uses system sans-serif and Georgia to avoid network font requests.

## Dynamic migration (later, not enabled)

The Astro output mode is static and the content query layer is separate from shared UI. Keep blog posts prerendered when introducing dynamic features. If a future Cloudflare adapter and your hosting configuration support it, opt in to selective on-demand rendering for API endpoints and interactive routes. Follow the then-current Astro Cloudflare adapter docs. Consider:

- Cloudflare Workers / compatible API routes: forms, calculators, price-alert endpoints.
- D1: structured user itinerary or notification records.
- R2: photo assets and content source storage, with suitable access rules.
- KV: non-sensitive cache/state where eventual consistency is acceptable.

Before adding accounts or collecting personal data, build consent, privacy, validation, authentication and retention controls. No credentials or paid services are currently configured. The contact page deliberately has no form until an actual inbox or provider is supplied.

## Performance and audit

Use `npm run check` for TypeScript/Astro diagnostics and `npm run build` for the optimized static site and internal asset audit. With the local preview running, use Lighthouse on your Chrome installation to verify actual performance and mobile rendering; performance is not guaranteed across devices or network conditions. See `TEST-RESULTS.md` for the checks performed on this delivered version.

Useful official documentation:
- https://docs.astro.build/en/guides/images/
- https://docs.astro.build/en/guides/deploy/cloudflare/
- https://developers.cloudflare.com/pages/configuration/build-configuration/
- https://pagefind.app/
