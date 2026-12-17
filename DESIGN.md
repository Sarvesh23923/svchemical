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
- The first viewport divides into copy (5 columns) and the bench (7 columns). The tabs hang directly under the bench drawing, so they sit under the four stations at any bench size. The navy band behind them spans the full width.
- The bench is one SVG drawn on a 720×540 canvas with four 180-unit stations, shown through a 2:1 window (`0 180 720 360`) that drops the empty air above the cylinder spout. The window is as wide as its stage allows by width or by height (`min(100cqw, 200cqh)`). On short screens the bench shrinks; it never pushes the page into a scroll or slips under the tag.
- The headline scales with both width and viewport height. Windows 760px tall or less (`short`) tighten the header (64px), band (72px) and copy spacing. Windows 600px tall or less (`shorter`) also drop the tag summary. The hero fits without scrolling from about 520px tall. The page clips horizontal overflow (`overflow-x: clip`).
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
A paper label with a 15% navy border, 3px radius and the tag-lift shadow. It holds the name, a stepped figure with its unit and caption, the summary, an optional grade switch and a two-column detail list. From `md` everything sits on one shared grid. The name spans the top. The figure and caption (left) share a top edge with the summary and grade switch (right). Below a hairline, the detail list uses `subgrid` so each detail starts on the same line as the column above it. From `lg` the tag sits at the top of the bench column (max 44rem, centered), in flow above the bench, so it can never cover a sample. Tab scope lines show only when the bench is at least 44rem wide. On screens 800px tall or less (from `lg`) its padding and gaps tighten. The tour button sits top-right: a 32px hairline disc in a 44px hit area. Its icon shows the visitor's choice (pause or play), never the hover hold. While the tour runs, a deep-teal ring fills over the 7s interval and restarts with each sample. A mouse hover over the bench freezes the countdown and the ring together, and they resume where they stopped. Pressing play overrides the hover hold.

### Grade switch
A segmented control on the lab ground: native radios inside a pill track. The selected grade is a navy pill with paper text, and focus shows a deep-teal outline.

### Bench band and tabs
A full-bleed navy band with a lighter 6px front lip and a 1px highlight (`.bench-top`), so it reads as an epoxy bench top. Each tab carries its label and a one-line scope from the brochure (hidden on phones). The tabs form a 4-column `tablist` and move with the arrow keys and Home/End. The active tab has paper text and a 3px light-teal bar along its top edge that grows from the left. Inactive tabs use band text.

### Trial bench (signature)
SVG stations: graduated cylinder (PCE), coated hatched specimen (waterproofing), flow cone over a beaker (grouts), and a two-part cartridge over a drilled block (anchors). Picking a station plays its enter timeline from empty to full; the PCE meniscus moves to the selected grade's figure.

### Navigation
Header (`components/layout/SiteHeader.tsx`, rendered by the root layout) is fixed to the top at `--header-h` (5rem; 4rem from `lg` on windows 760px tall or less). Pages pad by `--header-h` and the hero subtracts it. Links come from `content/site.ts`, following the website sitemap.
- **Bar:** clear over the page's own backdrop. Once the page scrolls, it turns into a 93% paper bar with a 12px backdrop blur, a hairline and a soft drop shadow. With the menu open it is solid paper.
- **Desktop (`lg`+):** logo left, links centered (About, Products, Technical Support, Contact), outline Call button right. The button shows the number from `xl` and "Call" at `lg`. The current section carries the bench-tab marker: a 2px teal bar under the link that grows a quarter on hover (`aria-current="page"`).
- **Products drawer:** a disclosure button, not an ARIA menu. Hover opens it after 90ms and leaves after 160ms; click, Enter and Space toggle it; Escape or clicking away closes it and returns focus. The drawer is a paper tray in the sample-tag style: three product lines, each a small drawing of its bench sample standing on a 2px navy lip, with the name and a brochure line. A footer holds "All products" and "Every grade ships with a technical data sheet."
- **Below `lg`:** Call pill plus a two-bar menu button that crosses into a close mark. The sheet wipes down under the header (clip-path) and its rows settle in order. It holds large links, the three product lines with their drawings, then a full-width Call button and the email. While open, `#main` is inert, the page does not scroll and Escape closes it. Widening past `lg` closes it.
- A "Skip to content" link (to `#main`) appears on first Tab. `scroll-padding-top` keeps anchors and focus clear of the fixed bar.

### Product range (home, after the hero)
`components/home/ProductLines.tsx`, `BuildingSection.tsx` and `MaterialChip.tsx`, with content in `content/productLines.ts`. Each line's places come from the brochure's own usage lists. The section deliberately does not reuse the bench: it is a building cut from basement to roof, after the brochure's "from mixing concrete to sealing the roof".
- **Presentation: a drawing sheet.** The section reads as a sheet off the drawing board, with a material key beside it.
  - **Header:** a wide split ruled off with a hairline. The h2 (up to 4.25rem) takes 7 of 12 columns and the intro takes the other 5, aligned to the h2's last line.
  - **Layout:** from `lg`, the material key (5 columns) runs down the left: the three lines, then Technical support under a double rule, then "Browse the full range". The sheet (7 columns) rides on the right in a sticky box as tall as the viewport below the header, capped at the key column's height (`max-h-full`), and is centred in it (`justify-content: safe center`, so a sheet taller than the window aligns to the top instead). Below `lg` the sheet follows the header, and on phones it runs edge to edge with no side borders.
  - **Sheet (`.sheet`):** ground fill, 16% ink border, 3px radius, and a soft low shadow (`0 30px 60px -44px`). The drawing field carries a faint 24/120px teal drafting grid, faded toward the edges on its own layer (`.sheet-field::before`), with L-shaped registration marks at its four corners (`.sheet-mark`).
  - **Title block:** a ruled strip along the sheet's foot. The Key cell holds the legend buttons on one row from `lg`, with short names ("PCE", "Waterproofing", "Grouts & anchors"). The full names stay in the live line on phones. A second cell, divided by a hairline, gives Drawing: "Typical section" and Scale: "Not to scale". Cell labels are 0.625rem uppercase at 0.12em tracking (`.sheet-label`). This is the only small uppercase in the section, and it is never used as a heading eyebrow.
- **Drawing:** a typical building section drawn as an architect would, not as an illustration.
  - **Linework and hatching:** outlines are 1.1px non-scaling ink. Concrete is hatched with aggregate (dots and small triangles), and the soil is hatched and fades out with depth.
  - **Annotation:** dashed level datums with ▽ marks and small uppercase level names run down the left. Callouts are plain text on the panel colour, with hairline leaders and small filled markers.
  - **Colour, on the materials only:** PCE is a 30% amber wash over all the concrete. Waterproofing is a 2.25 teal line for the terrace membrane, the wet-room coat and the basement tanking, plus the tank lining. Grouts & Anchors is `ink-soft` for the grout beds and resin anchors.
  - **Small screens:** callouts and level names are hidden below `md`, where the place lists in the product list carry the same information.
- **Material key (`MaterialChip`):** each line is marked by a small section detail on a 40-unit canvas, drawn like the building itself: hatched concrete with 1px non-scaling outlines, and the line's material in its colour. PCE is a slab with the amber wash. Waterproofing is a wall wrapped in the teal membrane. Grouts & anchors is a base plate on a grout bed, held by two anchors. Technical support is a data sheet in line art. The same chips (24px) mark the legend buttons, and larger ones (48 to 56px) sit beside each line's name.
- **Places:** each line's places are listed beside a 7px dot in the line's colour, the same marker the drawing uses at each callout. The list wraps cleanly and never starts a row with a separator.
- **Interaction:** each line's swatch matches the drawing.
  - **Preview:** pointing at a line in the list (mouse only) or focusing its link previews it.
  - **Legend toggles:** the legend buttons hold a selection (`aria-pressed`, tap again to clear), and this is how touch gets there. The preview wins while it lasts.
  - **Dimming:** the shown line sets `data-active` on the drawing. Every other zone and callout fades to 14% and the other legend buttons to 50%.
  - **List highlight:** the shown line's row takes a ground fill with a 7% ink hairline, and its chip lifts 2px and scales to 1.04.
  - **Below `md`:** a live line under the title block reads "Tap a material in the key to see where it goes", then the picked line's places.
- **Framing:** the viewBox (-2, 30, 720 × 465) is fitted to the drawing plus its annotation, so it sits centred in its panel. Below `md`, where the annotation is hidden, the frame narrows to 600:465 with `preserveAspectRatio="xMidYMid slice"`. That crops the empty side margins so the building draws about 20% larger.
- **Motion:** one moment. The colour layer wipes up from the foundation (a clipPath rect) as the drawing enters, then the markers and labels fade in. Text is never hidden, and nothing moves under reduced motion.

### Why choose us (home, after the product range)
`components/home/WhyChooseUs.tsx` and `ReasonArt.tsx`, with content in `content/whyUs.ts`, all from brochure pages 2 and 7. It deliberately does not repeat the drawing-sheet device of the section above.
- **Ground:** the section sits on `ground` with a 8% ink hairline on top, so the home page alternates: hero (ground wash, ending in the navy bench band), product range on paper, Why choose us on ground, How we work on paper (its navy stage card is the one dark mass in the section).
- **Heading:** centred over the bento. "Why choose us" sits on one line (up to 5.5rem, line-height 0.92, `font-stretch: 112%`), with the brochure line "A dependable partner for the chemistry behind your concrete." under it in `ink-soft` and an "About us" text link.
- **Bento:** full width, in two rows of alternating width on a 12-column grid: 7/5, then 5/7. Gaps are 12–16px and radii 10px. Each tile has its own pairing from the brand and material palette (`TILE_THEMES`), so no two look alike. The pairing is the tile's fill plus its corner panel's fill, which is also its hover flood:
  - **Complete range:** navy, with a `pce-shine` panel.
  - **Tailored solutions:** `pce-shine`, with a `teal-deep` panel.
  - **Technical guidance:** `teal-mist`, with a navy panel.
  - **Flexible supply:** `teal-deep`, with a `teal-mist` panel.
  - **Dark tiles** (navy, `teal-deep`) show the faint band grid. A drawing on a dark panel is inverted (`.reason-art.on-dark`).
  - **Every tile is laid out the same way:** the name, the figure (800, up to 5rem, tabular, never wrapping) and what it counts at the top, and the brochure line at the foot (at most 56% wide).
  - **The figures** are ones the brochure itself prints, never invented stats: "4 / product lines, one supplier", "8 / PCE grades, blended to order", "TDS / with every product", "225 kg / drums, or by tanker".
  - **Corner panel (signature):** bottom-right, a quarter-round panel (`rounded-tl-[7.5rem]`, 52% × 40% of the tile, max 17rem) in the tile's paired colour holds the reason's drawing. It is never paper: a white panel reads as a hole cut in the card.
  - **Hover (mouse only, `hover: hover`):** the tile flips its tone.
    - **The flood:** the corner panel's colour floods out from the bottom-right corner over the whole tile (`.tile-flood`, a `clip-path` circle, 750ms expo-out). The old fill steps out once it is covered, so no colour fringes the corners.
    - **The figure rolls:** each character is an odometer reel (`.roll-cell` / `.roll-reel`). On hover every reel rolls through three neighbours of its class (digits, capitals or small letters, counting down) and lands back on its own character, 70ms apart, with a small overshoot. A screen reader reads the plain value.
    - **Text:** after a 100ms delay it swaps to the flood's tones. The figure swaps clearly: `teal-light` to navy on a navy tile, navy to `teal-light` on a mist tile.
    - **Shape:** the tile lifts 4px with a soft shadow.
    - **The drawing:** it grows 12% from its corner and acts out its reason. The PCE fills the cylinder, the three controls retune, the dose drops into the beaker and its level rises. For supply, the drum and bag lift in turn as they are loaded, the tank fills from a quarter to full, and the tanker rolls on with its spoked wheels turning.
    - **Reduced motion:** the swap is instant.
  - **No seam:** the tile's fill is its own layer with the bottom-right corner clipped away (`.tile-fill`), and the panel overhangs by 1px. Only the panel meets the rounded edge.
  - **Below `md`:** the tiles stack full width, reordered (range, tailored, supply, guidance) so the tones still alternate.
- **Reason drawings (`ReasonArt`):** line drawings on a 160×88 canvas in the building section's style: 1.25px non-scaling navy outlines, hatched concrete, colour on the materials only. One per tile.
- **Motion:** the bento's tiles settle upward in a short stagger (position only, nothing hidden).

### How we work (home, after Why choose us)
`components/home/HowWeWork.tsx` and `StepArt.tsx`, with the steps (and what each covers) in `content/whyUs.ts`, from brochure page 7.
- **Ground:** `paper` with an 8% ink hairline on top. The rail is light (ink-soft names, paper dots with an ink ring, PCE-tinted dots for reached steps, a solid ink dot for the selected one). The navy stage card carries the faint `.band-grid` drafting grid, so it is the only dark surface in the section.
- **Heading:** centred, like Why choose us. "How we work" (up to 4.5rem, ink), with the brochure line "The best value comes from chemistry that works perfectly on site." in `ink-soft` under it.
- **Rail and stage:** from `lg`, the rail takes 4 of 12 columns and the stage takes 8.
  - **The rail:** a tablist of the four steps in process order (arrow keys, Home, End). Each entry is a 44px numbered disc, then the step name (1.375rem) and what it covers on one line.
  - **The rail's line:** the discs sit on a 4px line (10% `ink`) that PCE fills down to the chosen step (`.work-flow`, `--fill`, 700ms expo-out). Reached discs take a PCE ring on a pale PCE tint, and the chosen disc is solid `ink` with paper numerals and a soft shadow.
  - **Unchosen steps** are quieter (`ink-soft` names), never dimmed out.
  - **On phones:** the rail runs across the top as four numbered tabs, with the line between them.
- **The stage (`.work-stage`):** a lighter navy panel (14px radius, inner highlight, deep shadow) showing only the chosen step.
  - **Left side:** a large `teal-light` numeral ("02 / 04"), the step name (up to 2.375rem), the brochure line, and what it covers as a list with amber markers.
  - **Its own controls:** at its foot, previous and next arrows (48px hairline discs that fill `teal-light` on hover, disabled at either end), with "Next: Recommend" beside them.
  - **Right side:** the step's drawing sits in a large `teal-mist` panel curved at its top-left, echoing the bento's corner panels.
  - **Changing step:** the stage settles in (fade and 12px rise) and the drawing rises from the corner.
- **Under reduced motion:** the same stepping, with no transitions.

### Contact call-to-action (home close, after How we work)

- **Ground:** `ground` with an 8% ink hairline on top, like Why choose us, so it alternates with How we work on paper.
- **Headline:** the brochure's last line, "Let's build something that lasts." (up to 5.75rem, ink). A PCE bead (`.cta-bead`) is drawn under "lasts." once, on entry. Under it, one line built from the How we work steps, in `ink-soft`.
- **Actions:** an ink "Call" pill (hover `teal-deep`), as in the hero, and an underlined "Send an enquiry" link to /contact.
- **Ask us about:** under a hairline, a row of paper pills for the three product lines, each with its material key chip, opening an email with the subject "Enquiry: <line>". On hover a pill lifts 2px, takes a teal-deep ring and its chip well turns teal-mist.
- **Field:** a faint teal drafting grid (`.cta-field`) fades out from behind the sheet.
- **Contact sheet:** a paper card (`.cta-sheet`, 10px radius, ink hairline ring, soft navy shadow) inside ink corner marks. It opens with a schematic location plan (`.cta-plan`): the main road with its dashed centre line and label, a side lane, neighbouring plots in faint outline, our plot in PCE hatch with a teal-deep pin, and a north point, on a pale teal-mist grid. It is labelled "Location plan" and "Not to scale", and never claims real geography. Below it: the supplier name and city, then the rows Call, Email, Visit (opens Google Maps in a new tab) and Data sheet. On hover a row floods teal-mist from the left and its icon ring fills ink. The road is filled in pale grout, and the plot carries its door number (6/528K) on a leader line. The pin sends out a slow ripple, quickened when Visit is pointed at. Keyboard focus gets an inset teal-deep outline.
- **Motion:** one entry timeline: copy and rows rise (position only), then the bead and the plan's road draw and the pin drops in. Under reduced motion everything is shown and still.

### Site footer (every page)

- **Idea:** the footer stands on a waterproofing membrane over the ground, the page's foundation.
- **Band:** the hero's navy `.bench-top` band with `.band-grid`. On the home page it follows the contact section on `ground`.
- **Brand column (5 of 12):** the logo with `tone="dark"` (lines and wordmark in paper, "CHEMICAL" in `teal-light`, through the `--logo-line` variable), the brochure line "Admixtures, waterproofing, grouts and anchors from a single supplier…" in `band-text`, and an underlined phone link.
- **Sitemap (7 of 12):** three columns, each headed by a `.sheet-label`: Products (the three lines and All products), Company (the header's links) and Get in touch (phone, email, the address linking to Google Maps). Links are `band-text`, turning paper on hover.
- **Ground:** a 3px `teal-light` membrane line, then a darker navy strip with a faint soil hatch (`.foot-ground`). It holds the copyright (a `"use cache"` year) with "Made in Coimbatore, India", the legal links, and a "Back to top" pill whose arrow ring fills `teal-light` on hover.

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
