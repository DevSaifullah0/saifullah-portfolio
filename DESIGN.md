---
name: Saifullah Portfolio
description: A night cricket match as a portfolio. Dark painted scoreboard plates and chalk lettering under a midnight sky, with amber kept for the live thing.
colors:
  pitch: "#0b1220"
  turf: "#111c33"
  plate: "#070b14"
  plate-2: "#0e1524"
  line: "#232e45"
  line-hi: "#43547a"
  chalk: "#f2efe6"
  chalk-dim: "#b6c0d0"
  chalk-faint: "#8c99b0"
  live: "#f2a93b"
  live-hi: "#ffc05f"
  lamp: "#ffe6a8"
typography:
  display:
    fontFamily: "Big Shoulders, Arial Narrow, sans-serif"
    fontSize: "clamp(2.6rem, 7.4vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "0.004em"
  headline:
    fontFamily: "Big Shoulders, Arial Narrow, sans-serif"
    fontSize: "clamp(2.4rem, 4.6vw, 3.6rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.004em"
  title:
    fontFamily: "Big Shoulders, Arial Narrow, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "0.01em"
  body:
    fontFamily: "Barlow, ui-sans-serif, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Big Shoulders, Arial Narrow, sans-serif"
    fontSize: "1.12rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.07em"
rounded:
  cell: "5px"
  sm: "4px"
  btn: "6px"
  plate: "8px"
  phone: "14px"
  full: "999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "20px"
  lg: "32px"
  xl: "56px"
components:
  button-primary:
    backgroundColor: "{colors.live}"
    textColor: "#120c02"
    typography: "{typography.label}"
    rounded: "{rounded.btn}"
    padding: "0 22px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.live-hi}"
  button-ghost:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.chalk}"
    typography: "{typography.label}"
    rounded: "{rounded.btn}"
    padding: "0 22px"
    height: "48px"
  button-ghost-hover:
    backgroundColor: "{colors.plate-2}"
  plate:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.chalk}"
    rounded: "{rounded.plate}"
  plate-2:
    backgroundColor: "{colors.plate-2}"
    textColor: "{colors.chalk}"
    rounded: "{rounded.plate}"
  flip-cell:
    backgroundColor: "{colors.plate-2}"
    textColor: "{colors.chalk}"
    rounded: "{rounded.cell}"
  chip:
    backgroundColor: "{colors.plate-2}"
    textColor: "{colors.chalk-dim}"
    rounded: "{rounded.sm}"
    padding: "2px 10px"
    height: "28px"
  nav-link:
    textColor: "{colors.chalk-dim}"
    typography: "{typography.label}"
    height: "40px"
  nav-link-active:
    textColor: "{colors.chalk}"
---

# Design System: Saifullah Portfolio

## Overview

**Creative North Star: "Floodlit Scorecard"**

The site is a night cricket match. The page is a ground under a midnight sky and floodlights, faintly striped. Everything that carries information is a dark painted scoreboard plate with chalk lettering and four corner rivets. Projects are read as a scorecard table (Project, Stack, Year, Status, Screens). The owner's portrait is a tilted "Now batting" board on a flat, lighter-navy pitch strip. It is dark only, with no light theme.

The mood is physical, hard-edged and legible: painted numerals, chalk white on near-black navy, flat shadows that sit under plates like a board hung on a wall. There are no glows, no blurred light pools, no gradient text. The one authored motion is the flip-in of plates and flip cells, like a manual scoreboard changing; everything else is a quiet fade or a short rise. Reduced motion collapses all of it.

PRODUCT.md commits the site to being credible to recruiters and clients: real screens, real links, no invented numbers. The system serves that by keeping chrome calm and letting phone screenshots and the portrait carry the colour.

**Key Characteristics:**
- Midnight-navy ground, near-black navy plates, chalk type; three neutrals do almost all the work.
- Amber appears only on the live or active thing, plus one deliberate exception.
- Big Shoulders for painted headlines and numerals, Barlow for reading.
- Plates are the only containers: 8px corners, 1px dark rule, four rivets, a flat dropped shadow.
- Chalk-grey double-stitch seam as a quiet divider; flip cells for the name and the 404.

## Colors

A midnight-navy ground, near-black navy plates, chalk-off-white lettering, and a single amber that means "live".

### Primary
- **Live Amber** (#f2a93b): the live or active thing. Primary action fill (with dark ink #120c02 on top, 9.7:1), active nav underline, the Working app status dot, the Now batting dot, the row marker on hover, selection background (also with dark ink), the footer availability dot, the skip-link fill.
- **Live Amber Hi** (#ffc05f): its lighter pair. Primary hover, link hover, active mobile-menu item, caret, and the single double stitch round the portrait (the deliberate exception).

### Tertiary
- **Lamp Yellow** (#ffe6a8): floodlights only. The six dots on the Now batting plate. It is also the keyboard focus outline colour (2px, 3px offset), so focus reads as a lamp.

### Neutral
- **Midnight Pitch** (#0b1220): page ground, with 112px-wide stripes at 2.2% white on a 224px repeat. Also the theme colour.
- **Lit Turf** (#111c33): the flat strip behind the portrait board, the only place the ground is lifted.
- **Plate Black** (#070b14): primary plates, the header bar, footer, ghost buttons, scrollbar track.
- **Plate Black 2** (#0e1524): secondary plates, flip cells, chips, nested info plates.
- **Plate Rule** (#232e45): 1px plate borders, row dividers, header and footer rules.
- **Plate Rule Hi** (#43547a): ghost button borders, row hover border, seam stitches, scrollbar thumb.
- **Chalk** (#f2efe6): headlines, primary text (17.1:1 on Plate Black).
- **Chalk Dim** (#b6c0d0): body copy, nav links, chip text (10.7:1 on Plate Black).
- **Chalk Faint** (#8c99b0): column heads, captions, metadata (6.8:1 on Plate Black).

### Named Rules
**The Live Thing Rule.** Amber marks what is live, active or primary: the current tab, a working app, the Now batting dot, the main action. It is never decoration, never a heading colour, never a large fill.
**The Lamps Only Rule.** Lamp yellow is for the six floodlight dots and the focus outline. It is the pale tint beside amber, so keep it to those two jobs.
**The One Amber Stitch Rule.** The double amber stitch round the portrait is the single permitted amber decoration. Other seams are chalk-grey.

## Typography

**Display Font:** Big Shoulders (700/800/900, with Arial Narrow fallback), loaded through next/font as `--font-big-shoulders`.
**Body Font:** Barlow (400/500/600/700, with system sans fallback), loaded as `--font-barlow`.

**Character:** Big Shoulders is a condensed painted-board face; set uppercase it reads like scoreboard lettering. Barlow is a sturdy DIN-like sans that stays quiet beneath it.

### Hierarchy
- **Display** (800, clamp(2.6rem, 7.4vw, 6rem), 0.98): page titles through PageHeader; the second line drops to Chalk Dim.
- **Headline** (800, clamp(2.4rem, 4.6vw, 3.6rem), 1): project titles in scorecard rows. All h1 to h3 are uppercase Big Shoulders at 800 by base style.
- **Title** (800, about 1.5rem to 2.25rem, 1 to 1.1): plate sub-heads, status text, specialization values, the "Saifullah" lower-third (900, 2.25rem).
- **Body** (400, 17px, 1.6): reading text; lead paragraphs step to 1.125 to 1.25rem at 1.75 to 2.25 line height. Keep paragraphs to about 34 to 42rem. Tabular numerals on years and counts.
- **Label** (800, 1.05 to 1.12rem, 0.07 to 0.14em, uppercase, Big Shoulders): buttons, nav links, scorecard column heads (Chalk Faint, 0.14em).

### Named Rules
**The Painted Numerals Rule.** Years, counts and scores are Big Shoulders at 800 to 900 with tabular numerals. Numbers read like a scoreboard, never like body text.
**The Lettering Rule.** Display and labels are always uppercase Big Shoulders; running text is always Barlow in sentence case. Do not cross them.

## Layout

A single 7xl container (80rem) with 20px side padding, 32px from the sm breakpoint. The home hero is a 12-column grid: 7 columns for the scoreboard (name cells, role, intro, three actions, stack chips) and 5 for the portrait board. Sections breathe with 64 to 96px of vertical space; the footer begins 96px below content.

The scorecard is one plate with a header row that exists only from lg: columns are Project (1.5fr), Stack (1.1fr), Year (4.5rem), Status (8.5rem), plus a 25rem Screens column of three phone thumbnails. Below lg each row stacks, and the Year and Status labels appear inline. Rows are separated by 1px rules, not gaps.

The header is a sticky 68px plate bar. On mobile (below lg) the nav collapses to a full-height scoreboard list with 64px rows. Interactive targets are at least 40 to 48px. Spacing follows a loose 4/8 rhythm with generous 24 to 56px gaps between groups.

## Elevation & Depth

Depth is physical and flat: plates sit on the ground with a hard-edged dropped shadow and a 1px top highlight, like a painted board on a wall. There is no blur glow and no tonal gradient. Hover states change border colour or fade a marker in, not lift.

### Shadow Vocabulary
- **Plate** (`box-shadow: 0 20px 32px -18px rgba(0,0,0,.8), inset 0 1px 0 rgba(255,255,255,.05)`): every plate.
- **Primary action** (`0 10px 18px -10px rgba(0,0,0,.8)`): the amber button.
- **Phone** (`0 14px 22px -12px rgba(0,0,0,.85)`): screenshot thumbnails.
- **Flip cell** (`inset 0 -2px 0 rgba(0,0,0,.5)`) plus a 2px black centre hinge line at 75% opacity.

### Named Rules
**The Painted Board Rule.** Depth comes from a dropped shadow under a solid plate. Never add coloured glows, blur halos, backdrop blur or gradient fills.

## Shapes

Hard and slightly softened: plates 8px, buttons 6px, flip cells 5px, chips and focus corners 4px, phone thumbnails 14px with a 3px navy-black bezel (#161c2a). Pills (999px) are used only for the scrollbar thumb. Status dots are 10px circles. The portrait board is rotated -2.5deg (-3.2deg on lg), the only tilted element. Every plate carries four 2.2px rivets (#44506b) inset 7px. The seam is two rows of 12px dashes with 8px gaps, 2px thick, in Plate Rule Hi; it divides once under each page header and once at the top of the footer.

## Components

### Buttons
- **Shape:** 6px corner, 48px tall (40 to 44px in the nav and row actions), 22px side padding.
- **Primary:** Live Amber fill and border, dark ink (#120c02) Big Shoulders label, 0.07em uppercase tracking. Used for the one main action per view (Explore Projects, Resume in the nav).
- **Hover / Focus:** hover shifts fill and border to Live Amber Hi over 0.2s with an ease-out-expo curve; active nudges down 1px; focus is the lamp-yellow 2px outline.
- **Ghost:** Plate Black fill, chalk label, Plate Rule Hi border that turns chalk on hover. Used for every secondary action, including GitHub, Demo video and Download APK on rows (with a small drawn icon that nudges up-right on hover).

### Chips
Plate Black 2 fill, 1px Plate Rule border, Chalk Dim 0.82rem semibold text, 4px corner, 28px tall. Used for stack technologies. They are not interactive.

### Cards / Containers
The plate is the only container. Corner 8px, Plate Black, 1px Plate Rule, rivets, plate shadow, 20 to 32px padding. Nested info plates use Plate Black 2. Do not use unframed cards or glass.

### Navigation
A sticky Plate Black bar with a bottom 1px rule. Brand: a chalk dot, the name in Big Shoulders 1.7rem, and a hidden-until-xl role caption. Tabs are Big Shoulders uppercase 1.05rem in Chalk Dim; hover and the current page turn chalk and draw a 3px Live Amber underline from the left. GitHub and LinkedIn are quiet text links with icons; Resume is the primary button. On mobile the active item turns Live Amber Hi with an amber dot.

### Scorecard
The signature component: a rivetted plate holding a header row and one article per project. The whole row is a link through the title; hovering or focusing it fades in a 4px Live Amber marker on the left edge and lifts the border to Plate Rule Hi. The Working app status carries an amber dot; other statuses are text only (Chalk Dim). Three phone thumbnails sit at the right.

### Flip Cell and Flip-in
One letter or digit on a Plate Black 2 tile with a centre hinge line, used for the name (SAIFULLAH) and the 404. Plates and cells enter with a 0.8s rotateX flip from the top edge, staggered by 70ms per cell. Page content uses a 0.7s 12px rise and route changes a 0.25s fade.

### Portrait Board
A rotated plate: "Now batting" with an amber dot at left and six lamp-yellow dots at right, the portrait in a 4:5.4 frame held by a double dashed Live Amber Hi stitch (2px, inset 10px and 17px), a lower-third name plate, all on a flat Lit Turf strip (a lighter navy band) with chalk-faint top and bottom rules.

### Icons
One drawn family: 24px grid, 1.6 stroke, round caps and joins, currentColor; brand marks are filled. No glyph or emoji icons.

## Do's and Don'ts

### Do:
- **Do** put information on Plate Black plates with Plate Rule borders, 8px corners and rivets.
- **Do** use Live Amber only for the live or active thing: the current tab, a working app, Now batting, the primary action.
- **Do** set headlines, labels and numerals in uppercase Big Shoulders and reading text in Barlow.
- **Do** keep the page stripe faint (2.2% white, 112px bands) and the ground Midnight Pitch.
- **Do** use the chalk-grey seam once under a page header and in the footer.
- **Do** respect `prefers-reduced-motion`; the flip-in is the only authored moment.
- **Do** keep targets at 40px or more and use the lamp-yellow focus outline.

### Don't:
- **Don't** add glows, blur halos, neon, gradient text or backdrop blur.
- **Don't** use amber for headings, large fills or decoration other than the portrait stitch.
- **Don't** use lamp yellow for anything but floodlight dots and focus.
- **Don't** add a light theme or a second accent hue.
- **Don't** replace the drawn icon family with glyphs or emoji.
- **Don't** introduce another radius family or pill buttons.
