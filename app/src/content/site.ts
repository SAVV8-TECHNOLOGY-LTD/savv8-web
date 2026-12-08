// All copy for the Savv8 pub websites site lives here so it can be edited in one place.

export const contact = {
  email: "hello@savv8.com",
  area: "Essex",
};

export const problems = [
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
  { label: "Who it's for", agency: "Anyone", savv8: "Pubs, bars and restaurants only" },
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
