// All copy for the Savv8 pub websites site lives here so it can be edited in one place.

export const contact = {
  email: "contact@savv8.com",
  area: "Essex",
};

// Pub, bar and restaurant problems. The old or broken website comes first: it's the lead selling point.
export const problems = [
  "The website is old or broken: wrong opening hours, last year's menu, a booking form that doesn't send",
  "Menus, opening hours and events online are out of date",
  "Google shows the wrong hours or old photos",
  "Nobody knows how to change the website, or the person who built it has gone",
  "Bookings are lost because the site is slow or broken on phones",
];

export const steps = [
  {
    title: "Pick a package",
    body: "Choose the level of care you need and sign a simple 12-month agreement online.",
  },
  {
    title: "Send us your venue",
    body: "Logo, photos, menus, opening hours, events and how you take bookings.",
  },
  {
    title: "We build and launch",
    body: "Your site goes live on your own domain in about a week, and we tidy up your Google listing.",
  },
  {
    title: "Message us changes",
    body: "New menu, new event, Christmas hours: send it over and we update it for you.",
  },
];

export type Package = {
  name: string;
  price: number;
  summary: string;
  changes: string;
  features: string[];
  highlight?: boolean;
};

export const packages: Package[] = [
  {
    name: "Essentials",
    price: 49,
    summary: "A fast, mobile-friendly site that stays correct.",
    changes: "1 change a month",
    features: [
      "Hosting, security and backups",
      "Google listing kept correct",
    ],
  },
  {
    name: "Standard",
    price: 99,
    summary: "For venues with changing menus and regular events.",
    changes: "Up to 2 hours of changes a month",
    features: [
      "Everything in Essentials",
      "Seasonal pages for Christmas and big matches",
      "Monthly Google post and short report",
    ],
    highlight: true,
  },
  {
    name: "Premium",
    price: 199,
    summary: "For busy venues that want it all handled.",
    changes: "Priority, same-day changes",
    features: [
      "Everything in Standard",
      "Social media posts",
    ],
  },
];

export const packageTerms = [
  "Setup from £300 to £800, waived when you sign for 12 months.",
  "After 12 months, rolling monthly with 30 days' notice.",
  "Your domain is registered in your name.",
  "Extra work beyond your package is charged at a fixed hourly rate, agreed first.",
];

export const calendar = [
  { month: "Jan", note: "Six Nations screenings, Valentine's menus" },
  { month: "Mar", note: "Mother's Day bookings, Easter hours" },
  { month: "May", note: "Summer menus, beer gardens, bank holidays" },
  { month: "Summer", note: "Fixtures pages before big football tournaments" },
  { month: "Oct", note: "Christmas menus and party bookings" },
  { month: "Dec", note: "New Year's Eve events, Christmas opening hours" },
];

export const comparison = [
  { label: "Who it's for", agency: "Anyone", savv8: "Built for pubs, bars and restaurants" },
  { label: "Pricing", agency: "A custom quote every time", savv8: "Three fixed monthly packages" },
  { label: "After launch", agency: "Job finished", savv8: "Ongoing updates and care" },
  { label: "Changes", agency: "Charged per job, when they get round to it", savv8: "Included, with set turnaround times" },
];

export const faqs = [
  {
    q: "Who owns the domain and the website?",
    a: "Your domain is registered in your name. The website is licensed to you while you subscribe, and if you leave you can buy it outright for a fixed fee set in your agreement.",
  },
  {
    q: "What counts as a change?",
    a: "Updating a menu, opening hours, an event, photos or a page's text. Essentials includes one change a month, Standard up to two hours, and Premium is handled the same day.",
  },
  {
    q: "Can you work with my booking system?",
    a: "Yes. If you already take table bookings through a system such as ResDiary, OpenTable or DesignMyNight, we add it to your site. If you don't, we set up a simple booking enquiry form.",
  },
  {
    q: "Is email included?",
    a: "No. Keep using your own Google Workspace or Microsoft 365 email; your website forms send enquiries straight to it.",
  },
  {
    q: "What happens after the first 12 months?",
    a: "Your plan continues month to month, and you can cancel with 30 days' notice.",
  },
  {
    q: "Where do you work?",
    a: "We're based in Essex and visit venues across the county. We can also work with venues further afield by phone and video.",
  },
];

// What a Savv8 site keeps current. Shown under the hero.
export const keptCurrent = ["Menus", "Opening hours", "Events", "Bookings", "Google listing"];

// Booking tools named in the FAQ. Text only: these are tools we connect, not clients.
export const bookingTools = ["ResDiary", "OpenTable", "DesignMyNight", "Your own enquiry form"];

// Business types on the neutral home page. Only hospitality has its own page so far;
// the rest open the enquiry form with the type filled in.
export type Sector = {
  slug: string;
  name: string;
  blurb: string;
  href?: string;
};

export const sectors: Sector[] = [
  {
    slug: "pubs-bars-restaurants",
    name: "Pubs, bars and restaurants",
    blurb: "Menus, events, bookings and opening hours, kept as current as the board behind the bar.",
    href: "/pubs-bars-restaurants",
  },
  {
    slug: "cafes-takeaways",
    name: "Cafés and takeaways",
    blurb: "Menus, opening hours and ordering links, all in one place.",
  },
  {
    slug: "salons-beauty",
    name: "Salons and beauty",
    blurb: "Treatments, prices and booking, easy to find on a phone.",
  },
  {
    slug: "trades-home-services",
    name: "Trades and home services",
    blurb: "The jobs you do, the areas you cover and a quick way to ask for a quote.",
  },
  {
    slug: "shops-retail",
    name: "Shops and local retail",
    blurb: "Opening hours, what's new in store and how to find you.",
  },
  {
    slug: "other",
    name: "Something else",
    blurb: "Tell us about your business and we'll tell you honestly whether we can help.",
  },
];

export const sectorBySlug = (slug: string | null) => sectors.find((s) => s.slug === slug);

// Quoted tier above the three monthly packages. No prices are shown: it is a setup fee
// plus a higher monthly fee, quoted per job.
export const customTier = {
  name: "Custom",
  price: "Quoted",
  summary:
    "For busy venues and small groups that need a fully featured website or web application.",
  pricing: "A setup fee plus a higher monthly fee, quoted for your venue.",
  features: [
    "Online ordering and table QR ordering",
    "Multi-venue groups: one site with a page per venue, or a shared brand across sites",
    "Ticketed events and private-hire enquiries",
    "Gift vouchers and loyalty",
    "A fully custom design",
  ],
  cta: "Talk to us about a custom build",
};

// Neutral home page: lead with the old or broken website, then the promise.
export const homeHero = {
  title: ["Old website?", "We rebuild it", "and keep it", "up to date."],
  lede:
    "Wrong opening hours, last year's prices, a contact form that doesn't send, a page that falls apart on a phone. Savv8 builds you a new website and keeps it up to date every month, for one fixed fee. You send the changes; there's no technical work for you.",
};

// The free website check: the main call to action everywhere.
export const websiteCheck = {
  cta: "Book a free website check",
  pitch: "We'll show you what's out of date or broken on your current site.",
  detail:
    "We'll go through your website and Google listing with you, on your phone, and show you what's out of date or broken, and what it's costing you. Free, and no hard sell.",
};

// Problems on the neutral home. The old or broken website leads.
export const generalProblems = [
  {
    title: "Your website is old or broken",
    examples: [
      "Wrong opening hours",
      "Out-of-date menu or prices",
      "A contact or booking form that doesn't work",
      "Slow, or a mess on a phone",
    ],
  },
  { title: "Nobody knows how to change it, or the person who built it has gone" },
  { title: "Google shows the wrong hours or old photos" },
];

// What every Savv8 site includes, shown on the neutral home.
export const included = [
  "A new website, designed and built for you",
  "Kept up to date every month: send us the changes",
  "Hosting, security and backups",
  "Your Google listing kept correct",
  "Your domain registered in your name",
  "One fixed monthly fee, agreed up front",
];
