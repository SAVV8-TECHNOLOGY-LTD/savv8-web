---
version: 1
slug: "app-src-pages-home-tsx"
primary_target: "app/src/pages/Home.tsx"
related_targets: ["app/src/pages/PubsRestaurants.tsx","app/src/pages/AboutUs.tsx","app/src/pages/Contact.tsx"]
---

# savv8.com marketing site (neutral home + sector pages)

Mode: Persuade. Audience: owners of independent local businesses; first sector is pubs, bars and restaurants in Essex. Action: book a free website check. Structure (user decision, 9 Dec 2026): `/` is a neutral home with a business-type chooser; `/pubs-bars-restaurants` is the full hospitality page with prices; other types open `/contact?type=<slug>` with the type pre-selected. Prices appear only on sector pages. Proof: packages, process, hospitality calendar, labelled example change requests; no invented social proof. Constraints: keep site.ts facts, existing routes, LeadForm endpoint/mailto behaviour, vercel.json.

## Direction contract

THESIS: A local business's website should be as current as the business itself. The site owns "always up to date" and refuses the generic agency hero of stock laptops and vanity stats.

OWN-WORLD: Light day-lit page broken by whole-width pine (#0B2A1F) bands; black (#040405) pricing band and footer. Malachite #1CE783 is the action colour; logo lime #C3FF61 is reserved for live/updated moments, the price tile and the "Next up" calendar date. Familjen Grotesk display, large and tight; Schibsted Grotesk body. 28px photo frames with real business photography, white floating "change request" cards.

STORY: Home: the owner sees the promise, watches an example website check turn from broken to fixed, finds their business type, sees what the free check looks at, books it. Pub page: sees the problem named, how changes get done, three fixed prices, the year planned for them, then books.

FIRST VIEWPORT: Home: left, 4-line display headline, a two-sentence promise, malachite "Book a free website check" with a quiet "Or find your type of business" text link; right, a 28px-framed café photo with a white example "Website check" card floating over its left edge: four findings that turn from red crosses to lime ticks once the card is in view (both states shown under reduced motion). Pine sector chooser docks directly below. (Updated 9 Dec 2026 after the home critique.) Pub page: headline left with "Book a free website check" + "See packages"; right, tall pub photo with fireside inset, floating change-request card (example) and lime "From £49 a month" tile.

FORM: Reference-01-led agency layout fused with 02 (editorial two-tone statement), 03 (numbered list for the real sequence), 04 (dark pricing band, text strip in place of logos). seed: none (pinned) — the request: "reference 01 (deep green + lime agency layout: big sans headline, photo collage hero with floating cards, dark green band, stat tiles, logo strip) fits best".

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
