# SR BUILD TECH design preview

The public site uses SR BUILD TECH branding. Contact and newsletter submission are disabled, resource cards are previews, and the three policy pages are drafts. The product routes are /chat-widget/ and /dashboard/. This branding change does not transfer any ownership.

## Source attribution and implementation history

Heron AI homepage study by Bearplus (original design and content)

Unofficial static adaptation of the supplied saved homepage. Serve the repository root with python3 -m http.server 8300. No build required.

The page uses the captured Webflow stylesheet, saved graphics and client libraries. Additional fonts and artwork come from the Webflow CDN references. The animation module and pixel mask come from the public heronai-bp.netlify.app URLs referenced in the export. All brand, code and artwork rights remain with the respective owners.

The archived hover and split-text states were reset. The loader is hidden, third-party tracking tags removed, remote script and form connections restricted, and the newsletter form disabled. Other pages are external links. This does not include a Webflow project or the Heron application backend.

## Additional saved pages

The Contact, Resources and Terms routes use saved Webflow markup and shared local assets. Contact inputs and submissions are disabled. Resource articles and pages without supplied HTML remain external. Two missing article thumbnails (The Hidden Cost of Repetitive Modeling and Common BIM Modeling Mistakes) use alternate illustrations from the homepage.

## Product, pricing and policy pages

The Chat Widget, Dashboard, Pricing, Privacy Policy and Cookie Policy pages are static exports. The Chat Widget uses four Dashboard illustrations in place of missing files (Illust 23, 26, 24 and 27). Individual resource articles still link to the original site. The product demonstrations do not provide live AI services.

## About Us

The saved About Us page is available at /about-us/. Six default team photos were absent from the export. Each card uses a grayscale version of its own supplied hover portrait at rest.

## Static site build

Run `npm test` with Node 22 or newer to build and verify the site. Run
`python3 -m http.server 3000 -d dist` to preview it. Vercel builds with
`npm run build` and publishes only `dist/`.

Each file in `src/pages` orders the render functions for one route. Shared
layout, navigation, calls to action and policy content live in
`src/components`. Edit individual blocks in `src/sections/<route>`.
The renderer joins markup without extra spaces because text splitting and
inline layout depend on the exact DOM. Use only trusted static values.

Numbered stylesheets in `src/styles` run in cascade order. The build keeps
the existing animation runtime, fonts, graphics and script load order.
The asset exclusions in `.vercelignore` are literal relative paths.

The checksums in `scripts/baseline.json` protect the ten routes and their
assets against drift from revision 6a89173. For intentional visual changes,
review the rendered result before updating the affected checksums.
