---
name: ASPIRE Lab
description: Website of the Autonomous Systems, Perception, Intelligence, Robotics, and Exploration lab, IIT Hyderabad
colors:
  primary: "#2867a8"
  primary-foreground: "#ffffff"
  background: "#f6f7f6"
  foreground: "#1e252c"
  card: "#ffffff"
  muted: "#eceeed"
  muted-foreground: "#5a646d"
  accent: "#e6edf5"
  border: "#dadddb"
  destructive: "#b3261e"
  dark-background: "#14191e"
  dark-card: "#1a2026"
  dark-foreground: "#e4e8eb"
  dark-primary: "#86b4e4"
  dark-border: "#2b333b"
typography:
  display:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "4.25rem"
    fontWeight: 300
    lineHeight: 1.04
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 500
    letterSpacing: "-0.01em"
  section:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 400
    letterSpacing: "-0.01em"
  body-small:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  prose:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "1.0625rem"
    lineHeight: 1.75
  label:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    letterSpacing: "0.01em"
    fontFeature: "tnum"
rounded:
  sm: "10px"
  md: "12px"
  lg: "14px"
  xl: "16px"
  2xl: "16px"
  full: "9999px"
spacing:
  page-x-sm: "20px"
  page-x-md: "32px"
  page-x-lg: "40px"
  card-sm: "20px"
  card-lg: "28px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.md}"
    height: "36px"
    padding: "8px 16px"
  pill-link:
    backgroundColor: "{colors.card}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.full}"
    padding: "8px 16px"
  pill-link-hover:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
  entry-card:
    backgroundColor: "{colors.card}"
    rounded: "{rounded.xl}"
    padding: "20px 28px"
  nav-bar:
    backgroundColor: "{colors.card}"
    textColor: "{colors.foreground}"
---

# Design System: ASPIRE Lab

<!-- PROVISIONAL: recorded mid-redesign from the code as it stands. Re-run /impeccable document when the redesign settles. -->

## Overview

**Creative North Star: undecided** (to be chosen when the redesign settles).

A cool, quiet surface (pale concrete grey and white cards) carrying one blue signal taken from the lab logo. Smooth sans type, softly rounded shapes and real robot photography do the work; decoration stays minimal. Motion is purposeful and small, with one signature motif: a dashed route whose dashes march like a planner thinking.

The system rejects four looks: startup SaaS (gradients, glowing CTAs, hype), sci-fi neon (dark cyberpunk "AI" clichés), the dated faculty page (plain bulleted university HTML), and sharp formality (hard corners, sharp serif type).

**Key Characteristics:**
- One accent colour, blue, used for links, focus and the ASPIRE initials.
- A single smooth typeface (Figtree) for display and body; display text uses the `font-display` utility.
- Rounded everywhere; no hard corners.
- Full light and dark themes.

## Colors

Cool concrete neutrals with a single logo blue.

### Primary
- **Logo Blue** (#2867a8; dark #86b4e4): links, focus rings, primary buttons, active nav, the ASPIRE initials, selection tint (22% mix).

### Neutral
- **Concrete Paper** (#f6f7f6; dark #14191e): page background.
- **Card White** (#ffffff; dark #1a2026): cards, nav bar, popovers.
- **Slate Ink** (#1e252c; dark #e4e8eb): body text and headings.
- **Weathered Slate** (#5a646d; dark #9aa5af): metadata and secondary text.
- **Hairline** (#dadddb; dark #2b333b): borders and inputs.
- **Blue Wash** (#e6edf5; dark #1e2a37): hover backgrounds; tinted panels use primary at 4% (6% dark).

### Named Rules
**The One Signal Rule.** Blue is the only hue. Anything that is not a link, focus or identity mark stays neutral.

## Typography

**Font:** Figtree (via `next/font`, variable `--font-figtree`), system-ui fallback. Smooth geometric sans, used for everything.

### Hierarchy
- **Display** (300, up to 4.25rem at xl, 1.04, -0.02em): home hero only.
- **Headline** (500, 1.75–3rem, -0.01em; the `font-display` utility): page and section titles, balanced wrapping.
- **Body** (400, 1rem, 1.6): UI and lists; `text-sm` is the most common UI size, and 0.9375rem is the step for list metadata and link rows.
- **Prose** (1.0625rem, 1.75; `.prose-reading`): long-form reading.
- **Label / Meta** (500, 0.8125rem, +0.01em, tabular numerals; `.meta`): dates, status, durations above entries.

## Layout

Centered container to 88rem with side padding of 20px, 32px and 40px (base, sm, lg). Tailwind breakpoints (sm 640, md 768, lg 1024, xl 1280); nav collapses to a mobile menu below md. The home hero fills the viewport under the sticky nav (`100svh` minus 61px mobile / 73px desktop) and splits into a 1.3fr : 1fr grid at lg. Paragraphs use `text-wrap: pretty`, headings `balance`.

## Elevation & Depth

Mostly flat with tonal layering: cards are white on concrete with a hairline border. Shadows are rare and soft.

**Shadow Vocabulary:**
- Nav bar: `shadow-lg` over an 80% card background with `backdrop-blur-xl`.
- shadcn outline controls: `shadow-xs`.

**The Hairline First Rule.** Separate surfaces with a 1px border before reaching for a shadow.

## Shapes

Base radius 12px (`--radius: 0.75rem`), so `rounded-sm` 10px, `rounded-md` 12px, `rounded-lg` 14px, `rounded-xl` 16px. Entry cards use 16px, panels 16px (`rounded-2xl`), pills and avatars full. The home hero photos are cut with diagonal `clip-path` polygons. Photos are cropped, never distorted.

## Components

- **Entry Card** (`.entry-card`): the bounded unit for news, positions, projects and publications. White card, hairline border, 16px radius, 20px padding (28px from sm). Hover turns the border primary at 40%.
- **Inline Link** (`.link`): blue, 1px underline at 40% opacity, offset 0.2em; underline goes solid on hover (150ms).
- **Pill Link**: rounded-full, white with a primary/25 border, icon in blue, no shadow. Hover fills blue (200ms, ease-out-quint `cubic-bezier(0.22,1,0.36,1)`); active presses to 0.97. Reduced motion keeps colour changes only.
- **Buttons** (shadcn): 36px tall, 12px radius, `text-sm` medium; primary is solid blue, hover at 90%. Focus shows a 3px ring at 50%.
- **Navigation**: sticky, translucent white with blur and hairline bottom border; brand wordmark in headline style; links underline when active.
- **Disclosure**: animated expand/collapse (height 0.5s, opacity 0.3s).
- **Route Line** (signature): dashed SVG path whose dash offset marches continuously (1.2s linear loop); still under reduced motion. Also drives the path-planning 404.

## Do's and Don'ts

### Do:
- **Do** keep blue (#2867a8 / #86b4e4) as the only accent.
- **Do** use rounded shapes (12px base) for every container and control.
- **Do** use real lab photography, cropped but never stretched.
- **Do** honour reduced motion: every animation has a still or colour-only fallback.
- **Do** use `.entry-card`, `.meta` and `.link` for list entries rather than one-off styles.

### Don't:
- **Don't** use gradients, glows or SaaS-style marketing CTAs.
- **Don't** use dark neon or cyberpunk "AI" imagery.
- **Don't** fall back to plain bulleted, unstyled faculty-page lists.
- **Don't** use hard corners or sharp serif typefaces.
