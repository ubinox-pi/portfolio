# DESIGN.md — Ramjee Prasad Portfolio ("Paper & Foundry")

## 1. Visual Theme & Atmosphere
A warm, editorial light canvas paired with dark charcoal engineering showcase bands — combining Cursor's warm-cream discipline, Claude's cream-to-dark rhythm, and OpenCode's monospaced developer artifact clarity. Built specifically for a Java & Spring Boot backend engineer: calm, legible, hairline-structured, and centered on real system topology diagrams rather than decorative dark glows.

- **Kind:** Software / Backend Engineer Portfolio
- **Tone:** Technical, direct, plain-spoken, evidence-backed
- **Motion tier:** L2 (hero load entrance, purposeful SVG flow diagrams with pause control, crisp hover/press micro-interactions, accessible tab indicator, accessible modals; zero scroll-jacking, zero card scroll fades)

## 2. Color Palette & Roles

| Role | Token | Hex / Value | RGB | Contrast Notes |
|---|---|---|---|---|
| Canvas (Paper) | `--background` | `#f7f7f4` | `247, 247, 244` | Default light page floor |
| Surface (Stone) | `--surface` | `#efeee8` | `239, 238, 232` | Alternating calm section band |
| Card | `--surface-card` | `#ffffff` | `255, 255, 255` | Elevated card on paper/stone (1px hairline, no heavy shadow) |
| Ink | `--foreground` | `#191815` | `25, 24, 21` | 16.5:1 on `#f7f7f4` |
| Body | `--body` | `#403d37` | `64, 61, 55` | 9.9:1 on `#f7f7f4` |
| Muted | `--muted` | `#5f5a51` | `95, 90, 81` | 6.4:1 on `#f7f7f4` (WCAG AA+) |
| Hairline | `--line` | `rgba(25, 24, 21, 0.12)` | — | Card borders & section rules |
| Hairline Strong | `--line-strong` | `rgba(25, 24, 21, 0.24)` | — | Hover borders & active outlines |
| Accent (Java Terracotta) | `--accent` | `#c2410c` | `194, 65, 12` | 5.2:1 on `#f7f7f4`; `#ffffff` text 5.5:1 |
| Accent Hover | `--accent-hover` | `#9a3412` | `154, 52, 18` | Deeper hover/active state |
| Dark Band (Foundry) | `--dark-bg` | `#141311` | `20, 19, 17` | Projects showcase, Hero workbench, Footer |
| Dark Surface | `--dark-surface` | `#1d1b18` | `29, 27, 24` | Cards inside dark bands |
| Dark Surface 2 | `--dark-surface-2` | `#26231f` | `38, 35, 31` | Active chips/controls on dark |
| Dark Ink | `--dark-fg` | `#f4f1ea` | `244, 241, 234` | 16.5:1 on `#141311` |
| Dark Muted | `--dark-muted` | `#b5afa4` | `181, 175, 164` | 8.6:1 on `#141311` |
| Dark Hairline | `--dark-line` | `rgba(244, 241, 234, 0.12)` | — | Dividers & card edges on dark |
| Dark Accent | `--dark-accent` | `#f97316` | `249, 115, 22` | 6.5:1 on `#141311` |

*Forbidden hues:* No violet or lavender tokens, tints, or gradients anywhere in the system.

## 3. Typography Rules
- **Display & Body:** `Onest` (Google Fonts, weights `400`, `500`, `600`, `display: swap`)
- **Code / Technical / Meta:** `JetBrains Mono` (Google Fonts, weights `400`, `500`, `display: swap`)
- **Fallback stacks:** `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif` and `ui-monospace, SFMono-Regular, Menlo, monospace`
- **Scale:**
  - Hero H1: `clamp(2.5rem, 4.6vw, 3.85rem)` / weight `500` / line-height `1.04` / tracking `-0.04em`
  - Section H2: `clamp(2rem, 3vw, 2.75rem)` / weight `500` / line-height `1.1` / tracking `-0.03em`
  - Card H3: `1.125rem–1.375rem` / weight `500` / line-height `1.28`
  - Body: `15px–16px` / weight `400` / line-height `1.6` (max ~62ch measure)
  - Metadata / Mono labels: `12px–13px` / weight `500` (nothing below `12px`)
- **Forbidden:** Inter, Roboto, Poppins, Space Grotesk, bold 700–800 display bloat, uppercase tracked slogans everywhere.

## 4. Component Stylings
- **Buttons (`rounded-[8px]`, `min-h-[44px]`):**
  - Primary: solid `--foreground` (`#191815`) with `--background` text (or `--dark-fg` on dark bands), hover steps `-1px` and shifts to `--accent`; press `translateY(1px) scale(0.985)`.
  - Secondary: transparent/`--surface-card` with `1px solid --line-strong`, hover darkens border and adds faint fill.
  - Focus: instant `2px solid --accent` outline with `2px` offset.
- **Cards (`rounded-[12px]`, hairline-first):**
  - Flat surface lift (`--surface-card` on paper, `--dark-surface` on foundry) + `1px` hairline border. Linked cards lift `translateY(-2px)` on fine-pointer hover.
  - At most 2 nested boxes deep.
- **Navbar:** Opaque fixed `64px` (`56px` mobile) `--background` bar with `1px` bottom hairline, geometric `rp` mark, 6 plain nav words, single `Résumé` primary CTA, and full-screen mobile sheet (`Escape` dismissible).
- **Modals:** `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, focus moved inside on open, `Tab`/`Shift+Tab` trap, `Escape` dismissal, background scroll lock, focus restored to trigger on close.
- **Architecture Diagrams:** Real verified topologies for `Neptune Bank`, `Convo`, and `Lovable Clone` inside the dark Hero Workbench and Featured Systems Bento grid, with `stroke-dashoffset` flow pulses (3.2s cycle), Pause/Play toggle, and static fallback under `prefers-reduced-motion` and `< 640px`.

## 5. Layout Principles
- Single `.wrap` container: `max-w-6xl` (1152px–1200px) with equal left/right gutters (`px-5 md:px-8`).
- Alternating full-width bands: Paper (`Hero`) → Dark Foundry (`Projects` 1+2 bento + ruled index) → Paper (`TechStack` matrix) → Stone (`About` + `Now`) → Paper (`Certifications` 2+3 grid) → Stone (`Writing` 2-col grid) → Dark Foundry (`Contact` + `Footer`).
- Spacing scale: `4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 80px`; section padding `py-16 md:py-20`.

## 6. Depth & Elevation
- Hairline-first: depth comes from alternating surfaces (`#f7f7f4` → `#efeee8` → `#ffffff` → `#141311` → `#1d1b18`) and `1px` borders, not drop shadows.
- Only modals and rare hovered linked cards receive a faint shadow.

## 7. Animation & Interaction
- Hero load entrance (`transform`/`opacity` only, ~0.85s ease `[0.22, 1, 0.36, 1]`, no text hidden indefinitely).
- No scroll-triggered card/row fade-ins, no smooth-scroll hijacking (Lenis removed), no tilt effects, no infinite text marquees, no rotating sticker badges.
- SVG request-flow pulses (`3.2s` linear) strictly inside architecture diagrams, with a Pause/Play control.
- Shared Framer Motion `layoutId` spring indicator on Stack and Hero Workbench tabs (240ms).
- Full `prefers-reduced-motion: reduce` fallback across CSS and JS.

## 8. Do's and Don'ts
### Do
1. Keep every claim, repo artifact badge, version number, and certificate description strictly evidence-based.
2. Render real full-color tool icons (self-hosted locally when CDNs block or stall).
3. Keep `/blog/**` isolated on its dark surface inside `app/blog/layout.tsx` so all 7 articles stay high-contrast.
4. Keep every text level ≥ 4.5:1 WCAG AA contrast and ≥ 12px.
5. Make every interactive control keyboard-accessible with immediate focus rings and ≥ 44px touch targets.

### Don't
1. Don't use violet/lavender anywhere in the site's own palette.
2. Don't place captions, labels, or floating stickers over or under photographs/certificate thumbnails.
3. Don't use truncated `line-clamp` summaries on projects or articles.
4. Don't use generic dark-glow orbs, film grain blobs, fake `RamjeePrasad.java` records, or cursor-tilt cards.
5. Don't use inflated adjectives (`production-grade`, `enterprise-grade`, `industry-verified`, `exponential`, `seamless`, `robust`).
6. Don't animate cards/rows on scroll or hijack scrolling with Lenis.
7. Don't alter `latex/*`, `public/resume.pdf`, or personal details inside `app/resume/page.tsx`.

## 9. Responsive Behavior
- **Breakpoints:** Desktop `≥ 1024px`, Tablet `640px–1023px`, Mobile `< 640px` (verified down to `320px`).
- **Hero:** Split stacks copy first, workbench second; workbench diagrams remain legible via `viewBox` scaling and horizontal scroll safety on narrow screens.
- **Projects:** 1 flagship wide card + 2 half-width cards on desktop; stacks cleanly to 1 column on tablet/mobile; directory table stacks cleanly without horizontal overflow.
- **Certifications:** Full 2-col Udemy row + full 3-col NPTEL row on desktop; 2-col on tablet; 1-col on mobile.
- **`/resume`:** Non-overlapping top bar above the white card, `14px` body / `12px` tech metadata on `400px` screens, Dropbox `dl=1` direct download, Print button hidden.
