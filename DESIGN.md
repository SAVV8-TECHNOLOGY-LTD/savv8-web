---
name: Savv8
description: Websites for independent local businesses, built and kept up to date for one monthly fee.
colors:
  malachite: "#1CE783"
  malachite-hover: "#3DF095"
  malachite-deep: "#0B7A45"
  malachite-tint: "#E3FBEE"
  lime: "#C3FF61"
  lime-tint: "#F1FFD9"
  pine: "#0B2A1F"
  pine-raised: "#12392B"
  pine-hover: "#174634"
  pine-line: "#2A4A3D"
  pine-soft: "#B9CEC3"
  ink: "#040405"
  ink-raised: "#121314"
  stone: "#4A524D"
  paper: "#F3F5EF"
  white: "#FFFFFF"
  hairline: "#DADFD8"
  alert-tint: "#FBE4E1"
  alert: "#8A1F14"
typography:
  display:
    fontFamily: "Familjen Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 1.6rem + 4.9vw, 5.6rem)"
    fontWeight: 500
    lineHeight: 0.96
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Familjen Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.15rem, 1.5rem + 2.6vw, 3.6rem)"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Familjen Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 1.25rem + 0.9vw, 2rem)"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  title-small:
    fontFamily: "Familjen Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "-0.01em"
  numeral:
    fontFamily: "Familjen Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.045em"
    fontFeature: "\"tnum\""
  lede:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.43
  button:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1.4
rounded:
  field: "12px"
  bubble: "16px"
  tile: "20px"
  float: "22px"
  card: "24px"
  frame: "28px"
  panel: "32px"
  device: "44px"
  pill: "9999px"
spacing:
  gutter: "20px"
  gutter-wide: "32px"
  container: "1240px"
  section: "96px"
  section-wide: "128px"
  card-pad: "28px"
  card-pad-wide: "32px"
components:
  button-primary:
    backgroundColor: "{colors.malachite}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "6px 6px 6px 24px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.malachite-hover}"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "6px 6px 6px 24px"
    height: "52px"
  button-ink-hover:
    backgroundColor: "{colors.pine}"
  button-light:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "6px 6px 6px 24px"
    height: "52px"
  button-light-hover:
    backgroundColor: "{colors.lime}"
  button-outline:
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "6px 6px 6px 24px"
    height: "52px"
  button-arrow-chip:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.malachite}"
    rounded: "{rounded.pill}"
    size: "40px"
  input-field:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.field}"
    height: "48px"
  input-field-focus:
    backgroundColor: "{colors.white}"
  change-request-card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.float}"
    padding: "20px"
  status-chip-live:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "4px 10px"
  status-chip-pending:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.stone}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "4px 10px"
  pine-band:
    backgroundColor: "{colors.pine}"
    textColor: "{colors.white}"
    padding: "96px 0"
  pine-tile:
    backgroundColor: "{colors.pine-raised}"
    textColor: "{colors.white}"
    rounded: "{rounded.card}"
    padding: "24px"
  price-card:
    backgroundColor: "{colors.ink-raised}"
    textColor: "{colors.white}"
    rounded: "{rounded.frame}"
    padding: "32px"
  price-card-featured:
    backgroundColor: "{colors.malachite}"
    textColor: "{colors.ink}"
    rounded: "{rounded.frame}"
    padding: "32px"
  nav-link:
    textColor: "{colors.stone}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
  nav-link-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
---

# Design System: Savv8

## Overview

**Creative North Star: "The Always-Current Shopfront"**

Savv8 sells one promise to independent local businesses: the website stays as current as the business. The system is a day-lit white page broken by whole-width bands of deep pine green, the colour of a painted pub frontage, with a black band reserved for prices and the footer. On those surfaces, malachite green is the single action colour and logo lime appears only where something has just gone live, is next up, or is the price. The page reads like a well-kept shop window: big confident grotesque headlines, real photography of real kinds of business in generously rounded frames, and small white "change request" cards floating over them to show the service at work.

Density is relaxed and editorial. Sections breathe on a 96px / 128px vertical rhythm inside a 1240px container; headlines are large, tight and short-measured; body copy is plain and sits in stone grey. Depth is mostly tonal (white, paper, pine, ink) with one floating shadow kept for the cards that sit over photography. Motion is a single authored entrance and a once-only "Sent → Live" flip; nothing loops for decoration.

The world refuses the generic agency look: no stock laptop heroes, no vanity statistics, no invented logos or testimonials. Proof comes from packages, process, the hospitality calendar and clearly labelled examples.

**Key Characteristics:**
- Light page with whole-width pine bands; ink (black) only for pricing and footer.
- Malachite for action, lime for "live / next up / price" moments only.
- Familjen Grotesk display, large and tight; Schibsted Grotesk body.
- One button shape: a pill with a round arrow chip that turns 45° on hover.
- Rounded photo frames (28px) with white floating change-request cards labelled "Example".
- Tonal depth; a single float shadow for cards over imagery.

## Colors

A green-on-green palette: a deep pine ground, a bright malachite action colour and a sharp logo lime, held together by near-black ink and a faintly green-tinted paper.

### Primary
- **Malachite** (`malachite`): the brand green and the only action colour. Fills primary buttons, the featured price card, and arrow text links on pine. Hovers lighten to Malachite Hover.
- **Deep Malachite** (`malachite-deep`): the text-safe malachite. Inline links on white, step numerals, check icons inside Malachite Tint circles, the input caret.
- **Malachite Tint** (`malachite-tint`): pale wash behind check icons and behind the Savv8 column of the comparison table.

### Secondary
- **Logo Lime** (`lime`): the "it's live" colour. Live status chips, the "From £49" price tile, the "Next up" calendar month, step numerals on pine, links and icons on dark surfaces, text selection, and the focus ring on dark surfaces. Hover fill for the light button.
- **Lime Tint** (`lime-tint`): defined pale lime; reserve for quiet lime washes.

### Tertiary
- **Pub Frontage Pine** (`pine`): the band colour. Whole-width sections (sector chooser, how-it-works) and the contact panel.
- **Raised Pine** (`pine-raised`) and **Pine Hover** (`pine-hover`): tiles sitting on a pine band, and their hover.
- **Pine Line** (`pine-line`): hairlines and inset rings on pine.
- **Pine Mist** (`pine-soft`): secondary text on pine.

### Neutral
- **Woodsmoke Ink** (`ink`): all body text, the pricing band and the footer, arrow chips, the focus ring on light surfaces.
- **Raised Ink** (`ink-raised`): standard price cards on the ink band.
- **Stone** (`stone`): secondary text, ledes, nav links at rest, pending status text.
- **Paper** (`paper`): alternate section ground, input fills, chat-bubble fills, pending chips, calendar tiles.
- **White** (`white`): the page ground and every floating card.
- **Hairline** (`hairline`): 1px dividers and list rules on light surfaces.
- **Alert Tint / Alert** (`alert-tint`, `alert`): the form error banner and the "problem" X markers. Errors only.

### Named Rules
**The Lime Means Live Rule.** Lime marks a moment of currency: a change that is live, the next date coming up, the entry price. It is never a section background, never body text on white, and never a second action colour.

**The One Action Colour Rule.** Malachite is the only fill for a call to action on light and pine surfaces. On the ink band the non-featured CTA goes white (light button), and on the malachite featured card it goes ink.

**The Band Rule.** Dark colour arrives as whole-width bands or as large 32px-rounded panels, never as scattered dark cards on a white page. Pine carries content bands; ink is kept for pricing and the footer.

## Typography

**Display Font:** Familjen Grotesk (with ui-sans-serif, system-ui), self-hosted variable 400–700
**Body Font:** Schibsted Grotesk (with ui-sans-serif, system-ui), self-hosted variable 400–600

**Character:** A tight, slightly quirky display grotesque set large and negatively tracked, paired with a sturdy newspaper grotesque for reading. Both are sans; contrast comes from size and tracking, not from a serif.

### Hierarchy
- **Display** (500, clamp 2.75rem → 5.6rem, 0.96, -0.035em): page h1 only, measure 9–14ch.
- **Headline** (500, clamp 2.15rem → 3.6rem, 1.02, -0.03em): section h2, measure 12–22ch. A two-tone variant sets the second sentence in stone at 70% opacity.
- **Title** (500, clamp 1.5rem → 2rem, 1.1, -0.02em): step titles, sector names, footer statement.
- **Title Small** (500, 1.25rem, -0.01em): card titles, FAQ questions, list headings.
- **Numeral** (500, 3.75rem, 1, -0.045em, tabular): prices and calendar months; step numbers use the same face at 2.25rem.
- **Lede** (400, 1.125rem → 1.25rem, 1.625): the sentence under a headline, in stone (or pine mist on pine).
- **Body** (400, 1rem, 1.5): running copy; list items step up to 17px medium.
- **Label** (500–600, 0.875rem or 0.75rem): form labels, status chips, card captions. Sentence case, never tracked-out uppercase.

### Named Rules
**The Sentence Case Rule.** Every label, chip and heading is sentence case at normal tracking. Hierarchy comes from the display face, not from small uppercase lines above headings.

**The Balance Rule.** h1–h3 use `text-wrap: balance`; paragraphs use `text-wrap: pretty`.

## Layout

A single centred container (1240px max) with a 20px gutter on mobile and 32px from 640px. Sections stack on a vertical rhythm of 96px, rising to 128px from 768px. Heroes clear the fixed 68px / 80px header with 104px / 128px top padding.

Common grids: an asymmetric two-column hero (about 1.05fr / 1fr) with copy left and proof right; section intros as a headline left with the lede pushed to the right edge and bottom-aligned; three-column tile and price grids from 1024px; a four-up numbered process strip joined by 1px gaps on a hairline ground. Everything collapses to one column on phones, with tiles switching to a horizontal photo-left layout under 640px. The nav collapses to a full-height sheet below 1024px.

## Elevation & Depth

Depth is tonal first: white page, paper sections, pine bands, ink band. Shadows exist only for objects that float over photography or another surface, and there is exactly one shadow for that.

### Shadow Vocabulary
- **Float** (`box-shadow: 0 24px 48px -20px rgba(4,4,5,0.35), 0 6px 14px -6px rgba(4,4,5,0.18)`): change-request cards, the lime price tile, the inset photo, the example phone.
- **Header hairline** (`box-shadow: 0 1px 0 rgba(4,4,5,0.08)`): appears under the fixed header once the page scrolls.
- **Field ring** (`box-shadow: inset 0 0 0 1px rgba(4,4,5,0.12)`): input borders, darkening to 0.3 on hover and a 2px ink ring on focus.

### Named Rules
**The Only Things That Float Rule.** The float shadow is for cards layered over a photo or a panel. Cards sitting flat in a grid get no shadow; they separate by tone or a 1px inset ring.

## Shapes

Generous, soft, consistent corners. Radius grows with the object: 12px fields, 16px chat bubbles (with a 2px "tail" corner top-left), 20px list tiles, 22px floating cards, 24px grid tiles, 28px photo frames and price cards, 32px pine panels, 44px device bezel. Every button, chip and status pill is a full pill. Rings are inset 1px (pine-line on pine, white/10 on ink, ink/25 for outline buttons) rather than outer borders. Photographs are always clipped to a rounded frame; a 6px white border marks an inset photo laid over another.

## Components

### Buttons
Confident pills with a working arrow.
- **Shape:** full pill, 52px minimum height, 24px left padding and 6px right padding around a 40px round arrow chip.
- **Primary:** malachite fill, ink text, ink chip with a malachite arrow. Hover lightens the fill to Malachite Hover.
- **Ink / Light / Outline / Outline-dark:** ink fill with a malachite chip (hover to pine); white fill with an ink chip (hover to lime); transparent with an ink/25 inset ring (hover to full ink); the same on dark with a white/35 ring.
- **Hover / Focus:** colour transition 200ms; the arrow chip rotates 45° over 300ms. Focus is a 3px outline offset 3px: ink on light surfaces, lime on dark.

### Chips
- **Status:** small pills in 12px semibold. Live = lime on ink text with a check; pending = paper with stone text and a pulsing dot. "Example" tags are paper pills (white/10 on pine).
- **Highlight:** ink pill with malachite or lime text ("Best for most venues", "Next up"); a lime pill with ink text marks the featured sector tile.

### Cards / Containers
- **Corner Style:** 20–32px by size (see Shapes).
- **Background:** white on paper or pine; pine-raised on pine; ink-raised on ink; paper on white.
- **Shadow Strategy:** none at rest; float only when layered (see Elevation).
- **Border:** 1px inset ring where tone alone does not separate.
- **Internal Padding:** 20px compact, 28px standard, 32–36px for price cards.

### Inputs / Fields
- **Style:** paper fill, 12px radius, 48px tall, a 1px inset ink/12 ring instead of a border; 16px text so phones do not zoom.
- **Focus:** fill turns white and the ring becomes 2px solid ink. Caret is deep malachite.
- **Error:** each invalid field gets a 2px alert ring and a one-line alert message under it that names the fix; with more than one, an alert-tint banner above the button names them. Phone and email share one requirement (either is enough). Focus moves to the first invalid field. Success replaces the form with a lime 20px card; the email-app fallback replaces it with a paper card that says to press send and gives the address.

### Navigation
White fixed header (68px mobile, 80px desktop) with the wordmark left, stone 15px links in pill hit-areas (hover to paper fill and ink text), the current page underlined in malachite, and the primary pill button right. Below 1024px a 44px round menu toggle opens a full-height white sheet of display-face 24px links separated by hairlines, ending with a full-width primary button.

### Change Request Card (signature)
A white 22px floating card captioned "Example change request", the request in a paper chat bubble, and a status line that flips once from "Sent to Savv8" (still dot) to "Live on your site" (lime check), starting only once the card is in view. Used on the pub page hero. With reduced motion it renders already live. Not a live region. Always labelled as an example.

### Website Check Card (home hero)
A white 24px floating card titled "Website check" with an "Example" tag, overlapping the hero photo's left edge from sm up; on phones it stands alone at full width as the hero visual. Four findings each keep what was found and reserve a line for the fix beneath it. About 2.4s after the card comes into view, the fixes land one by one: the red alert cross becomes a lime tick, the found text is struck through and the fix fades in. The footer counts "4 found · N fixed" in words and adds "then kept up to date" at the end. With reduced motion it shows all four fixed at once. Screen readers hear "Found:" and "Fixed:" for each line.

### Business-Type Chooser (home)
A pine band in two columns. Left: the question, one line of guidance, then the pub card (photo under an ink gradient, white "Full details and prices" pill, malachite "See the pub page" link). Right: "Everyone else", a hairline-ruled list of the other five types, each with its name in the title style, its one-line blurb in pine-soft and a white round arrow-down chip ("Book a check" beside it from sm). Picking a row adds `?type=` to the URL, scrolls to the contact panel and pre-selects that type in the form; it never leaves the page.

### Mobile Check Bar
Below 1024px, a slim white bar with a full-width primary "Book a free website check" button slides up from the bottom once the hero has scrolled away, and hides while the form or footer is on screen.

### Price Card
Three cards on the ink band: ink-raised with a white/10 ring for the standard tiers, solid malachite with ink text for the featured tier. Name in title-small, price in the numeral style, a ruled feature list with check icons, and a full-width button (light on ink-raised, ink on malachite).

### Calendar Tile
A 24px paper tile with the month in the numeral face and a one-line note. The next upcoming month turns lime and gets an ink "Next up" chip.

## Do's and Don'ts

### Do:
- **Do** use malachite for every primary action and keep the pill-with-arrow-chip as the only button shape.
- **Do** keep lime for live states, the next calendar date, the entry price and accents on dark surfaces.
- **Do** carry dark colour as whole-width pine bands or 32px pine panels; keep ink for pricing and the footer.
- **Do** frame real photography of real kinds of business in 28px rounded frames, and label every illustrative card or venue as an example.
- **Do** set headings in Familjen Grotesk medium with negative tracking and short measures; set text in stone or pine mist, not grey on grey.
- **Do** use the single `rise` entrance (0.9s, cubic-bezier(0.16, 1, 0.3, 1), 18px lift with blur) for heroes only, and render final states immediately under reduced motion.
- **Do** switch the focus ring and selection colours on dark surfaces by marking the section `on-dark`.

### Don't:
- **Don't** invent social proof: no client logos, testimonials, ratings or counts. A strip of the booking tools venues use stands where a logo strip would.
- **Don't** use lime as a background band, as body text on white, or as a second button colour.
- **Don't** add small uppercase or tracked-out labels above headings; sentence case and the display face carry hierarchy.
- **Don't** put shadows on cards that sit flat in a grid.
- **Don't** use gradients as surfaces. The only gradient is the ink scrim over a photo so text stays readable.
- **Don't** open a page on a stock photo of a laptop, or on vanity statistics. The drawn example phone belongs mid-page, as a labelled layout demo.
