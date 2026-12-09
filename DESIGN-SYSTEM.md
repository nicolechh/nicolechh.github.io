# Design System — nicolechh.github.io

The written reference for this site's design system. For a live, visual version of everything below — rendered with the site's actual CSS, not a description of it — see **[style-guide.html](style-guide.html)** (open it locally or at `/style-guide.html` once deployed; it's intentionally not linked from the public nav).

## Why this exists

The site started as one hand-tuned `index.html`. As more pages and sections get added, the thing that keeps them feeling like the same site — not a homepage bolted to a bunch of one-off pages — is a shared stylesheet and a small set of rules for reusing it. This document is that rule set.

**The one mechanical rule that makes everything else possible:** all CSS lives in `styles.css`. Every page links it. Nothing forks it, copies part of it into a page's own `<style>`, or redeclares a color as a literal hex value instead of a token. A token or component changed in `styles.css` changes everywhere at once — that's the whole point, and it's also why the style guide can never drift out of sync with the real site: it's linking the same file.

## Concept

The design language is a **design tool's own canvas**, not a page pretending to be one: a static dot grid background, corner-ruler chrome with live tick marks, "marquee" selection boxes with corner handles around key elements, and a custom Figma-style cursor with live coordinates. Content sits *on* that canvas rather than inside a conventional page chrome.

Three fonts, one superfamily: **Geist** (body/display), **Geist Mono** (labels, nav, meta — always uppercase and letter-spaced), **Geist Pixel** (display only, single weight — the hero name and section headings). Geist Pixel is a Geist sibling, so it pairs by construction; don't introduce a fourth family.

## Layout (V2, October 2026)

Mirrors Figma "Homepage V2.2" and "CS - * V2". Neither page type has a top bar any more.

- **Homepage** (`index.html`): rulers start at the top edge; the logo, the side nav (Home / Work / AI Builds / About, a scroll-spy with a 6px orange square on the current section) are fixed. The homepage has no reduce-motion switch; it follows the OS `prefers-reduced-motion` setting. Content is one 982px column, 229px into the 1416 slot at 1440; Work is a 2×2 card grid, AI Builds 1×2, About a tilted Component Frame photo beside the prose. Under 1100px the side nav hides and the logo floats on glass; cards go to one column under 700px; About stacks under 900px. The hero intro is Geist Pixel with its highlights in the Square style (`font-variation-settings:"ELSH" 1`, from the variable `Geist+Pixel:ELSH@0..100` font request).
- **Case studies** (`case-study.css`/`.js`): a fixed logo, then "Back to home" over the section TOC (same orange-square active state) in a 213px left column; the 1097px article starts 253px in at 1440. The header holds the title, outcome line, a facts row, then Client/Brief, Team, Scope and Outcome (`.cs-summary`) between two rules, then the hero media; there's no separate Summary section (the TOC's Summary links to the header). Under 1100px a 56px fixed bar carries the logo and the section dropdown, whose panel starts with Back to home.

## Tokens

All defined on `:root` in `styles.css` (light values match the Figma file's Color variables). The portfolio and case studies are **always light**: they deliberately don't follow the system dark-mode setting (`color-scheme: light` on every page). Dark values are kept under `:root[data-theme="dark"]` only, for a possible future manual toggle. Prompt Pixie and PeaPal are separate: they follow the visitor's system setting unless the visitor picks a theme in the app.

### Color

| Token | Role |
|---|---|
| `--paper` | Page background |
| `--paper-2` | Recessed fills — thumbnails, the dot canvas |
| `--card` | Card / raised surfaces |
| `--chrome` | Translucent glass — nav bar, ruler frame (blurred) |
| `--menu-bg` | Opaque glass — the open mobile menu, and the bar while it's open |
| `--ink` / `--ink-2` / `--ink-3` | Primary / secondary / tertiary text |
| `--rule` / `--rule-soft` | Dividers (higher contrast) / quiet borders (cards, thumbs) |
| `--edge` | Ruler ticks, control borders — kept at ≥3:1 against its background (non-text contrast) |
| `--accent` | Links, focus rings, the ruler's cursor marker |
| `--select` | Marquee borders, hover/select states, the load-in wave's dots, About links |
| `--component` | `#9747FF` — Figma's component purple; the About photos' and Loblaw audit cards' component frames (outline and handles) |
| `--component-text` | `#933FFF` — the Component Frame label text. `--component` is 4.39:1 on `--paper`, just under AA for 12px text; this shade is 4.66:1 |
| `--tag-blue` | **Fixed, not theme-swapped** — see below |
| `--dot` | Dot-grid color |
| `--on-select` | Text color on an `--select`-filled surface |

**`--tag-blue` is deliberately fixed at `#2E5BEA` in both themes**, unlike `--select`, which swaps to a lighter tint (`#7391FF`) in dark mode. White text on `--tag-blue` passes WCAG AA (~5.5:1) in both themes. `--select`'s dark value is a light accent meant to sit *on* a dark page — it does not have enough contrast to carry white text itself. **Any new component that fills a shape solid-blue with white text on top must use `--tag-blue`, never `--select`.** If you introduce a new filled-surface-plus-text color pairing that isn't this one, check its contrast ratio in both themes before shipping it — don't assume an existing token carries over to a use it wasn't checked for.

### Typography scale

| Use | Spec |
|---|---|
| Hero name | `--nfs` on `.hero`: 180px at 1440 and fluid with the viewport at Figma's ratio (`(100vw − gutter) × .1271`, no fixed cap, so it keeps filling the screen as it grows), capped only by height on short, very wide windows. The tag's position, the room above the name and the gap to the lede are all multiples of `--nfs`, so the arrangement holds at every width; the tag and lede themselves stay fixed-size, as in Figma. ≤560px: two stacked lines at `min(96px, 28.8cqw)` |
| h2 / section heads | 28px, Geist Pixel |
| Lede | Geist Mono 400, 20px / 1.35, `--ink-2` |
| Filled tag (`.sticker`) | Geist Mono 700, 22px, `.1em` tracking, uppercase |
| Card title (h3) | Geist 18px, weight 600, line-height 1.28 |
| Body copy | 16px / 1.55 base; card description 14px / 1.5 in `--ink-2` |
| Mono labels (nav, card meta, footer) | 10–12px, `0.05–0.08em` tracking, uppercase (nav links are 12px / 500) |

### Spacing & layout

| Token | Value | Notes |
|---|---|---|
| `--gutter` | 24px desktop, 0 ≤560px | Reserves room for the ruler frame; collapses once the ruler's hidden so mobile margins stay symmetric left/right |
| `--maxw` | 1512px | Caps `main`'s width — a 1400px content column plus `main`'s 56px side padding. Deliberately wider than Figma's 1156px column so the homepage cards can grow (≈419px at a 1440 window, up to ≈450px); case studies keep their own 1098px article width |
| `--step` | 8px | Base unit for small fixed gaps |

Content padding inside `main` is `clamp(20px, 4vw, 56px)`. Homepage section rhythm follows Figma's fixed values: `#work` 80px top and bottom, `#playground` 80px below, `#about` 40px below, each dropping to 56px below 700px; `.head` sits 40px above its content (24px below 700px). The hero always fills the first screen below the bar + ruler (`min-height` from `--vh100`, the JS-measured `innerHeight`, with svh/dvh fallbacks) with its content centred; its `clamp(60px, 8.5vw, 122px)` padding is the minimum on short screens. **Reuse these values when adding a homepage section** rather than inventing a new gap.

### Breakpoints

| Width | What changes |
|---|---|
| ≥700px | Homepage card grids (`#work`, four projects; `#playground`, two) are 2-column, as in Figma; About sits photo-left, text-right; the footer is a 2×2 grid |
| ≤699px | Card grids drop to 1 column, About stacks (photo on top, untilted), footer stacks, section padding tightens to 56px |
| ≤640px | Nav collapses to the hamburger (`index.html`'s script and `nav.js` both close the menu past 640px — keep the two numbers and the CSS in sync) |
| ≤560px | "Mobile": hero name stacks and centers, ruler + gutter hidden, lede centers |

## Components

### Marquee (selection box) — `.sel-box` / `.tbox`

The core motif: a solid 1–1.5px `--select` border with four small corner-handle squares (see style guide for the live demo). Used on the hero name, the lede's frame, and card hover/focus states. **Always solid, never dashed** — an earlier version used dashed borders; it changed and should stay changed.

A purple variant, `.cframe` (Figma's **Component Frame**), wraps the About photos: a `--component` outline with handles and a component-icon label above ("hi, i'm nicole!", "home — taipei, taiwan"). On desktop the two sit in `.about-photos`, Figma's overlapping 524×425 collage: each frame is placed with Figma's x/y/width (as % of the box) and rotated about its top-left corner like Figma does (−2.45° and +2.63°), so the pair scales as one. 700–999px the collage centres above the text; on phones the photos stack straight and full width. It's for photos only, not a third selection style for UI. The Loblaw competitor audit reuses it around each `.cs-audit-card` (unfilled, 1px `--rule-soft` border, 20px padding, 4px-radius 310:157 image); three across from 1100px, stacked and capped at 580px below.

### Tag / filled marquee — `.sticker`

Same corner-handle idea, but with a solid `--tag-blue` fill and bold white text instead of a transparent frame (the "Product designer" tag). Border color matches the fill exactly — the border is structurally still there (and still reads as "marquee" via the handles) even though it's invisible against the same-color fill. **Any new filled tag reuses this class**, not a new pill/badge pattern.

### Card — `.card` → `.card-body` → `.thumb` + `.card-text` (`h3`, description) + `.meta`

Figma's **Work Card**, shared by the homepage's `#work` and `#playground` grids and every case study's "See more work" row. `--card` fill, `--rule-soft` border, 20px padding, 16px gaps. `.thumb` is a 524:341 image (Figma's Work Card thumbnail) with no fill or border of its own (the thumbnails carry their own framing). `.meta` is one row, date left and role right, above a `--rule-soft` top border. Hover / press / keyboard focus darken the border to `--rule` and show the `.sel-box` marquee 10px outside the card.

Playground cards (Prompt Pixie, PeaPal) use the same card with the role slot reading "Built with Claude Code", and their links open in a new tab (`target="_blank" rel="noopener"`) since they're separate apps. A new side project goes there, not in `#work`.

Interaction states are deliberately split three ways:
- **Hover** (`@media (hover:hover)` only) — a tap on a touchscreen must never leave a card stuck in its hover state.
- **`:active`** — covers the touch/press case; browsers drop `:active` the instant a touch ends or turns into a scroll, so it can't get stuck the way `:hover` or `:focus-within` can.
- **`:focus-visible`** (via `:has(:focus-visible)` on the card) for keyboard users — never `:focus-within`, which a touch tap also triggers.

Any new interactive element that needs hover/press/keyboard states should follow this same three-way split.

### Section head — `.head`

Heading (Geist Pixel, 28px) over a bottom rule. Every top-level section opens with one (`Selected Work`, `Playground`, `About`), and a new one should too, so every section keeps the same vertical rhythm. `.head-note` (a small mono note at the right) is still supported, but the current sections don't use it.

### Nav / motion toggle

The nav bar (`.bar`) is a full-width, fixed, translucent glass strip (`--chrome` + blur) that turns opaque (`--menu-bg`) only while the mobile menu is open. Links are Home / Work / Playground / About on every page. At 640px and below the links collapse to a hamburger (a Lucide `menu` icon whose lines animate into an X while open).

The reduce-motion switch (`.motion-track`) is the reference pattern for **any future toggle or button-sized control**: visually a 26×14 pill, but its real hit target is 44×44 (negative margin pulls the layout footprint back down to the pill's visual size so it doesn't widen the row). It meets WCAG 2.5.5 (AAA, 44×44) well past the 2.5.8 (AA) 24×24 minimum. Only the switch itself is clickable — the label is wired up for accessible naming via `aria-labelledby`, not by wrapping it in the control, so clicking the text does nothing. **Expand a control's hit area with margin, never by inflating the visible control.**

### Chrome & signature motifs (dot grid, ruler, cursor)

These are canvas- and JS-driven (see `index.html`'s inline script), not pure CSS, so a new page that wants them has to bring the corresponding markup + script along, not just link `styles.css`. Notes if you do:

- **Dot grid**: 20px pitch (so it lines up with the ruler's 10px ticks), 1.05px dots. It stays still: the dots don't react to the pointer or touch. The only dot animation is the load-in wave below.
- **Load-in intro**: an initial visit (arriving from outside the site) or a refresh of the homepage, whatever `#section` the URL points at, starts as the bare dot grid. Arriving from another page on this site (a case study's nav links to `index.html#work` etc., checked via `document.referrer`'s origin) or via back/forward skips it and shows the page straight away, with no wave. A tiny `<head>` script adds `.intro` to `<html>` before first paint (nav, rulers and `main` at opacity 0), and a wide band of `--select` dots (σ 150px) sweeps left→right across the grid (`WAVE_MS` 1.5s, near-linear so its peak speed stays calm, a sine-wobbled crest); it starts centred on the left edge and fades up over 0.25s rather than entering from off-screen, which keeps the whole intro short. The `#dots` canvas covers the whole viewport and the grid extends up under the bar and left under the ruler, so the intro fills the screen edge to edge; the grid itself stays anchored to the ruler's 0,0. Once the wave is fully off-screen the script swaps `.intro` for `.intro-in`: the chrome fades in (0.5s) while the dots under it fade out over the same 0.5s (so the glass bar looks exactly as it always has), and `main` fades and lifts in 14px (`backwards` fill, so no transform lingers). The wave only ever plays while `.intro` is on, so it never runs over visible content. A 3.5s timeout in the head script removes `.intro` regardless, so content can't stay hidden if the script fails or the tab loads in the background. Skipped entirely under the OS reduced-motion setting (or cut short if it turns on mid-intro).
- **Ruler**: shows a live cursor-position marker for a mouse, but never for touch (a touch jumps rather than glides toward a target, so the marker would just be visual noise). Hidden entirely ≤560px.
- **Custom cursor** (hidden for now: each page's `.cursor-chip` has the `hidden` attribute, so the OS cursor shows; remove it to bring the chip back): a Figma-style arrowhead (`--tag-blue` fill, white outline) with live X/Y coordinates, replacing the OS cursor — gated to `(hover:hover) and (pointer:fine)` devices only. Touchscreens get neither `cursor:none` nor the chip. The `cursor:none` rule in `styles.css` is itself scoped to `body:has(.cursor-chip)`, so a page that doesn't include the chip markup + script (most new pages won't) simply keeps its native cursor rather than hiding it with nothing drawn in its place — don't remove that scoping when touching this rule. The homepage and the case study pages carry the chip: `index.html` measures X/Y from the dot canvas; `case-study.js` (which has no canvas) measures page coordinates from the content's top-left below the 46px nav, and keeps Y updating as the page scrolls.

### Page transitions

Navigating between the homepage and the case studies (links, back/forward) uses cross-document View Transitions, declared once in `styles.css` (`@view-transition{navigation:auto}`), so every page that links it opts in. The old page fades out (.18s) and the new one fades in with a 10px lift (.38s, after .1s). The nav bar gets `view-transition-name:site-nav` only while a transition is active (`:root:active-view-transition .bar`), so it holds still without being a permanent backdrop root. Off under reduced motion; browsers without cross-document transitions (e.g. Firefox) navigate normally. Arriving at the homepage with a `#section` jumps there instantly (the head script turns off smooth scroll until `load`), so the section fades in in place rather than scrolling from the top mid-fade.

### Text links

Every inline text link (About's email/LinkedIn, the case study client, agency and quote links, the case study footer links, the 404 back link) gets the nav's hover underline: a 1px line in the link's own colour that grows from the left over .22s on hover and `:focus-visible`. It's one rule in `styles.css`, drawn as a background so it follows a link that wraps. A new inline-link context joins that selector list; don't give it its own hover.

### Footer — `.site-footer`

Figma's **Footer** (Page=Home): name, "Built with Claude Code & Figma", "Last updated: …", and "San Francisco Bay Area" plus a live Pacific-time clock (24-hour, `HH:MM:SS`). The clock is `clock.js`, which fills every `[data-clock]` once a second; the case study footer (`.cs-footer`) uses the same script. Update the "Last updated" date on the homepage and all case studies together.

## Accessibility rules

The whole site — portfolio, case studies, 404, style guide, Prompt Pixie and PeaPal — targets **WCAG 2.2 AA**. These aren't optional polish — treat them as part of the system:

1. **Contrast**: text meets 4.5:1 (3:1 for 24px+, or 18.66px+ bold) against whatever it actually sits on, in every theme the page can show (see `--tag-blue` and `--component-text` above for why a token's other uses don't vouch for a new one). UI parts and states that carry meaning (control borders, carousel dots, focus rings, icons without a text label) meet 3:1 (1.4.11) — `--edge` exists for this; `--rule-soft` is too faint (~1.3:1) to be the only thing showing a control.
2. **Hit targets**: interactive controls meet at least 24×24 (WCAG 2.5.8); prefer 44×44 (2.5.5) via padding/margin, not by resizing the visible control. The one known exception is the 6px case-study carousel dots: they pass 2.5.8 through its "equivalent control" exception, because the 36px prev/next arrows beside them reach every slide. Don't add a dot row without those arrows.
3. **State gating**: hover behind `@media (hover:hover)`, press feedback via `:active`, keyboard focus via `:focus-visible` — never `:focus-within` for anything a touch tap can also trigger.
4. **Motion**: respect `prefers-reduced-motion` for any new animation, and on case-study pages also the reduce-motion toggle (`[data-motion="reduced"]`). The homepage has no toggle.
5. **Text on mobile**: `text-size-adjust: 100%` is set globally to stop mobile browsers auto-boosting small text — don't rely on that boosting instead of picking a legible size.
6. **Keyboard**: anything a mouse can do, Tab plus Enter/Space can do, in a sensible order, with a visible `--accent` focus ring. Case-study images open the lightbox from the keyboard (`case-study.js` gives each one `role="button"`, `tabindex="0"` and a "View larger: <caption>" name).
7. **Overlays and dialogs**: hidden overlays are `inert` (and `visibility:hidden`) so nothing invisible can take focus; open ones are `role="dialog"` + `aria-modal`, move focus inside, keep Tab inside, close on Escape, and return focus to whatever opened them. The lightbox is the reference.
8. **Text alternatives**: every `<img>` has an `alt`. Use `alt=""` only when the same information is already in text beside it — a `<figcaption>` or a card's title. Icons and logos inside links get `alt=""` and the link gets an `aria-label`. Videos keep native `controls`, never autoplay with sound, and sit in a figure whose caption says what they show; a video with narration needs captions: a WebVTT file beside it (`00new.vtt`, `?v=` stamped) attached with `<track kind="captions" srclang="en" label="English" default>`, as on the Guardrail and masking summary videos. Not burned into the video — the `object-fit:cover` crop can cut off burned-in text.
9. **Structure**: one `<h1>`, headings in order without skipping levels, `lang="en"` on `<html>`, a unique `<title>`, and each page's content inside `<main>`.
10. **Reflow**: no sideways scrolling at 320px wide, and nothing breaks at 200% text zoom.

**Check before calling any change done:** run axe-core (`wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa` tags) on every page you touched, at desktop and 375px, and fix every violation (the carousel-dot `target-size` result above is the only accepted one). Then Tab through anything new to confirm focus order, the visible ring, and Enter/Space/Escape behavior. axe only catches about a third of WCAG issues, so the manual pass isn't optional.

## Adding a new page or section — checklist

1. Link `styles.css`. Don't paste or fork any part of it into the new page's own `<style>`.
2. Reach for an existing token first. If nothing fits, that's a signal the *system* needs a new token — add it to `:root` (and its dark-mode overrides) rather than hardcoding a one-off value in a selector.
3. New filled-color-plus-text pairing? Check contrast in both themes. Run the accessibility check above (axe + a keyboard pass) before calling it done.
4. New interactive control? Follow the hover/`:active`/`:focus-visible` split and the 44×44-hit-target-on-a-smaller-visual pattern.
5. New repeating "selection" chrome reuses `.sel-box`'s pattern; a new filled tag reuses `.sticker`'s. Don't invent a third variant of the same idea.
6. Respect reduced-motion.
7. Check both themes and at least 375px / 900px / 1200px widths before calling it done.
8. If the work introduces a genuinely new token or component (not just a new *use* of an existing one), add it to this document and to `style-guide.html`.

## File map

| File | Role |
|---|---|
| `styles.css` | The entire design system — every token and component style |
| `index.html` | The homepage; links `styles.css`, adds its own canvas/cursor script |
| `style-guide.html` | Visual reference — **stale since the Sep 2026 homepage rebuild** (still shows the old card, burger and lede); refresh it before relying on it |
| `404.html` | Links `styles.css`; a small page-specific layout on top |
| `case-study.css` | Article layout for case study pages — extends `styles.css`, doesn't duplicate it |
| `case-study.js` | Shared behavior for case study pages: image lightbox, TOC scroll-spy, light/dark + viewport image switches, carousels |
| `nav.js` | Shared nav bar behavior (menu + reduce-motion toggle) for pages without `index.html`'s dot-grid/cursor script |
| `clock.js` | Live Pacific-time clock for the footers (`[data-clock]`) |
| `assets/` | Homepage-only images: `about-nicole.webp` (the Figma crop), `pixel/*.svg` (16×16 obsession icons) |
| `pixie/`, `peapal/` | The Playground apps (Prompt Pixie, PeaPal): official pages of the site (in `sitemap.xml`, with canonical + link-preview tags on nicolec.xyz, preview image = their `thumb.webp`) but self-contained — their own styles, fonts and scripts, not `styles.css`. The Playground cards open them in a new tab. |
| `case-studies/<slug>/` | One case study per project — `index.html` + its own `Assets/` (source content lives alongside the published page) |
| `projects.json` | Source of truth for every project card and `sitemap.xml`: title, summary, year, role, thumbnail, hover video, visibility, plus tags and highlights for matching work to job postings |
| `scripts/build-cards.mjs` | Writes the cards between the `<!-- cards:... -->` markers on the homepage and case studies, each case study's noindex tag, and `sitemap.xml` from `projects.json` (`--check` reports without writing) |
| `DESIGN-SYSTEM.md` | This file |

### Case study pages

Each project under `#work` links to `case-studies/<slug>/index.html` (slug matches the card's `.card-label`, e.g. `masking-in-boards`). The Figma design system file is the source of truth for these pages: the "CS - *" frames (1440 desktop), "Mobile - CS *" frames (375), and the alternate-state frames beside them (light/dark, tablet/mobile viewport, before/after slides). Copy, captions, colours and type come from there; the source RTFs are regenerated from the published page, not edited separately. A case study page:

- Uses the same tokens as the homepage; `styles.css` now holds Figma's light values, so `case-study.css` no longer overrides them.
- Keeps the site's own nav background treatment (glass `.bar`, solid while the menu is open) — Figma can't express that, so only the nav's *content* follows Figma. That styling (20px side padding, 12px links, Lucide `menu` icon) now lives in `styles.css` and is shared with the homepage. `.cs-toc-mobile` sits at `z-index:49`, one under `.bar`, so the open site menu drops over the section dropdown instead of behind it.

- Links `styles.css` + `case-study.css`, and `nav.js` + `case-study.js` (no dot-grid or ruler — that chrome is homepage-specific; see "Chrome & signature motifs" above — but the custom cursor chip is included, markup right after `<body>`). Because there's no ruler, `case-study.css` also sets `:root{--gutter:0px}` unconditionally — `body`'s own padding reserves `--gutter` on the left for the ruler frame on every page (only collapsing to 0 below 560px, see the table above), and left alone that bled a left-only 24px into these pages between 560–1100px even though they render nothing that needs the room. Zeroing it here keeps side margins symmetric and equal to the clamp-only margin every other page already gets below 560px.
- `.cs-page` is itself a `<main>`, so without a reset it would also pick up styles.css's bare `main{padding/max-width/margin}` rule meant for every other page's own `<main>` — stacked on top of `.cs-shell`'s own padding one level in, that doubled the side margins. `.cs-page{padding:0;max-width:none;margin:0}` clears it; `.cs-shell` (not `.cs-page`) is what actually carries the page's width and side padding now.
- `<main class="cs-page">` holds two children: `.cs-toc` (a jump-to-section nav, shown only at `min-width:1100px` — there's no room for it below that, so it's just not rendered) and `.cs-shell.cs-top` (the actual article column). `.cs-toc` is genuinely `position:fixed` (not sticky-in-a-grid, which it was originally) — it sits at `left:clamp(20px,4vw,56px)`, independent of `.cs-shell`'s own layout, and stays put at that spot regardless of scroll. `.cs-shell` in turn reserves `padding-left:calc(var(--cs-inset) + var(--cs-toc-w))` at that width to clear it (at 1440 that puts the content column at x=286, 1098px wide — exactly Figma's) — `--cs-toc-w` (230px) is shared between the two so they can't drift apart. The article column caps at `--cs-max` (1098px, Figma's width): past ~1440px, `--cs-inset` grows from `--cs-pad` to half the leftover space, so the sidebar, article, and footer centre together as one block instead of the text stretching. `.cs-toc`'s `left`, `.cs-shell`'s side padding, and `.cs-footer`'s margins all read `--cs-inset`, so change the cap there and nowhere else. All body text — paragraphs and lists — caps at 580px (the outcome line under the title runs the full article width) (Figma's widest text column); the Constraints list (`.cs-list.is-grid`) runs two columns from 1280px with each item capped at 580px, one column below so running text doesn't stretch edge-to-edge; media and two-column rows use the rest. `.cs-toc`'s links are hand-written to match each page's section ids, at 12px mono type (same size as `.motion`'s "Reduce motion" label — keep those two in sync if either changes) in that 230px column (wide enough that "Ship & Collaboration" — the longest label — stays on one line; check new labels against that column before assuming they'll fit), with `max-height:calc(100vh - 46px - var(--cs-top) - 24px);overflow-y:auto` as a safety net so a long section list can't run off-screen on a short viewport. The indicator is a single `position:absolute` element with `top:0` (matching `.cs-toc`'s own top:0/bottom:0 line beneath it — neither needs a padding offset any more now that fixed positioning's own `top` does that job, unlike the old sticky+padding-top version) that `case-study.js` moves with `transform:translateY(link.offsetTop)` and sizes with `height:link.offsetHeight`. The per-item borders this replaced left visible gaps between each link because of the flex `gap`, which a shared line drawn once behind everything doesn't have.
- Below `min-width:1100px`, `.cs-toc-mobile` takes over: not a native `<select>` (its open state can't be styled to match anything) but a custom disclosure — `.cs-toc-trigger` (a `position:fixed` bar pinned under the site's own fixed nav, `top:46px`, its own `height:48px`) toggles `.cs-toc-panel`, styled to match `.menu-panel` deliberately (`--menu-bg` + `backdrop-filter:blur(8px)`, same max-height slide-open transition) so the two disclosures read as the same component. The trigger itself matches `.bar`'s own resting/open split too — `--chrome` + blur normally, `--menu-bg` (solid) while `[data-open="true"]` — so it reads as the same pane of glass as the site nav directly above it, not a separate control. `.cs-toc-mobile` lives as a sibling of `.bar` directly under `<body>`, not nested inside `<main class="cs-page">` (which is where it visually sits) — matching `.bar`'s own DOM position exactly. It was nested inside `main` originally; on a real phone that read as a flatter, less translucent bar than `.bar` even though the CSS (background/blur) was identical, which points at `backdrop-filter` compositing against an ancestor's layer rather than the true page behind it (the same class of bug the `.menu`/`.menu-panel` split above exists to avoid) — moving it out fixed it. If `.cs-toc-mobile` ever needs to move back inside `main` for some reason, budget time to re-check the blur on a real device, not just computed styles. `case-study.js`'s `setTocOpen()` mirrors `nav.js`'s `setMenu()` pattern (`data-open` attribute, close on outside-click/Escape/link-click) for the same reason — don't let this drift into a different interaction pattern than the hamburger menu.
- The scroll-spy's `activate(id)` runs once immediately for the first section (`sections[0].id`, i.e. Summary) before the `IntersectionObserver` ever fires, so the desktop sidebar and the mobile trigger/panel start already showing "Summary" as current — without that, both sit unhighlighted (sidebar) or stuck on a static placeholder (trigger) until the reader scrolls far enough to cross the observer's `-15%` rootMargin line, which reads as broken on first paint. Both the initial call and the observer route through the same `activate()`, so add any future TOC-state side effect there once, not in two places.
- One `IntersectionObserver` in `case-study.js` drives all of the current-section state at once: it looks up every element matching `.cs-toc a, .cs-toc-panel a` for a given section id (there are two per id, one desktop one mobile) and, on activation, adds `.is-active` to both, moves the desktop indicator, and sets `.cs-toc-trigger-label`'s text to the section's label — so opening the mobile panel always highlights the section you're actually on, and the trigger reads that section's name instead of a static "Jump to section" once you've scrolled past the first one. Clicking a `.cs-toc-panel` link closes the panel and calls `scrollIntoView` itself, `preventDefault`-ing the native jump (which would otherwise fire in the split second before the observer's own re-check catches up). `.cs-section{scroll-margin-top:...}` (a larger value below 1100px, to clear both fixed bars instead of just the nav) makes sure the jumped-to section doesn't land underneath either fixed bar, whether the jump came from the mobile panel or a desktop `.cs-toc` link.
- No back-to-work link at the top any more — jumping back to `#work` is what the fixed `.cs-toc` (desktop) and `.cs-toc-mobile` trigger (below 1100px) are for, plus the browser's own back button; a dedicated `.cs-back` link/icon was judged redundant with those and removed.
- Opens with `.cs-hero`: title, one-line outcome, and a `.cs-facts` row (Role, Timeline, Status, Client, Agency — Client links to the client's site and Agency to `https://interlude.studio/`, both in the standard `--select` link colour) — in that order, all *before* the cover image. When a `.cs-facts` value is more than one item (a multi-phase timeline, more than one role), put each item on its own line with `<br>` rather than joining them with a comma or `·`. The facts are a `<div class="cs-facts">` holding two `<dl class="cs-facts-col">` groups: Guardrail and Workflow Tutorials split Role, Timeline | Status, Client, Agency; Masking splits Role, Timeline, Status | Client, Agency. They sit on one line while every item fits side by side, become the two groups as two equal columns (14px apart) once they don't, and a single column when the widest item no longer fits half the width — never a partial wrap. `case-study.js` measures the items and sets `data-fit="row"|"two"|"stack"`, re-checking on resize. The cover is `Assets/00.png` (published as `Assets/web/00.webp`) — a different crop from the homepage card thumbnail, which stays `Assets/00.webp`.
- Sections (`.cs-section` + `.cs-section-head`) mirror each case study's own source outline (00 index card → the cover + card content; 01 Summary through 08 Reflection) but the site never shows the number — only the heading (e.g. "Summary", not "01 · Summary"). The number stays in the source RTF only; don't add a `.cs-section-num` element back into the HTML.
- **Markup order is the mobile (375) reading order.** `.cs-row` stacks below 1280px and becomes Figma's two-column row above it (1280, not the page's usual 900: with the 230px TOC taking room from 1100px, narrower two-column rows left images too small to read; `.cs-pair`, the Constraints grid, the desktop `--ar` frames and sub-head alignment switch at 1280 too; below 1280 a `.cs-sub-head` stacks, so a switch sits left-aligned under its heading like a standalone switch): default columns `584fr 490fr` (media left); `.is-flip` sends the first child (the media) to the right; `.is-even` is `1fr 1fr`; one-off widths go in an inline `--cols` taken straight from the Figma frame widths. `.is-woven` (Guardrail's Problem) keeps text in the left column with the media spanning every row beside it, for rows where mobile drops the media partway through the text. `.cs-pair` puts two `.cs-sub` blocks side by side (Craft & System). `.cs-desk-last` moves an item to the end of its stack on desktop only.
- Media is a `.cs-figure`: the Figma **Asset** component as `.cs-asset` (8px radius, 1px `--rule-soft` border, `--paper-2` fill, soft shadow) plus a `<figcaption class="cs-caption">` (Mono/Caption) with the caption text from Figma. Images that carry their own framing or transparency (most of Guardrail's UI shots and its cover) add `.is-bare` to drop the frame's background, border, and radius; the Asset shadow stays, as `filter:drop-shadow()` so it traces the image's visible edges rather than a box around its transparent padding. Images exported with a solid background baked in (check the alpha channel, not just the file type) add `.is-flat` too: a shadow there can only trace the canvas rectangle, so they get none. Portrait media keeps its Figma width via `.is-narrow` + `--w` (desktop, and the stacked 700–1279px layout; a two-column cell narrower than `--w` wins) / `--wm` (phones, below 700px). Guardrail's mobile Summary video sets `--w:420px` so it stays wider than its 284px column when stacked instead of filling the article. Videos, and any media sitting beside other media, also take their Figma frame shape so side-by-side items line up: `style="--ar:584/326;--ar-m:335/216"` on the `.cs-asset` (desktop and mobile Asset frame sizes), filled with `object-fit:cover` like Figma's FILL. In the browser's own video fullscreen that crop is dropped (`object-fit:contain` on black) and the OS cursor comes back, since the custom cursor chip can't draw over fullscreen. Where Figma uses a custom CROP, add `--pos` for the `object-position` (Guardrail's `05-1` shows its right side: `--pos:100% 50%`); read the frame's `imageTransform` to work out which edge.
- Light/dark and viewport toggles are live: a `[data-switch]` block holds a `.bgroup` (Figma's **Button Group** / **Button Group - Viewport**, Lucide sun/moon/monitor/tablet/smartphone icons) and figures tagged `data-when="mode=dark"` etc.; `case-study.js` shows only the figures whose conditions all match. A carousel (`.cs-carousel`, Figma's **Carousel Arrow** + **Carousel Dot**) is the same mechanism with a `slide` key, so mode and slide combine without extra code. Each state's image and caption come from the alternate-state frames beside the page in Figma.
- A pull quote is `.cs-quote-box` (Figma's **CS Quote Block**: 1.5px `--select` border, corner handles, 2.34° clockwise tilt and centred in the two-column layout; straight and left-aligned with the section below 1280px, as in Figma's mobile frame) with only the citer's name linked to their LinkedIn, in `--select`, and a small avatar saved under that case study's `Assets/`.
- List bullets (`.cs-list li::before`) are the Figma **Bullet Point** component: an 8px `--accent` diamond aligned to the first line. Bold lead-ins are `<strong>` at 700, same colour as the text.
- Every `.cs-asset img` opens in the `.cs-lightbox` overlay; clicking the enlarged image toggles a 1.8x zoom centred where you clicked, and while zoomed a mouse pans by pointing: the pointer's position across the viewport sets the zoom origin, so moving toward any edge brings that part of the image into view. Escape, a backdrop click, or the close button dismisses it. Below 900px the overlay's margin is 12px so the image nearly fills the phone's width, and the close button gets a dark circular backing since the image can run under it. With the custom cursor, the chip turns into a magnifier over images (`data-zoom="in"`, and `"out"` over a zoomed lightbox image). Videos keep their native controls, fullscreen included — click to play/pause — and each has a `poster` (its first frame, `Assets/web/<name>-poster.webp`) so it shows its opening frame instead of a blank fill before playing. Regenerate a poster whenever its video changes (first frame via AVFoundation's `AVAssetImageGenerator`; there's no ffmpeg on this machine).
- Source images stay full-size in `Assets/`; pages link web-sized WebP copies in `Assets/web/` (max 2200px wide — retina for the 1098px column — quality 82, alpha kept; Pillow: `Image.open(...)` → `.convert("RGBA" or "RGB")` → `.save(..., "WEBP", quality=82)`, since `sips` can't write WebP). Regenerate the copy whenever a source image changes. Figma stores images downscaled to 4096px, so its image hashes won't match the full-size files — compare aspect ratios, not hashes, when matching Figma assets to local ones.
- Ends with a rule, then `.cs-more` ("See more work"): the shared `.card`s (see Card above) for the *other* three case studies, never the current one — a single row of three from 1100px (`case-study.css`), two columns from 900px, one column below. Update this block on every page whenever a case study is added, removed, or retitled. Then `.cs-footer` (Figma's **Footer**, Page=Case Study): name / made-with in the left column, last-updated and the live clock (`clock.js`) centred, email / LinkedIn on the right; stacked on mobile, full page width outside `.cs-shell`.
- Every page's local CSS/JS (`styles.css`, `nav.js`, `clock.js`, `case-study.css`, `case-study.js`) is linked with a `?v=<md5 first 8>` query — GitHub Pages caches for 10 minutes and phones hold stale CSS/JS otherwise. Re-stamp every page that links a file whenever that file changes.

Adding a fifth case study: create `case-studies/<new-slug>/`, follow this structure, add its card to `#work` on the homepage (thumbnail + link to the new page) and to every other case study's `.cs-more` section, and add its URL to `sitemap.xml`. (The fourth, `loblaw-voice-assistant`, is the template for what changes: its hero facts are Role, Timeline | Deliverables, Program since it was a school project with no client or agency; its Outcome and Limitations use two-column lists; no `noindex` once published.)
