# Design and public-source audit — 15 November 2026

Porcelain and tea references; older storefront photos include former Selah branding, not used as current signage.

## Applied guidance
Unslop by Damir Sokolovsky (@heydamir), CC BY 4.0: https://github.com/heydamir/unslop
Anthropic frontend-design: https://github.com/anthropics/skills/tree/main/skills/frontend-design
UI/UX Pro Max was explicitly excluded by Henry.

Inspiration: https://www.inspora.design/posts/3d-website-with-claude-code ; https://www.inspora.design/posts/portfolio-website ; https://studio.motionsites.ai/explore/vasari-vhs-hero
No template code, source photographs or commercial assets copied. Illustrations are original SVG/CSS, not inventory or premises photographs.

## Evidence
Contact details, expanded hours and coordinates were checked directly on Google Maps on 15 November 2026. Owner Instagram agrees with Maps hours and phone; Facebook About confirms email. Organiser confirms Tearoom of the Year 2026: https://oceanicawardsblog.wordpress.com/2026/03/24/winners-announced-for-the-welsh-cafe-bakery-awards-2026/

Full source URLs, dates, queries, conflicting claims and access limits are preserved in shared prospect records. Social timelines are partially login-gated; no claim of complete private/archive access. No prices, current inventory, dietary guarantees or review quotes added.

## Implementation
4px spacing rhythm, quieter navigation, sentence-case labels, one primary hero action, subject-specific composition, native form controls, touch/keyboard controls and reduced-motion support. Original booking/enquiry flows retained. Zero third-party runtime, tracking or paid dependencies.

## Verified outcomes — 15 November 2026
Browser widths: 375, 390, 768, 1440 and 1920px; no horizontal overflow. Mobile menu opens and closes on Escape. Primary hero and menu targets are at least 44px tall on 375px. CSS and JS return 200 locally; one h1, labelled fields, strict script policy and safe external links verified. Tested closed-day rejection, valid request and clearing a prepared request when inputs change. No email or phone call initiated.

Not verified: Safari/Firefox, Lighthouse score, formal WCAG certification, complete social archives, real phone answer, owner acceptance or actual payments. GitHub Pages remains disabled; candidate canonical URLs need final launch configuration.

## Experience refinement — 15 November 2026
Kept the approved identity and verified business facts. Added locally hosted DM Sans/Fraunces Latin WOFF2 fonts with SIL OFL licenses from the official Google Fonts repository, richer original material illustrations, more intentional typography, and clearer interactions. No Google font/CDN requests occur at runtime. The web app still uses vanilla HTML/CSS/JavaScript with no runtime packages. Fonts total about 130 KB per site. No source photographs or generated paid imagery used.
## Final polish — 15 November 2026
Scroll-reveal section entrances (IntersectionObserver, reduced-motion safe), pointer parallax on the hero visual (fine-pointer only), Daisy shortlist-count pop feedback, and added structured data: contactPoint, hasOfferCatalog (barbers) and FAQPage schema, plus og:locale/og:site_name/twitter parity and sentence-case ribbon copy. All zero-dependency, still no pricing or unverified claims. Verified one h1, strict script policy, no overflow at 375/768/1440/1920, and keyboard/touch flows.

## 16 November 2026 — Vasari × Jiro visit collection
Applied Henry’s two supplied prompts as a scoped, additive vanilla HTML/CSS/JS section after existing content. Physical perspective covers, chapter controls, masked dialog reveal and sticky illustrated/photo column beside four numbered cards. Existing forms and content retained. Original licensed local fonts retained; no fictional film assets, PestGuard copy, invented claims, external font calls or React dependencies. Native dialog manages focus and Escape; normal anchor destinations work without JS; reduced motion disables animation. Responsive flow replaces the fixed scaled artboard to preserve readable type and zoom.
Unslop by Damir Sokolovsky (https://heydamir.design/unslop), CC BY 4.0, guided restraint and material hierarchy.
Reference: https://jiro.build/ and user-provided pasted-text.txt / pasted-text-2.txt.

Verified 16 November: structural validation, single h1, unique IDs, resolved anchors and assets, JavaScript/JSON-LD parsing. Browser tests: desktop 1920px and mobile 375px; chapter selection, arrow keys, native dialog open, Escape with focus restoration, action destinations, no document or dialog overflow; reduced-motion transition duration zero. Daisy truncated markup discovered and restored from ee23393, preserving all 13 photographs. No production payments, owner confirmation or formal accessibility audit performed.

## 16 November 2026 — integrated whole-page refinement
Henry requested improvement of all four active sites and supplied three coffee photographs. Moved the reference collection immediately after each hero, added Explore navigation, reconciled colour/type hierarchy and reduced competing gradients and glow. Daisy: distinct photographic covers, compact gallery with optional full browsing. Honeybee: supplied coffee hero/editorial photography, illustrated-image caveats and a warm cream/green palette. Graham: shop-inspired pale blue/black/gold; Best Cut: acid-yellow/forest-green with bold sans headline. Shared gallery viewer includes native dialog, arrows, Escape and focus restoration. Existing forms, source-backed contacts and noindex status preserved. No change to Imperial or public hosting.

### Henry’s correction: premium, remove tacky designs
Supersedes the decorative direction above. Removed active 3D shelf/visit collection, hero rack, clip-art hero scenes, neon palette, gradient text, glows and decorative reveal/parallax/pop effects. Chose editorial photography for Daisy/Honeybee and restrained typographic shop identity panels for the barbers; kept shortlist, filters, request forms and direct contact routes. Source modules for the earlier shelf remain in the repository but are no longer loaded.

Final checks: 16 November 2026. No horizontal overflow at 375, 768 and 1440px. Mobile menu opens and closes on Escape. Gallery expands to 13 images; native image dialog supports arrows and Escape with focus restoration. Daisy prepares a complete unsent enquiry email. Honeybee rejects Tuesday, accepts Wednesday and prepares an unsent email. Both barber service selections populate the note and prepare a complete unsent call summary. Local image dimensions reconciled to original JPEG headers to reserve layout space. Hero fonts report loaded; decorative shelves/racks/parallax absent. No formal Lighthouse/WCAG or Safari/Firefox audit. Supplied coffee photos kept as originals after Windows blocked the preparation PS1; total photos are approximately 9.4 MB; the page actually uses responsive derivatives, with the 51 KB coffee-cup 960px image as the hero source and the 1440px variant at 98 KB.

## Premium refinement — 16 November 2026
Preserved approved identity and section order, following Unslop by Damir Sokolovsky (CC BY 4.0). Improved service-row hierarchy, selected-service feedback, form grouping, mobile spacing, safe-area clearance, FAQ targets, focus visibility and outside-click navigation dismissal. Daisy enquiry wording describes the actual unsent handoff. Local JPEG responsive derivatives preserve original assets, native lazy loading remains enabled, and gallery enlargement uses the larger derivative. No new business claims or paid services. See QA-2026-11-16.md for actual checks.

## Background-led direction — 16 November 2026
Henry requested photographs as backgrounds. Daisy and Honeybee now use the existing responsive images as full-bleed hero backdrops, with dark readability scrims and an honest illustrative-photo caption. The image remains a native responsive img behind the content rather than a CSS download so source selection and priority are preserved. Barbers have no saved shop photography: their former boxed wordmarks now form oversized decorative backgrounds across the hero, retaining their identities without implying stock photos are their premises. No new photography, factual claims, dependencies or motion.

## Navigation bridge and asset polish — 16 November 2026
Fixed a responsive gap: the collapsible menu ended at 800px but the desktop nav only started at 900px, and the fixed action bar ended at 640px. Between 641px and 899px no navigation was reachable. A scoped rule in finishing.css shows the Menu toggle from 801px to 899px, hides the redundant header CTA there, and lays out the open nav; direction.js now closes the menu at the 900px desktop breakpoint to match the CSS. Also preloaded the Fraunces display font alongside DM Sans (both are used above the fold) and gave the web app manifest the real brand name instead of the repo slug. No business details, prices, claims or dependencies changed. The earlier `direction.css`, `visit-collection.css` and `visit-collection.js` source modules remain intentionally unreferenced, as recorded above for the visit-collection files.

## Structured data and dead-motion cleanup — 16 November 2026
The FAQPage structured data now matches all five questions visitors can actually read (children and pushchairs, and nearby parking, were missing from the machine-readable copy). Removed the inert scroll-reveal/parallax/shortlist-pop code: no script ever added `js-reveal` or `is-in`, and there are no `hero-parallax` or `basket-count` elements, so five `data-reveal` attributes and their CSS were dead after the premium direction. No visible behaviour, business facts, pricing or dependencies changed.

## Audit-driven accessibility and hardening — 16 November 2026
Lighthouse on the real page found four issues, fixed here: the `aria-label` on an unroled `div` (the quick-date group now has `role="group"`), the brand link's accessible name that omitted its visible text, touch-target sizing (already handled by the 44px control rules once styles load), and low contrast. Closed-day text moved from #a89685 to #705c48 on the pale panel (6.2:1); footer body and fine print moved to #d9c9ae and #cbbca6 on the dark green (7.3:1 and 6.3:1). Measured with a relative-luminance calculation, then confirmed by a clean Lighthouse run. The six one-off inline styles were moved to classes so `style-src` no longer needs `unsafe-inline`, leaving self-only script and style sources; the dead card-rack, service and visit-status branches were removed from the shared JS because this page has none of those elements. The invalid `robots.txt` finding was a local test-server fetch timeout, not a file fault. A final pass removed the dead "Show all photographs" branch and unused variables from the shared refinement script — this page has only three coffee photographs and no `.photo-grid` — and extended `tests/smoke.mjs` to guard against those hooks returning. Page weight measured at 299 KB with the largest image at 98 KB. The CSP was tightened once more: no `data:` image URLs or iframes are used, so `img-src` is now self-only and `frame-src` is `none`. Fetching both responsive coffee photographs from the page returned HTTP 200 with the expected byte sizes after the change. The previously bare 404 page now uses the same cream/green palette and serif heading, with a 51px back link and a verified phone link; it stays self-contained, carries `noindex`, and adds no business facts.

## Launch preparation — 16 November 2026
With Henry's approval, the pre-launch search block was removed from the homepage and `robots.txt` now allows crawling and declares the sitemap. The canonical/social/JSON-LD URLs were left at the GitHub Pages deployment address because that is the real hosting target; a future custom domain would require updating all of them together. The 404 page keeps `noindex` as an error page should. The three unreferenced source modules — `direction.css`, `visit-collection.css` and `visit-collection.js` — were deleted by approval, reducing the repo by roughly 22 KB of dead source. Earlier notes describing them as retained are superseded by this decision.

## Social preview refresh — 16 November 2026
The shipped social card still showed an older identity ("CARDIFF WEBSITE", "Vintage Tearoom & Homemade Bakes") on a cream/gold palette. `assets/share-source.html` was changed to the current verified copy ("Honeybee House", "Tea, cake and time together", "38 Station Road · Llanishen") and the site's cream/green tokens, then rendered to `og-image.png` at 1200×630 with headless Chrome. Favicon and manifest colours were aligned with the page meta. No new business claims were introduced; all copy already appears on the site. A follow-up recoloured the original tea-set SVG inside the source page from its old blue (#315d78/#315e7b) to the site's green/gold tokens (#3c5a48, #6a8b73, #d8b468) and regenerated the PNG again at 1200×630 (78,299 bytes), so the social card now matches the site palette end to end.

## Parallel audit fixes — 16 November 2026
Four independent read-only audits (functionality/UX, CSS/design, security/SEO, docs/tests/assets) produced concrete findings. Implemented: the FAQPage block now mirrors the five visible questions and answers verbatim instead of six paraphrased entries; the booking copy no longer claims the date field blocks closed days; the CSP adds `object-src 'none'`; the permanently hidden header Call link was removed; 404 gained the same theme-colour meta; print styles now force black hero text over white; the double anchor offset (104px scroll-padding plus 100px scroll-margin) was reduced to one offset by zeroing section scroll-margin; the 641–800px bottom-space gap and ignored safe-area inset were corrected; the booking-field focus ring now matches the global 3px accent style; `aria-current` is cleared when no observed section is in view; the share illustration's accessible label no longer says "blue"; and stale cross-site/privacy/indexing claims in README were corrected. One reported high-severity claim — that the mobile Menu toggle was inert at ≤800px — was disproved: `.nav-open{display:flex!important}` exists unconditionally in site.css:240, and a headless check at 500px showed the nav going from `display:none` to `display:flex` with four visible links. No redesign was attempted. A further detail pass replaced the last old honey/gold values in live rules (`rgba(201,138,46,…)` → `rgba(116,93,50,…)`, `#b89b54` → `#745d32`), corrected the stale hero-byte claim, moved keyboard focus to the destination section when a menu link is used, advanced the form-progress indicator when a request is prepared, and made the time summary re-check disabled times every minute so a selected time cannot silently go stale. The first three were verified by file inspection and the 17-check smoke suite; the interaction changes initially passed only `node --check`. When headless Chrome became available again, the interaction changes were measured: clicking a menu link closed the nav, set `aria-expanded=false` and focused the `#menu` destination; preparing a request advanced the progress indicator to "2. Prepare your email"; and with today's date 13 past time options were disabled and a selected past time was cleared. The manifest also gained 192px and 512px PNG icons rendered from the favicon (the SVG remains first); the 192px version was downscaled from the verified 512px render because direct small-viewport capture was cropped.

## Accepted limitations — 16 November 2026
The shared-pipeline CSS families were subsequently removed: a rule-by-rule prune, splitting comma-separated selector lists so live selectors survived, deleted 19,894 bytes across 271 rules whose classes have zero references in the HTML or JS. Before/after screenshots at 820px and 375px were visually identical, a full-page capture showed every section intact, the 17-check smoke test still passed and Lighthouse remained 100/100/100. A first prune attempt that dropped whole comma-separated rules broke the hero; it was reverted from backup and corrected before rerunning. Clickjacking protection cannot be expressed in a meta CSP — it needs an HTTP `frame-ancestors` or `X-Frame-Options` header from the host. A `_headers` file now supplies `X-Frame-Options: DENY` and related hardening for header-capable hosts (Netlify/Cloudflare Pages), but GitHub Pages ignores it. As defense-in-depth on the current host, both pages now include a small client-side frame guard; a framing test navigated the wrapper to the site root and removed the iframe, confirming it works. Header-based protection is still stronger, but on 17 November 2026 Henry decided to stay on GitHub Pages, accepting that header-level clickjacking protection is unavailable here; `_headers` remains as future-ready config and the frame guard is the working mitigation. The site has no authenticated state or sensitive actions, and `form-action 'none'` plus `frame-src 'none'` already limit exposure.

## Specific-website-design pass — 22 December 2026

**Idea sentence.** This page feels like a table by the window at Honeybee House because the first screen is a real daylight cup on a wooden table with the invitation set directly beneath it, and the thing a visitor describes is the afternoon-tea request that writes itself into an email to the tearoom.

**Real material used.** Shop name; 38 Station Road, Llanishen, Cardiff CF14 5LT; 029 2075 5380; hbhtearoom@gmail.com; hours Wednesday to Saturday 09:15–16:15; mother-and-daughter team; breakfasts, lunches, homemade cakes and afternoon tea; the supplied illustrative Unsplash photographs (labelled illustrative, not the premises); the existing request form and FAQ. No prices, reviews, staff or claims were added.

**References (idea copied, not layout or assets).**
1. A café table by the window: one real cup on a wooden table, daylight, nothing else on the table. Reasons: (a) the supplied photograph is the strongest real asset and carries the mood without a stock scene; (b) a single object at true scale reads as a place, not a template; (c) it leaves the copy below calm and legible on cream.
2. A tearoom menu card: a short invitation set under the photograph, one primary action, one quiet call. Reasons: (a) the offer is an invitation to sit down, not a hard sell; (b) two actions (request a table, call) match the two real routes; (c) the honest illustrative caption sits where a menu note would.
3. A paper order pad: the request form builds a written note to the tearoom. Reasons: (a) the site's real mechanic is a prepared email, not a booking engine; (b) the progress steps and summary show the visitor what will be sent; (c) nothing is sent until the visitor opens their email app.

**Builder's defaults, and what replaced each.**
- Six first-screen text sizes (13, 14, 16, 18, 20, 35.1 mobile; 13, 14, 20, 21, 84 desktop) → three: 13 small, 16 body, one display size for the h1.
- Small UI text at 14px (nav, buttons, status, mobile bar) → 16px body; brand name 20px → 16px; hero lead 18–21px → 16px.
- A second heading size in the request confirmation (20px) → body size, so the booking screen stays at three sizes.
- 208-character meta description → 152 characters naming the tearoom, address, offer and phone.
- Indexing left open from the November launch preparation → pre-launch block restored (homepage `noindex, nofollow`, `robots.txt` Disallow: /) until the owner approves launch.

**Three directions.**
1. Table by the window (picked, kept from the Hallmark Garden build and tightened): daylight cup photograph on top, invitation and two actions beneath, cream paper, green pill primary, 13/16/display type.
2. Dark tea-room menu board: a full dark-green hero with the menu as the first screen — rejected: it would hide the supplied photograph and turn an invitation into a price list the shop has not supplied.
3. Scrapbook of the two owners: a photo-and-note collage about the mother-and-daughter team — rejected: there are no photographs of the owners or premises, and inventing that material is banned.

**Signature move.** The daylight cup on the ledge above the resting headline: the supplied photograph holds the top of the first screen and the invitation sits at its base, with the live "next listed opening" line under the actions. Rejected candidates: (a) a photo carousel in the hero — cut: one strong photograph beats a carousel and the images are illustrative; (b) a live "tables free today" board — cut: there is no real availability data, so it would be invented.

**Swap, squint and blind.**
- Swap: another tearoom's name and address on the hero and facts strip breaks it (wrong address, wrong hours, wrong phone); the mother-and-daughter line and the afternoon-tea request are this shop's real material.
- Squint: at 110px the coffee photograph, the two-line serif headline, the green pill button and the cream ground survive; blurred, the photograph band and the green pill remain.
- Blind: not run for this page in this pass; self-review only.

**Finish-rule counts (first screen, measured in Chrome at 390×844 and 1440×900).**

| Rule | Before | After |
| --- | --- | --- |
| Text sizes | 6 mobile (13, 14, 16, 18, 20, 35.1) / 5 desktop (13, 14, 20, 21, 84) | 3 mobile (13, 16, 35.1) / 3 desktop (13, 16, 84) |
| Fonts | 2 (Fraunces, DM Sans) | 2 (Fraunces, DM Sans) |
| Text colours | 4 | 4 (ink, ink-2, muted, accent-ink) |
| Radii | stated scale: 4px cards/inputs, 999px pills, 0 hero photo | unchanged stated scale; first screen pills only |
| Shadows | 0 | 0 |
| Gradients | 0 | 0 |
| Eyebrow labels | 1 `.label-plain` ("(optional)" in a form label) | 1, kept: it is a form-label suffix, not an eyebrow |
| Meta description | 208 characters | 152 characters |

**Indexing (aligned with the other four previews).** The homepage now carries `<meta name="robots" content="noindex, nofollow">` and `robots.txt` is `Disallow: /` (the sitemap line stays declared and matches the canonical URL). `tests/smoke.mjs` check "launch indexing enabled" became "pre-launch indexing block in place" (asserts noindex, Disallow, no Allow, sitemap declared and consistent); README updated. No deployment, Pages enablement or publication.

**Checks actually done (22 December 2026).**
- `node tests/smoke.mjs`: 18/18 pass.
- Chrome headless via CDP at 390×844 and 1440×900: screenshots looked at; no sideways scroll (390 / 1440); first screen 3 text sizes, 2 fonts, 4 text colours, 0 shadows, 0 gradients.
- States: mobile menu open/close; three quick-date chips (Wed 23, Thu 24, Fri 25 Dec) set the date and summary; missing time shows "Choose a preferred time." with aria-invalid and focus on the time select; valid submit builds the confirm box with the mailto link and full request text (16px only, no overflow); no-JS first screen shows the h1 and request button; reduced motion sets animation and transition durations to 0.01ms and scroll-behavior auto; 404 page renders with noindex; first Tab shows the skip link outline.
- Hero lead now names 38 Station Road, Llanishen.

**Unchecked / not done.** Cold review by a fresh reviewer; Safari/Firefox; formal WCAG audit; Lighthouse/performance measurement; real phone answer, owner approval or launch; GitHub Pages remains disabled and canonical URLs still point at the non-live Pages URL.

**Files changed.** index.html, robots.txt, tokens.css, base.css, site.css, tests/smoke.mjs, DESIGN.md, README.md.

## Responsive image sizes — 27 December 2026

Baseline (Chromium via CDP, local static server, `before-sizes.json`): the coffee-grid `sizes` hint `(max-width:800px) 45vw, 400px` under-selected at every tested viewport.

| Viewport | Slot (CSS px) | Needed (device px) | Before | After |
| --- | --- | --- | --- | --- |
| 375 @2x | 343 | 686 | 480w | 960w |
| 390 @3x | 358 | 1074 | 960w | 1440w |
| 800 @1x | 752 / 360 | 752 / 360 | 480w / 480w | 960w / 480w |
| 1440 @1x | 1312 / 640 | 1312 / 640 | 480w / 480w | 1440w / 960w |
| 1440 @2x | 1312 / 640 | 2624 / 1280 | 960w / 960w | 1440w / 1440w |

The hint now mirrors the CSS breakpoints (single column ≤640px with 16px gutters; two columns 641–960px with 24px gutters and 32px gap; 961–1440px with 64px gutters and 32px gap; 1440px container cap): full-width figure `(max-width: 640px) calc(100vw - 32px), (max-width: 960px) calc(100vw - 48px), (max-width: 1440px) calc(100vw - 128px), 1312px`; half-width figures `(max-width: 640px) calc(100vw - 32px), (max-width: 960px) calc(50vw - 40px), (max-width: 1440px) calc(50vw - 80px), 640px`. Page weight: 375@2x 353,548 → 575,187 bytes; 390@3x 673,128 → 991,721; 800@1x 353,548 → 476,149; 1440@1x 399,769 → 880,347; 1440@2x 673,128 → 991,721. No visual design, copy, business facts or CSP changed.

## Booking progress accessibility — 27 December 2026

The booking progress indicator (`1. Choose your visit / 2. Prepare your email / 3. Tearoom confirms`) had `aria-label` on an unroled `div` — prohibited by WAI-ARIA and flagged by axe-core `aria-prohibited-attr` (serious, WCAG 2.1 A) — and marked the current step only with colour and a 2px border. Fix: `role="group"` on `.form-progress` (matching `#quick-dates`), `aria-current="step"` on the current step in the markup, and `app.js` moves `aria-current="step"` from step 1 to step 2 when the request is prepared. `node tests/smoke.mjs` 20/20. No visual change.

## Design pass — 29 December 2026 (UI reference pack)

**Reference traits copied (docs/ui-references.md):** one strong anchor per screen (the cup photo in the hero; the big numerals in the facts strip), one accent colour per screen, big numerals, real materials and soft shadows, one idea per screen. Dark mode follows docs/dark-mode-rules.md; copy trimmed per unslop part 1 (rules 2 and 5).

**Gaps found and fixed**
- Beige ground (unslop part 5, rule 2 — "beige is the new AI slop"): `--color-paper` oklch(95.8% 0.024 90) → oklch(98% 0.008 106) (porcelain, from the saucer); `--color-paper-2/3` and the rules retuned to match.
- Equal-weight facts list: became a three-numeral stat row — `09:15–16:15` Wednesday to Saturday, `2` family-run mother and daughter, `38` Station Road, Llanishen (Fraunces, clamp 2rem–2.9rem, tabular).
- Flat rectangles (part 5, rule 1): added `--shadow-soft` / `--shadow-lift` tokens and applied them to the form card (now porcelain on paper), the two visit panels, the three photos, the confirm box and the image viewer; the confirm top rule moved from accent to neutral.
- Booking progress: `1 2 3` numerals in Fraunces, current step in the accent (plain text before).
- Hero headline: one accent word — "and *time together*" in the accent green.
- Duplicated copy (rule 2/5): dropped the form hint under the submit button (the privacy note says the same), shortened the booking note to "Open Wednesday to Saturday only."
- Dark theme (9 rules): tokens under `prefers-color-scheme: dark` — tinted green-black paper, cards lighter than the page, softened accent `oklch(72% 0.105 142)`, `92%` ink, display weight 500, body 380, photos dimmed to 0.86, light top edge on cards via the lift shadow, error colour lifted, dark theme-color meta.

**Before/after (390×844 @2x, Chromium CDP):** before-390-*.png / after-390-*.png in `D:\openbot-scratch\OPEN-92` (copies in renders/OPEN-92).

**Taste/design decisions log:** see the Round report (reports/OPEN-92.md).

## First figure 16:9 derivative — 29 December 2026

Measured with Chromium via CDP at 390×844 @2x/3x, 375×812 @2x, 800×1000 @1x, 1440×900 @1x/2x. Before, the 16:9 figure fetched 1440×2160 portrait (390,141 B) at 390@3x and 1440@1x. After: 16:9 derivatives (1440×810, 151,693 B at 1440w; 960×540, 72,214 B; 480×270, 25,104 B).

| Viewport | Before bytes | After bytes |
| --- | --- | --- |
| 375 @2x | 577,916 | 467,208 (−110,708) |
| 390 @3x | 994,450 | 756,002 (−238,448) |
| 800 @1x | 478,878 | 368,170 (−110,708) |
| 1440 @1x | 883,076 | 644,628 (−238,448) |
| 1440 @2x | 994,450 | 756,002 (−238,448) |

