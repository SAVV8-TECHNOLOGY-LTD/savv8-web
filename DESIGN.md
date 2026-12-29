---
name: Savv8
description: Websites for independent local businesses, built and kept up to date for one monthly fee.
colors:
  bottle: "#12332A"
  sage: "#E8EEEA"
  white: "#FFFFFF"
  ink: "#101513"
  stone: "#3F4A45"
  rule: "#B9C4BC"
  malachite: "#1CE783"
  gilt: "#DFBD78"
fonts:
  display: "Baskervville (a Baskerville revival), regular weight"
  body: "Schibsted Grotesk"
---

# The idea

A website is a business's other shopfront. The site is a well-kept high street, and the shop window *is* the website.
Visitors run the shop: they put their name on the sign, text a change, or fix a tired one.

The feel is classic and quiet: a traditional painted shopfront, not a cartoon of one.

# Rules

- **Shopfront first.** `components/shop/Shopfront.tsx` is the one memorable thing. Everything around it stays plain.
- **Drawing style.** Proper joinery: cornice, fascia, pilasters, panels, sash windows. Every moulding is worked out from
  one paint colour (`--hi`, `--lo`). Fine lines and soft light, never thick black outlines.
- **Colour.** White and sage pages, bottle green bands. Other heritage paints (oxblood, navy, mulberry) only on shops.
  Gilt is only for shop signs. Malachite marks something just updated, and the main button on dark bands.
- **Text on dark is pure white.** Never cream, grey or green.
- **Lettering.** Baskerville at regular weight, large, with room around it. Never heavy. Shop signs are spaced capitals;
  `SignText` spaces a name to fill its board.
- **Shapes.** 4px corners, 1px rules. No thick borders, pills or tilted cards.
- **Photographs.** Warm, real, unposed. One per band at most.
- **Numbers** only where there is a real order, such as the steps.
- **Honesty.** Example shops are made up and say so. No invented clients, reviews or numbers.
- **Motion.** On load the lights come on and the door sign turns to Open. After that, things only move when a visitor
  changes them. With reduced motion on, nothing moves.
- **Privacy.** No cookies and nothing loaded from other companies. What someone types on the sign stays on the page.
