# Production readiness report — 19 December 2026

## Functional checks

- Astro production build: passed, 11 static HTML pages.
- Astro type/content checks: passed with zero errors, warnings and hints in the verified check.
- Production asset audit: 9 image occurrences, 16 generated WebP assets, zero errors and warnings. Largest optimized image: 297,814 bytes (~291 KiB).
- Original PNGs: 3.17 MB cover and 3.40 MB port image. At a 390 CSS-pixel viewport and 1× device pixel ratio, both selected WebPs were about 42 KB each. Larger displays select larger variants.
- Confirmed hero image eager loading and high fetch priority; inline Markdown image lazy loading, responsive srcset/sizes, and intrinsic width/height.
- Tested desktop (1440 px) and mobile (390 px) home, article and destination layouts in Chromium. No horizontal overflow; images decoded correctly after scrolling.
- Confirmed the mobile menu navigates to Destinations.
- Confirmed Pagefind search for “Mediterranean” returns the sample article.
- Created a temporary Markdown draft with the CLI and verified that no public route was built. Converted the temporary draft to a published MDX test and verified it appeared in homepage, sitemap and RSS. Removed the test and rebuilt.
- Confirmed noindex sample and sparse taxonomy pages are omitted from the sitemap.
- Source package excludes node_modules, dist, .astro, temporary test content and original build-machine caches.

## Local Lighthouse measurement

Measured in headless Chromium using Lighthouse's standard mobile test on a local static server, not on the public domain. This measurement preceded final small accessibility markup and mobile spacing improvements.

| Route | Performance | Accessibility | Best practices | SEO | LCP | CLS | Total blocking time | Page weight |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Home | 100 | 100 | 100 | 100 | 1.4 s | 0 | 0 ms | 121 KiB |
| Sample article | 100 | 100 | 100 | 69 | 1.7 s | 0 | 0 ms | 225 KiB |
| Mediterranean hub | 100 | 98 | 100 | 69 | 1.1 s | 0 | 0 ms | 118 KiB |

Sample and sparse hub SEO scores are lower because the pages intentionally use noindex. For the destination page, the accessibility audit flagged a skipped heading level; this was corrected by using h2 for listing-card titles and h3 for cards nested beneath home/article sections. The audit also identified a brand accessible-name mismatch; the custom aria-label was removed so the visible brand text provides the name.

Local Lighthouse is a laboratory measurement, not a guarantee of real-world metrics. Interaction to Next Paint needs real or appropriately simulated user interaction and was not certified. No external hosting latency or Cloudflare settings were tested.

## Dependency audit

`npm audit --omit=dev` returned 5 moderate advisories, 0 high and 0 critical. The affected chain is Astro / Astro MDX → SVGO → css-select → css-what. The reported advisories relate to CSS selector parsing/serialization. At audit time npm proposed a major Astro/MDX downgrade, not an in-range update; it was not applied because it would break the tested framework configuration. The static site does not accept untrusted SVG or CSS at runtime, but this is not a security guarantee. Build from trusted local content and keep dependencies reviewed and patched; do not enable arbitrary user-provided HTML/MDX/SVG. Re-run npm audit after updating dependencies.

## Deployment still to be verified

The source build and local browser tests were performed successfully. I did not access the user's repository or publish to GitHub / Cloudflare. Verify your real domain, DNS, repository root, deploy branch and the live Lighthouse results after deployment. Contact email remains unset and the sample content and generated illustrations are clearly identified.
