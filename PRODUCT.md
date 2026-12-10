# Product

<!-- impeccable:product-schema 1 -->

_Inferred from the brief handed to this session by the Savv8 planning session (December 2026), not from a direct interview. Confirm or correct with the owner._

## Platform

web

## Users

Owners of independent local businesses. The first sector Savv8 approaches is pubs, bars and restaurants in Essex; cafés, salons, trades, shops and others can enquire through the neutral home page. They check the site on a phone between services or on a laptop in a quiet afternoon. They are not web people: their current site is out of date, they cannot change it, or the person who built it has gone.

## Product Purpose

Savv8 Technology Ltd builds, hosts and keeps up to date the website (and Google listing) of each business for a fixed monthly subscription. The home page is neutral with a business-type chooser; pubs, bars and restaurants have their own page with prices (prices appear only on sector pages, per the owner, 9 Dec 2026). The marketing site's job is to get owners to book a free website check.

## Positioning

Local businesses, starting with hospitality; three fixed monthly packages, and ongoing changes included, instead of a one-off custom-quoted build that goes stale. Savv8 plans the hospitality calendar (Six Nations, Mother's Day, Christmas) with each venue so the site is ready before busy dates.

## Capabilities and Constraints

- Packages: Essentials £49/month (1 change a month), Standard £99/month (up to 2 hours of changes), Premium £199/month (up to 4 hours of changes, same day if asked by 12 noon on a working day, 4 social posts). 12-month minimum, then rolling monthly with 30 days' notice. Setup £300 to £800, confirmed before signing.
- Custom tier (added 9 Dec 2026; approved by the owner via the Savv8 planning session and recorded in its blueprint doc): priced "Quoted" (a setup fee plus a higher monthly fee, no numbers shown) for busy venues and small groups needing a fully featured site or web application: online and table QR ordering, multi-venue group sites, ticketed events and private-hire enquiries, gift vouchers and loyalty, fully custom design. The three monthly packages stay the main offer.
- Domain registered in the venue's name; website licensed while subscribed, with a fixed buy-out fee.
- Works with existing booking systems (e.g. ResDiary, OpenTable, DesignMyNight) or adds a booking enquiry form. Email is not included.
- Lead form posts to `VITE_LEAD_FORM_ENDPOINT`, or falls back to a mailto to contact@savv8.com.
- Stack: React + Vite + Tailwind + shadcn in `app/`, deployed on Vercel.

## Brand Commitments

- Name: Savv8. Logo `app/src/assets/savv8_wordmark.png` (charcoal wordmark, lime #C3FF61 arrow).
- Colours: Malachite #1CE783, Woodsmoke #040405.
- Voice: plain, direct British English; no hype.

## Evidence on Hand

All copy facts live in `app/src/content/site.ts`. Savv8 is a new service: there are **no** client logos, testimonials, ratings, case studies or client counts. Never invent them; use packages, process and the hospitality calendar as proof, and mark any case-study slot as a placeholder.

## Product Principles

1. Honest over impressive: every claim on the site is a fact in the agreement.
2. Speak to the owner's week, not to web jargon.
3. One clear next step: the free website check.
