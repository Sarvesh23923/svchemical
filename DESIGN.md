---
name: Shri Vignesh Chemical
description: Construction chemicals manufacturer, presented as a QC trial bench.
colors:
  ink: "#0b2a4a"
  ink-soft: "#34506d"
  ground: "#eef4f3"
  paper: "#fbfdfc"
  teal: "#12998a"
  teal-deep: "#0b6f65"
  teal-light: "#3bb5a5"
  teal-mist: "#cfe9e4"
  band-text: "#b9d6d1"
  bench-lip: "#1b4268"
  bench-lip-deep: "#133758"
  bench-floor: "#082442"
  pce: "#e2c35a"
  pce-shine: "#f3e3a2"
  grout: "#a3aeaa"
  grout-deep: "#8a9692"
typography:
  display:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.3rem, min(1rem + 3vw, 6.8svh), 3.75rem)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  figure:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.9rem, 1.6rem + 2.2vw, 3.9rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 400
    lineHeight: 1.625
    letterSpacing: "normal"
  small:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "normal"
  scale:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "10px"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.02em"
  wordmark:
    fontFamily: "Montserrat, Archivo, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.01em"
rounded:
  tag: "3px"
  pill: "9999px"
spacing:
  gutter-mobile: "20px"
  gutter-tablet: "32px"
  gutter-desktop: "48px"
  column-gap: "40px"
  content-max: "1440px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "0 24px 0 20px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.teal-deep}"
  button-outline:
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "44px"
  sample-tag:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tag}"
    padding: "24px"
  grade-switch-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "8px 14px"
  bench-tab:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.band-text}"
    height: "84px"
---

# Design System: Shri Vignesh Chemical

## Overview

**Creative North Star: "The Trial Bench"**

The site is a quality-control lab bench. Each product line stands on a navy epoxy bench top as its own sample, drawn in navy technical line art and filled to the brochure's real figures. The page is a working lab, not a brochure laid flat: visitors pick a sample, it lights up and fills, and its tag reads out the numbers.

The ground is a cool, pale lab wall: a soft daylight wash from the upper right, a faint drawing-sheet grid behind the bench, and a pale glow cast by whichever sample is lit. All type is navy ink. Colour belongs to materials: pale-yellow PCE, teal coatings and resin, stone-grey grout. Nothing decorative competes with them.

**Key Characteristics:**
- Navy line art at one stroke weight, with hatched concrete sections in the style of an engineering drawing
- Colour confined to sample materials; text stays achromatic navy
- Real figures from the brochure, stepped like a mechanical counter
- A full-bleed navy bench band that anchors the first viewport and carries navigation between samples

## Colors

### Primary
- **Bench Navy** (`ink`, #0b2a4a): all type, line art at full strength, the bench band, the primary button.
- **Lab Teal** (`teal`, #12998a): material colour only (coating membrane, anchor resin). Not for text on the light ground.

### Secondary
- **Deep Teal** (`teal-deep`, #0b6f65): the only teal allowed for text, focus rings and the primary button's hover.
- **Light Teal** (`teal-light`, #3bb5a5): water beads, the active tab bar, the logo's liquid highlights.

### Tertiary (materials)
- **PCE Yellow** (`pce`, #e2c35a) with `pce-shine` (#f3e3a2): liquid admixture, as supplied.
- **Grout Stone** (`grout`, #a3aeaa) with `grout-deep` (#8a9692): cementitious grout.

### Neutral
- **Lab Ground** (`ground`, #eef4f3): the page field. Cool, never cream.
- **Tag Paper** (`paper`, #fbfdfc): the sample tag and light text on navy.
- **Ink Soft** (`ink-soft`, #34506d): secondary text on light grounds.
- **Band Text** (`band-text`, #b9d6d1): secondary text on the navy band.

### Named Rules
**The Light Wall Rule.** The hero backdrop is built from light only: the daylight wash (`.hero-daylight`), the 24/120px teal grid at 5%/10% masked toward the bench (`.hero-grid`), and the lit sample's glow (`.bench-glow`, a pale tint of its material). No dark tones, and nothing that competes with the headline.

**The Material Rule.** Saturated colour appears only as a material inside a sample. Headlines, links and labels stay navy.

**The Lit Sample Rule.** Only the active sample is at full colour. The others rest as finished objects: navy line work at 62%, tinted glass with a white highlight, and their real materials muted to roughly 40% over paper. They never rest as grey ghosts.

## Typography

**Display and body font:** Archivo (variable, with the `wdth` axis)
**Measurement font:** Geist Mono, for graduation numerals only
**Wordmark:** Montserrat 600/700, for the logo only

### Hierarchy
- **Display** (800, fluid up to 3.75rem, line-height 0.98, tracking -0.035em, `font-stretch: 108%`): the hero headline, balanced.
- **Figure** (800, up to 3.9rem, tracking -0.04em, `font-stretch: 110%`, tabular): stepped sample figures.
- **Title** (600, 1.05rem): sample names.
- **Body** (400, 1.075–1.15rem, line-height 1.625, max 34rem).
- **Small** (0.8–0.95rem): captions, detail labels, band copy.

### Named Rules
**The Measurement Rule.** Monospace is used only for measurement: graduation numerals on glassware. It never dresses up prose.

## Layout

- Content max width is 1440px (1664px from `3xl`, 1800px), with a 12-column grid from `lg` (990px). Column gaps are 32px, then 40px from `xl`. Gutters are 20px, 32px, 40px and 48px. Below `lg` the hero stacks.
- The first viewport divides into copy (5 columns) and the bench (7 columns). The bench band below spans the full width and repeats the grid, so the four tabs sit exactly under the four bench stations.
- The bench is one SVG on a 720×540 viewBox with four 180-unit stations. Below `xl` it crops from the top (`xMidYMax slice`, aspect 720/370) and keeps the bottom edge on the bench.
- The headline scales with both width and viewport height, so the bench and band stay in the first viewport at 1280×720.
- Below `lg` the order is copy, then bench, then tabs, then tag (`display: contents` with `order`).

## Elevation & Depth

The page is flat, with one exception: the sample tag floats like a paper label above the bench.

### Shadow Vocabulary
- **Tag lift** (`0 22px 44px -28px rgb(11 42 74 / 0.45)`): the sample tag only.
- **Button lift** (`0 12px 24px -14px rgb(11 42 74 / 0.7)`): the primary call button only.

## Shapes

- Paper labels have barely rounded corners (3px). Controls are full pills.
- Glassware has 5px corner radii; concrete is square-edged, hatched at 45° in 16% ink.
- Hexagons appear only where the brand already has them: the logo.

## Components

### Buttons
- **Primary (Call):** navy pill, 52px tall, paper text with a phone icon. On hover it turns deep teal and lifts 1px.
- **Outline (header Call):** 44px pill with a 25% navy border; on hover the border goes full navy and the fill turns paper.
- **Text link (Request a data sheet):** navy, semibold, underlined at 30% that turns solid on hover, with an arrow that moves 4px.

### Sample tag (signature)
A paper label with a 15% navy border, 3px radius and the tag-lift shadow. It holds the name, a stepped figure with its unit and caption, the summary, an optional grade switch and a two-column detail list. From `md` everything sits on one shared grid. The name spans the top. The figure and caption (left) share a top edge with the summary and grade switch (right). Below a hairline, the detail list uses `subgrid` so each detail starts on the same line as the column above it. From `lg` the bench column fills the height under the header: the tag pins 24–28px below the header and the bench fills the rest (48.6–75cqw, so it never crops sideways). From `lg` to `xl` the tag sits in flow above the bench, and the tab scopes hide to keep each tab on one line. From `xl` it floats over the bench. On screens 800px tall or less (from `lg`) its padding and gaps tighten. The tour button sits top-right: a 32px hairline disc in a 44px hit area. Its icon shows the visitor's choice (pause or play), never the hover hold. While the tour runs, a deep-teal ring fills over the 7s interval and restarts with each sample. A mouse hover over the bench freezes the countdown and the ring together, and they resume where they stopped. Pressing play overrides the hover hold.

### Grade switch
A segmented control on the lab ground: native radios inside a pill track. The selected grade is a navy pill with paper text, and focus shows a deep-teal outline.

### Bench band and tabs
A full-bleed navy band with a lighter 6px front lip and a 1px highlight (`.bench-top`), so it reads as an epoxy bench top. Each tab carries its label and a one-line scope from the brochure (hidden on phones). The tabs form a 4-column `tablist` and move with the arrow keys and Home/End. The active tab has paper text and a 3px light-teal bar along its top edge that grows from the left. Inactive tabs use band text.

### Trial bench (signature)
SVG stations: graduated cylinder (PCE), coated hatched specimen (waterproofing), flow cone over a beaker (grouts), and a two-part cartridge over a drilled block (anchors). Picking a station plays its enter timeline from empty to full; the PCE meniscus moves to the selected grade's figure.

### Navigation
Header: logo (mark plus Montserrat wordmark) on the left, email link (from `md`) and outline Call button on the right.

## Do's and Don'ts

### Do:
- **Do** take every figure from the brochure or the owner; label anything illustrative.
- **Do** keep text navy and give colour to materials.
- **Do** draw new illustrations as navy line art at a 2.25 stroke on the 720-unit grid, with hatched sections for concrete.
- **Do** move figures by stepping whole digits with one overshoot (`back.out`), never by crossfading.
- **Do** give every animation a reduced-motion final state, and keep content readable without JS (`html.js` reveal guard).

### Don't:
- **Don't** use hexagon or molecule patterns as background decoration; the hexagon belongs to the logo.
- **Don't** add eyebrows or kickers above headings, or gradient text.
- **Don't** use teal for body text on the light ground (it fails contrast); use `teal-deep`.
- **Don't** add background illustrations (buildings, cranes, site scenes) behind the bench; the bench is the only illustration in the hero.
- **Don't** use stock construction photos; when photography arrives, it shows the company's own plant or sites.
- **Don't** use a dark navy full-page hero; navy is the bench, not the sky.
