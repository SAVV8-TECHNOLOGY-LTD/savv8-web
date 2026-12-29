// All copy for the Savv8 pub websites site lives here so it can be edited in one place.

export const contact = {
  email: "contact@savv8.com",
  area: "Essex",
  // Optional. When set, shown beside the enquiry forms as a tap-to-call number, e.g. "01245 000000".
  phone: "",
  // Optional. When set, shown under the form’s button, e.g. "We reply within one working day."
  replyPromise: "",
};

// Pub, bar and restaurant problems. The old or broken website comes first: it’s the lead selling point.
export const problems = [
  "The website is old or broken: wrong opening hours, last year’s menu, a booking form that doesn’t send",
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
    changes: "Up to 4 hours of changes a month",
    features: [
      "Everything in Standard",
      "Same-day changes when you ask by 12 noon on a working day",
      "4 social media posts a month",
    ],
  },
];

export const packageTerms = [
  "Setup from £300 to £800, confirmed before you sign.",
  "After 12 months, rolling monthly with 30 days’ notice.",
  "Your domain is registered in your name.",
  "Extra work beyond your package is charged at a fixed hourly rate, agreed first.",
];

export const calendar = [
  { month: "Jan", note: "Six Nations screenings, Valentine’s menus" },
  { month: "Mar", note: "Mother’s Day bookings, Easter hours" },
  { month: "May", note: "Summer menus, beer gardens, bank holidays" },
  { month: "Summer", note: "Fixtures pages before big football tournaments" },
  { month: "Oct", note: "Christmas menus and party bookings" },
  { month: "Dec", note: "New Year’s Eve events, Christmas opening hours" },
];

export const comparison = [
  { label: "Who it’s for", agency: "Anyone", savv8: "Built for pubs, bars and restaurants" },
  { label: "Pricing", agency: "A custom quote every time", savv8: "Three fixed monthly packages" },
  { label: "After launch", agency: "Job finished", savv8: "Ongoing updates and care" },
  { label: "Changes", agency: "Charged per job, when they get round to it", savv8: "Included, with set turnaround times" },
];

export const faqs = [
  {
    q: "Who owns the domain and the website?",
    a: "Your domain is registered in your name. The website is licensed to you while you subscribe, and if you leave you can buy a standalone copy of it for a fixed fee set in your agreement.",
  },
  {
    q: "What counts as a change?",
    a: "Updating a menu, opening hours, an event, photos or a page’s text. Essentials includes one change a month, Standard up to two hours and Premium up to four. Premium changes are made the same day if you ask by 12 noon on a working day.",
  },
  {
    q: "Can you work with my booking system?",
    a: "Yes. If you already take table bookings through a system such as ResDiary, OpenTable or DesignMyNight, we add it to your site. If you don’t, we set up a simple booking enquiry form.",
  },
  {
    q: "Is email included?",
    a: "No. Keep using your own Google Workspace or Microsoft 365 email; your website forms send enquiries straight to it.",
  },
  {
    q: "What happens after the first 12 months?",
    a: "Your plan continues month to month, and you can cancel with 30 days’ notice.",
  },
  {
    q: "Where do you work?",
    a: "We’re based in Essex and visit venues across the county. We can also work with venues further afield by phone and video.",
  },
];

// Questions on the neutral home, in order. Prices stay on the sector pages.
export const homeFaqs = [
  {
    q: "How much does it cost?",
    a: "One fixed monthly fee, agreed before we start. There are three monthly packages, and the difference between them is how many changes you need each month: a few, regular updates, or more with same-day turnaround. Setup is a one-off fee, confirmed before you sign. Nothing else lands on your invoice unless you’ve agreed it first.",
  },
  {
    q: "How long does it take?",
    a: "Most sites go live in about a week once we have your logo, photos and details.",
  },
  {
    q: "Am I tied in?",
    a: "Packages run for 12 months. After that your plan continues month to month, and you can cancel with 30 days’ notice.",
  },
  {
    q: "Who owns the domain and the website?",
    a: "Your domain is registered in your name. The website is licensed to you while you subscribe, and if you leave you can buy a standalone copy of it for a fixed fee set in your agreement.",
  },
  {
    q: "Where do you work?",
    a: "We’re based in Essex and visit businesses across the county. We can also work with businesses further afield by phone and video.",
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
    blurb: "Opening hours, what’s new in store and how to find you.",
  },
  {
    slug: "other",
    name: "Something else",
    blurb: "Most local businesses need the same things online: correct hours, clear prices and an easy way to get in touch. Tell us about yours.",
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

// How it works on the neutral home. The pub page has its own steps, above.
export const homeSteps = [
  { title: "We check your current site", body: "Free: we go through your website and Google listing with you, on your phone, and show you what’s out of date or broken." },
  { title: "Send us what you’ve got", body: "Logo, photos, prices, opening hours, and how customers get in touch or book." },
  { title: "We build and launch", body: "Your new site goes live on your own domain, and we tidy up your Google listing." },
  { title: "Message us changes", body: "New prices, new hours, a new offer: send it over and we update it for you." },
];

// Neutral home page: lead with the old or broken website, then the promise.
export const homeHero = {
  title: ["Old website?", "We rebuild it", "and keep it", "up to date."],
  lede: "Savv8 builds you a new website, then keeps it up to date every month for one fixed fee. You send the changes; we do the rest.",
};

// The free website check: the main call to action everywhere.
export const websiteCheck = {
  cta: "Book a free website check",
  // What happens after someone books, shown beside the forms.
  next: [
    "We call you to arrange a time that suits you.",
    "We go through your website and Google listing together, on your phone.",
    "You see what’s out of date or broken, and what we’d do about it. No obligation.",
  ],
  pitch: "We’ll show you what’s out of date or broken on your current site.",
  detail:
    "We’ll go through your website and Google listing with you, on your phone, and show you what’s out of date or broken, and what it’s costing you. Free, and no hard sell.",
};

// What the free website check covers, shown on the neutral home in place of a problem list.
export const checkCovers = [
  { title: "Your website on a phone", body: "Is it readable, quick to load and easy to use one-handed?" },
  { title: "Hours, prices and menus", body: "Does what’s online match what’s true today?" },
  { title: "Contact and booking forms", body: "Do they actually reach you? We send a test." },
  { title: "Your Google listing", body: "Hours, photos and phone number, as customers see them." },
  { title: "Who can change it", body: "Who has the logins, and how long a simple update takes." },
];

// An example finding from a website check, used as the home hero’s proof.
// Labelled "Example" on the page: it shows how a check reads, it is not a real customer.
export const exampleCheck = {
  business: "Example café",
  findings: [
    { area: "Opening hours", found: "Site says closed Mondays; Google says open", fixed: "Matches everywhere" },
    { area: "Winter menu", found: "Last year’s menu and prices", fixed: "This week’s menu is up" },
    { area: "Contact form", found: "Messages don’t arrive", fixed: "Sends to your inbox" },
    { area: "On a phone", found: "Text too small, menu cut off", fixed: "Built for phones first" },
  ],
};

// What every Savv8 site includes, shown on the neutral home.
export const included = [
  "A new website, designed and built for you",
  "Kept up to date every month: send us the changes",
  "Hosting, security and backups",
  "Your Google listing kept correct",
  "Your domain registered in your name",
  "One fixed monthly fee, agreed up front",
];
