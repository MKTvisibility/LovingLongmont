# Technical decisions — Loving Longmont

Public, durable technical decisions only. For each new entry record date, decision, reason and affected files. Do not include confidential plans or business strategy.

## 2026-12-19 — shared lightweight project memory
- Keep instructions in `AGENTS.md` and reference files in the root so authorized collaborators can share the same versioned technical context; no third-party memory service is required.
- Preserve the existing external-link rule and enforcement workflow. Approved explicit same-tab exceptions must stay intact; preserve existing rel values.
- Keep edits scoped, preserve approved layouts and shared behavior, and review relevant diffs before publishing. Use Git history for rollback and review rather than replacing files blindly.
- Loving Longmont is the dedicated local community guide; coordinate overlapping Longmont content with MKT Colorado instead of duplicating or silently deleting it.
- Preserve approved editorial layout and existing directory indicators.

2026-12-19 — Load the browser exclusion check before GA4 and assets/contact-clicks.js on public pages. Use analytics-preferences.html per browser. Verify website_click, phone_click, email_click and directions_click in GA4 after rollout.


2026-12-26 — Matched Loving Longmont's top network bar to the other town editions: red Explore Colorado action, existing Switch Town search, and synchronized town choices including La Salle. Kept external destinations in new tabs and local navigation unchanged.

## 2026-12-28 — canonical community links
- New public navigation goes directly to verified final Loving Colorado town pages instead of legacy GitHub towns or redirect routes. Preserve legacy redirects for shared links.

## 2026-12-28 — direct Spotlight navigation
- Replace active `spotlight.html` navigation aliases with `blog.html` (verified direct destination), update search links, and retain old redirect pages. Correct Wells Athletics alias where linked.

- 2026-12-28: Point legacy town/profile and search links at confirmed direct destinations; preserve legacy redirects for previously shared URLs.

## 2026-12-29 — Full-width existing business profiles
- Full-width text: all existing and new business/author/resource profiles must use the full available main content or intentionally allocated panel width for prose, introductions, gallery-wide credits, attribution, notes, sources and small print. Retain page gutters, individual image captions, photo/video positioning, responsive contact columns and custom book scenes. Remove local width caps or use the shared profile-specific override; verify desktop/mobile when changing the layout.

- 2026-12-29 — Full-width profile flow: the shared 5280 profile layout now places the business story after the top introduction and contact/photo rail, spanning the complete content grid. Preserve the upper-right rail, original story content, related galleries, links, custom book/video layouts and responsive stacking. JavaScript syntax checked; live representative QA after deployment.

## 2026-12-29 — Compact business-profile flow
- Standard profiles: place the first descriptive story section immediately after the introduction, using the available left-hand space beside the right photo/contact rail. Later story sections, gallery-wide captions and media span the full content width. Eliminate empty paragraphs, unnecessary hard line breaks in ordinary prose and blank media placeholders; preserve meaningful address lines, accessibility, owner-approved images and custom/upgraded video or book designs. Do not publish opening hours.

## 2026-12-31 — Approved Colorado flag heart footer identity
- Keep the white Georgia-style LovingColorado.org wordmark on navy with additional spacing before the red heart. The heart has a blue–white–blue Colorado flag band across its center, a right-opening red C around a complete gold disk, and red top and bottom. The inline vector in `assets/network-navigation.js` is the approved reference for future logo exploration; do not change header or favicon without approval.

2026-12-31 — Use `assets/colorado-flag-heart.svg` for the LovingColorado.org identity wherever the statewide masthead or shared footer shows the wordmark. Red heart top/bottom, horizontal blue/white/blue flag bands, correctly proportioned right-opening circular red C and complete gold disk; never add an arrow or cut the disk. Retain existing town wordmarks and favicon until separately approved.

2026-12-31 — Use the shared `assets/colorado-flag-heart.svg` next to each town name in the community navigation header; visible emblem should be slightly shorter than uppercase lettering. Use cap-relative sizing with em fallback and preserve line spacing; do not alter directory video indicators or browser favicon.

2026-12-31 — Avoid repeated hearts: the statewide support-local banner now uses the LovingColorado.org wordmark alone, without an emblem. Keep the Colorado flag-heart beside town names and in the footer.

2026-12-31 — Use bold editorial typography for the shared support-local masthead: prominent white Georgia LovingColorado.org wordmark, signature teal sweep beneath, and smaller two-line slogan. No heart in this banner; existing town-name and footer hearts remain.

2026-12-31 — Loving Longmont is an independently maintained website, not a town page within Loving Colorado. Treat its releases, content updates, review and deployment checks separately; share approved brand treatments only as explicitly requested. Its local masthead audit must retain the approved bold editorial sweep asset version.

2027-01-01 — Use the approved `assets/colorado-flag-heart.svg` artwork for browser favicons across all public pages. Keep `/favicon.svg`, `/favicon.ico` (16/32/48/64 px), any migrated local favicon assets and shared navigation cache version in sync. Do not alter other site imagery or directory indicators.

2027-01-01 — Video-first upgrade layout: All upgraded video profiles and video-upgrade previews must place the bespoke, full-width video scene directly after the standard site navigation, before any generic community masthead, breadcrumbs, story or contact sections. Suppress the generic masthead using the custom scene class and `data-lc-custom-masthead="true"`; maintain the scene's custom artwork, readable text, existing video controls, and responsive mobile layout. Preserve noindex on previews and never publish a proposed upgrade as a live profile without approval. If no video has been supplied, retain the explicit placeholder in the proposed scene. Affected: bespoke profile and preview HTML and `.github/scripts/community-masthead-audit.py`.

2027-01-01 — Adopt approved television-style design for homepage business/community video spotlights only. Use illustrative scenes, inset real player with downward shadow, preserve card footprint and behavior. See AGENTS.md and assets/video-spotlight.css.
