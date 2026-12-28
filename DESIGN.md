---
name: Savv8
description: Websites for independent local businesses, built and kept up to date for one monthly fee.
colors:
  malachite: "#1CE783"
  ink: "#040405"
  white: "#FFFFFF"
  lime: "#C3FF61"
  cobalt: "#2440F0"
  blush: "#FFC9DE"
  tomato: "#FF5436"
  marigold: "#FFC42E"
  stone: "#4A524D"
fonts:
  display: "Anybody (variable, width 50% to 150%)"
  body: "Schibsted Grotesk"
---

# The idea

A website is a business's other shopfront. The site is a high street, and the shop window *is* the website.
Visitors run the shop: they paint their name on the sign, text a change, or fix a tired one.

# Rules

- **Shopfront first.** `components/shop/Shopfront.tsx` is the one memorable thing. Everything around it stays plain.
- **Drawing style.** Flat paint, thick ink outlines, no gradients or soft shadows. Drawn in CSS and sized in container units.
- **Colour.** Whole bands of paint, one colour per section. Malachite is daytime sky, cobalt is evening (the pub page).
  Lime only marks something that has just been updated.
- **Text on dark is pure white.** Never grey, cream or green.
- **Lettering.** Anybody, heavy. `SignText` stretches a name to fill its sign. Body copy is Schibsted Grotesk.
- **Shapes.** Buttons are 10px-cornered blocks. No pills, no arrow chips. Rules are 2 or 3px ink.
- **Numbers** only where there is a real order, such as the steps.
- **Honesty.** Example shops are made up and say "Example" or "It's an example". No invented clients, reviews or numbers.
- **Motion.** The shutter rolls up once on load. After that, things only move when a visitor changes them.
  With reduced motion on, nothing moves.
- **Privacy.** No cookies and nothing loaded from other companies. What someone types on the sign stays on the page.
