# honeybee-house-tearoom

Independent zero-dependency static site for Henry Goldsmith. Open index.html via any static server. No build or paid services required.

## Current state — 17 November 2026

The dated sections below are a history of the work, not a description of the shipped site. The current visual system is the Hallmark Garden redesign: `tokens.css` and `base.css` hold the colour, type and spacing tokens and base rules, with `site.css`, `refinement.css`, `finishing.css` and `hero-background.css` carrying the composition. The faces are self-hosted Fraunces and DM Sans standing in for the theme's Vollkorn and Hanken. There are no gradients, scroll reveals or parallax; the earlier vibrancy and polish notes are superseded. The social card `og-image.png` is a 1200x630 honeycomb-lattice artwork of 54,808 bytes generated from `assets/share-source.html`, with its visual philosophy in `assets/CANVAS-PHILOSOPHY.md`; the older tea-set illustration note is superseded.

The booking form collects date, time, party size, visit type, name, phone and email. It prepares an unsent email in the visitor's own mail app and states plainly that nothing is sent until they open it. The header carries phone and email links on desktop, the menu carries a booking link, and the footer states that the site does no tracking and respects reduced motion.

Verified on 17 November: `node tests/smoke.mjs` 18/18; Hallmark static lint 0 FAIL and 0 WARN with 12/12 links, 8/8 original fields and 21/21 script hooks preserved; browser checks at 320, 375, 600, 1280, 1440 and 1920px with no horizontal overflow, and working menu, gallery and booking flows. Not checked: live phone ownership, owner sign-off, Safari/Firefox, formal WCAG audit or the live GitHub Pages rendering.

## Functional scope
Forms prepare a visible request or call note. Email links open the visitor's email app; no message is automatically sent. A reference is local, not a server booking. No payments, confirmed bookings, delivery promises or invented prices.

## Before owner launch
Confirm contact details, hours, service/menu content and accessibility needs with the owner. If the site moves off GitHub Pages to a custom domain, update the canonical/OG/Twitter/JSON-LD URLs together. Search indexing is blocked until the owner approves launch (`robots.txt` disallows all and the homepage carries `noindex, nofollow`); remove both and submit `sitemap.xml` to search consoles when the owner is ready. No real merchant checkout is configured.

## Security and privacy
No third-party scripts, fonts, trackers or card handling. Executable JavaScript is self-hosted and the CSP permits only self scripts, styles and images, with no frames or plugins. Form input is percent-encoded in the mailto link or inserted as text; nothing is stored in browser storage and no message is sent automatically.

Prepared 15 November 2026.

## Verification — 15 November 2026
Browser checks: 375px, 390px, 768px and 1440px widths; no horizontal overflow. Form flows exercised without sending an email or calling. All local assets, scripts, JSON-LD, single h1 and external-link protections checked. Not tested: live telephone ownership, owner acceptance, live checkout, Safari/Firefox, Lighthouse, formal WCAG certification or Google Rich Results.

## 15 November 2026: reference-led design and evidence pass
See DESIGN.md for sources, design decisions and attribution. Live Maps and publicly accessible social details were audited; full private/social archives were not accessible. Site changes use confirmed details, original code-native illustrations and keyboard/touch interaction. No client launch or payments enabled.
## Final polish — 15 November 2026
Scroll-reveal section entrances (IntersectionObserver, reduced-motion safe), pointer parallax on the hero visual (fine-pointer only), and structured data: contactPoint and FAQPage schema, plus og:locale/og:site_name/twitter parity and sentence-case ribbon copy. The reveal and parallax effects and the shortlist/barber features described in early shared-pipeline notes were never part of this site's final direction and are absent from the current code. All zero-dependency, still no pricing or unverified claims. Verified one h1, strict script policy, no overflow at 375/768/1440/1920, and keyboard/touch flows.

## Vibrancy pass — 15 November 2026
Brand-specific vibrancy layer appended to site.css: richer gradients and section depth, gradient headline/section headings, gradient primary buttons and glowing hover/selection states. All zero-dependency; respects prefers-reduced-motion; strict CSP unchanged; one h1 retained; no unverified claims added.

## Smoke test — 16 November 2026
Run `node tests/smoke.mjs` from the repository root. No install or dependencies. It checks one h1, unique IDs, resolved internal anchors, existing local assets, three parseable JSON-LD blocks, FAQ data matching the visible questions and answers exactly, no inline style attributes, self-only script/style/image CSP sources with no frames or plugins, no dead reveal/parallax or gallery/rack hooks in markup or scripts, balanced CSS braces, parseable loaded scripts, manifest branding and a branded self-contained 404 page. 18/18 checks passed on 16 November 2026.

## Code and hosting hardening — 16 November 2026
Stylesheets were pruned of rule families with no references in the HTML or JavaScript (roughly 20 KB removed), verified by identical before/after screenshots at 820px and 375px and an unchanged Lighthouse score. A `_headers` file supplies `X-Frame-Options: DENY`, `nosniff`, referrer and permissions policies on hosts that support it (Netlify/Cloudflare Pages); GitHub Pages ignores such files; on 17 November 2026 Henry decided to stay on GitHub Pages, so a client-side frame guard is the working mitigation and `_headers` is kept for any future header-capable host.

## Lighthouse — 16 November 2026
Local static server, desktop emulation: Accessibility 100, Best Practices 100, SEO 100. No audit failures. Browser flows exercised: Tuesday requests rejected, Wednesday requests prepare an unsent email with correct details, and the photograph dialog opens, moves focus to Close and restores focus on Escape. No email, call, payment or deployment performed.

## Launch preparation — 16 November 2026 (Henry approved)
Henry approved removing the pre-launch blocking and the unused source modules. The homepage `noindex` meta is gone; `robots.txt` now allows all crawlers and declares `sitemap.xml`; the sitemap URL matches the canonical URL. The canonical, Open Graph, Twitter and JSON-LD URLs remain the GitHub Pages deployment URL `https://henrygoldsmith07-wq.github.io/honeybee-house-tearoom/` — if Henry moves to a custom domain, those URLs must be changed together. The not-found page keeps its own `noindex`, which is normal for error pages. The unreferenced `direction.css`, `visit-collection.css` and `visit-collection.js` source modules were deleted. `node tests/smoke.mjs` now passes 16/16 including launch-indexing and module-removal checks. Contact details, hours and accessibility still need owner confirmation; no deployment or publication was performed.

## Social preview refresh — 16 November 2026
The old `og-image.png` carried stale copy ("CARDIFF WEBSITE", "Vintage Tearoom & Homemade Bakes") and an old palette. Its source page `assets/share-source.html` was updated to the current cream/green palette, then the PNG was regenerated from that source with headless Chrome at exactly 1200×630 (78 KB). The favicon and web manifest now use the same palette, and the manifest declares theme/background colours matching the page meta. The original tea-set illustration in the source page was recoloured from blue to the site's green/gold and the PNG regenerated again at 1200×630 (78,299 bytes). The manifest now also declares 192px and 512px PNG icons rendered from the same favicon, alongside the SVG. `node tests/smoke.mjs` passes 18/18 with social-preview, palette, icon-size and theme checks.

## Pre-launch indexing restored and design pass — 22 December 2026
Until the owner approves launch, indexing is blocked again: the homepage carries `<meta name="robots" content="noindex, nofollow">` and `robots.txt` is `Disallow: /` (the sitemap line stays declared and matches the canonical URL). This supersedes the 16 November launch-preparation note above; no deployment, Pages enablement or publication happened. `tests/smoke.mjs` check "launch indexing enabled" became "pre-launch indexing block in place" and still passes 18/18. Design pass: first-screen text sizes cut from 6 mobile / 5 desktop to 3 (13, 16, display) by moving small UI text to 16px, the brand name to 16px and the hero lead to 16px; the request confirmation heading moved to body size; the meta description was shortened from 208 to 152 characters; the hero lead now names 38 Station Road, Llanishen. No business facts, prices, phone, hours, structured data or CSP changed. See DESIGN.md for the idea sentence, references, rejected directions, signature move and counts.

## Responsive image sizes — 27 December 2026

The three coffee-grid images carried `sizes="(max-width:800px) 45vw, 400px"`, which did not match the layout. Below 640px the grid is one column (full width); from 641px the first figure spans both columns and the other two take half the container. Measured in Chromium on a local static server: at 375px/2x the browser picked the 480w file for a 343px slot (686 device pixels needed); at 1440px/1x it picked 480w for the 1312px first figure and the 640px columns; at 1440px/2x it picked 960w for the 1312px figure (2624 device pixels needed). `sizes` now follows the CSS breakpoints: `(max-width: 640px) calc(100vw - 32px), (max-width: 960px) calc(100vw - 48px), (max-width: 1440px) calc(100vw - 128px), 1312px` for the full-width figure and `(max-width: 640px) calc(100vw - 32px), (max-width: 960px) calc(50vw - 40px), (max-width: 1440px) calc(50vw - 80px), 640px` for the two half-width figures. After: 375@2x → 960w, 390@3x → 1440w, 800@1x → 960w/480w, 1440@1x → 1440w/960w, 1440@2x → 1440w/1440w. Page weight rose from 354 KB to 575 KB at 375@2x and from 400 KB to 880 KB at 1440@1x because the browser now downloads the resolution the layout needs. `node tests/smoke.mjs` passes 19/19 with a new sizes-contract check. No copy, business facts, markup structure or CSP changed.

## Booking progress accessibility — 27 December 2026

The three-step booking progress indicator carried `aria-label="How a table request works"` on a `<div>` with no role, which WAI-ARIA prohibits (axe-core `aria-prohibited-attr`, serious, WCAG 2.1 A), so the label was ignored by assistive technology; the current step was shown only by colour and border. The group now has `role="group"` (the same pattern as the quick-date group), the first step carries `aria-current="step"`, and `app.js` moves `aria-current="step"` to step 2 when a request is prepared. `node tests/smoke.mjs` passes 20/20 with a new check for the group role, the step state and no unroled `aria-label` on any `div`. No copy, business facts, layout or CSP changed.

## Design pass — 29 December 2026

Against the UI reference pack (docs/ui-references.md): the ground is now porcelain rather than beige (palette taken from the cup and saucer), soft shadows lift the form card, visit panels, photos and viewer, the three facts are big numerals (09:15–16:15 · 2 · 38), the booking steps carry numeral 1 2 3, and the hero headline has one accent word. A `prefers-color-scheme: dark` theme follows the nine dark-mode rules (tinted green-black ground, cards lighter than the page, softened accent, `90% ink, thinner display weight, dimmed photos, light top edge) with a matching theme-color meta. Copy trimmed: the duplicate form hint and the booking note sentence. `node tests/smoke.mjs` passes 21/21 with a new design-pass check. No business facts or CSP changed.

## First figure 16:9 derivative — 29 December 2026

The first coffee-grid figure is displayed in a 16:9 box (`.coffee-grid figure:first-child img { aspect-ratio: 16 / 9 }`) and was downloading the portrait `coffee-together-1440.jpg` (1440×2160, 390,141 B) to show its centre crop. A centred 16:9 crop of the original (4480×2520 at y=2100 of 4480×6720) was written as `coffee-together-16x9-480/960/1440.jpg` (480×270, 960×540, 1440×810; 25,104 / 72,214 / 151,693 B) and the first figure now uses that set (width/height 1440×810, data-full the 1440 crop). The other two figures are unchanged (4:3 and 16:9 natural). `node tests/smoke.mjs` passes 22/22 with a new check for the srcset, the 16:9 box and the files. No copy, facts or CSP changed.

## Stylesheets without the @import chain — 29 December 2026

`site.css` began with two `@import` rules (`tokens.css` and `base.css`), so the browser could only discover those two files after downloading and parsing `site.css` — a second round trip before any style applied. The page now links `tokens.css` and `base.css` directly before `site.css` and the two `@import` lines are gone; the cascade order is identical (tokens, base, site). `node tests/smoke.mjs` passes 23/23 with a check that every linked stylesheet loads directly and none uses `@import`. No visual, copy or fact change.

## 404 link and orphan asset — 29 December 2026

`404.html` linked back with `href="./"`, which loops on a missing URL that ends in a slash (the relative link resolves to the same 404 path). The back link is now root-relative (`/honeybee-house-tearoom/`, the canonical path). The unreferenced `assets/visit-illustration.svg` (627 B, no reference in HTML, CSS, JS or docs) was deleted. `node tests/smoke.mjs` passes 24/24.

## 404 palette and theme colour — 30 December 2026

After the porcelain design pass the browser theme colour and the 404 page still used the old beige (#f7f4eb). The page `theme-color`, the web manifest `theme_color` / `background_color` and the 404 meta are now the porcelain ground #f9f9f3; the 404 page palette matches the site tokens (#f9f9f3 ground, #ffffff card, #072311 ink, #1f6a19 accent, #d6d9cf rule) and gains a `prefers-color-scheme: dark` scheme (#08120b ground, #101c13 card, #e7e5dc ink, #7eb578 accent, dark text on the accent button). `node tests/smoke.mjs` passes 25/25 with a new theme-colour check. No copy or facts changed.

## Quick actions bar steps aside in the booking section — 31 December 2026

Under 60rem the page carries a fixed bottom bar (Request a table / Call the tearoom) that sits over the viewport the whole way down. In the booking section the primary button points at the section already on screen, and the bar covers about 76 px of the form. The bar now hides while #book owns the middle of the screen (IntersectionObserver, rootMargin -45% 0px -45% 0px), sliding out with a 0.2 s transform and a visibility flip; the global reduced-motion rule keeps the change instant. The phone number stays reachable inside the section (contact list) and the bar is back at the top and in the footer. Measured in headless Chromium at 390x844: bar visible at the top and at the footer, hidden over the form (main: visible throughout). `node tests/smoke.mjs` passes 26/26 with a new check. No copy, facts or CSP changed.

## Recurring miss-class audit script — 31 December 2026

One scripted check (`node tests/audit.mjs`) covers the miss classes this repo has hit: a local reference that does not resolve, an orphan asset file, a dead #anchor, an image without alt, width, height or an existing srcset file, a section with no accessible name, a theme-colour meta that does not match the painted ground token in either scheme, a token pair below AA contrast in light or dark (oklch converted to sRGB inside the script), and an @import stylesheet chain. It also caught the dark theme-color meta sitting at #111a15 while the painted dark ground token is oklch(17% 0.022 152) = #08120b, so the meta now matches. Run it before opening a PR, alongside `node tests/smoke.mjs`.
