# Todos

## Screenshot sizing (follow-up)

Fixed Dec 2026: homepage cards now fill edge to edge (desktop pinned to top-left; mobile fixed 5:4 cards pinned to the top), and project-page mobile shots are capped at `min(72vh, 640px)` tall.

- [ ] Check in a browser at desktop and phone widths: homepage cards and all three project pages (Desktop/Mobile toggle).
- [ ] Mobile homepage cards crop the lower part of tall screenshots (ExoMarket shows from the top down to roughly its tagline). If more should show, change `aspect-ratio:5/4` → `4/5` in the 760px media query in `src/pages/index.astro`.
- [ ] Mobile screenshots have mismatched shapes (NatureCube 1:1, ExoMarket 9:16, Field 1:2). Recapture them at one consistent phone ratio (e.g. 9:19.5) so they look alike.
- [ ] Breakpoints don't match: `ProjectScreenshot.astro` switches at 700px, the homepage at 760px. Pick one.
- [ ] Add `width`/`height` attributes to the screenshot images (from the `ImageMetadata` imports), or switch to Astro's `<Image>`, to avoid layout shift and serve smaller files (source PNGs are up to 2934px wide).
