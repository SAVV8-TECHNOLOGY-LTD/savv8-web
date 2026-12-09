// Legal pages for savv8.com. Plain-English drafts for a solicitor to check before launch.
//
// Company details match attable.io (same company). UK law requires the company number and
// registered office on the website. Add the ICO registration number once it is issued.

export const company = {
  name: "SAVV8 LIMITED",
  number: "16906390",
  registeredOffice: "71-75 Shelton Street, Covent Garden, London, WC2H 9JQ, United Kingdom",
  icoNumber: "", // leave empty until registered; the privacy policy then omits the sentence
  email: "contact@savv8.com",
};

export const lastUpdated = "9 December 2026";

export type LegalSection = { heading: string; paragraphs?: string[]; bullets?: string[]; after?: string[] };
export type LegalDoc = { title: string; intro: string; sections: LegalSection[] };

const who = `${company.name}, a company registered in England and Wales (company number ${company.number}, registered office ${company.registeredOffice})`;

export const privacyPolicy: LegalDoc = {
  title: "Privacy policy",
  intro: `This policy explains what personal information ${company.name} ("Savv8", "we") collects through savv8.com and when you contact us, why we collect it, and your rights over it.`,
  sections: [
    {
      heading: "Who we are",
      paragraphs: [
        `${who} is the controller of the personal information described here.${
          company.icoNumber ? ` We are registered with the Information Commissioner's Office under registration number ${company.icoNumber}.` : ""
        }`,
        `Questions about this policy or your information: email ${company.email}.`,
      ],
    },
    {
      heading: "What we collect",
      paragraphs: ["When you book a free website check or send us a message through the form, we collect:"],
      bullets: [
        "your type of business and business name",
        "your name, phone number and email address",
        "your current website address, if you give it",
        "anything you write in the message box",
      ],
      after: [
        "If you email or call us, we keep what you tell us and your contact details.",
        "Our hosting provider automatically records technical information when you visit, such as your IP address, browser type and the pages you request. This is used to keep the site running and secure.",
        "We do not use analytics or advertising trackers on savv8.com.",
      ],
    },
    {
      heading: "Why we use it, and our legal basis",
      bullets: [
        "To reply to your enquiry, arrange your website check and follow up on it. Our legal basis is our legitimate interest in responding to people who contact us, and taking steps at your request before entering a contract.",
        "To keep savv8.com working and secure. Our legal basis is our legitimate interest in running a safe website.",
        "If you become a client, to provide the service and keep business and tax records. Our legal bases are performance of our contract with you and our legal obligations.",
      ],
      after: ["We do not sell your information, and we do not use it for automated decision-making."],
    },
    {
      heading: "Who we share it with",
      paragraphs: [
        "We share your information only with service providers who process it on our behalf, under contracts that require them to protect it:",
      ],
      bullets: [
        "Vercel, which hosts savv8.com",
        "the provider that receives submissions from our enquiry form, and our email provider",
        "the workspace tool we use to keep track of enquiries and clients",
      ],
      after: [
        "We may also share information if the law requires it, or with professional advisers such as our accountant or solicitor.",
      ],
    },
    {
      heading: "International transfers",
      paragraphs: [
        "Some of these providers store or process data outside the UK, including in the United States. When they do, we rely on safeguards recognised under UK data protection law, such as the UK Extension to the EU–US Data Privacy Framework or the International Data Transfer Addendum.",
      ],
    },
    {
      heading: "How long we keep it",
      bullets: [
        "Enquiries that don't lead to work: up to 24 months after our last contact, then deleted.",
        "Client records: for the length of the agreement and 6 years after it ends, for legal and tax purposes.",
        "Hosting logs: for the short period set by our hosting provider.",
      ],
    },
    {
      heading: "Your rights",
      paragraphs: ["You have the right to:"],
      bullets: [
        "ask for a copy of the personal information we hold about you",
        "ask us to correct it or delete it",
        "object to or ask us to restrict how we use it",
        "ask us to transfer it to you or another organisation",
      ],
      after: [
        `To use any of these rights, email ${company.email}. We'll reply within one month.`,
        "If you're unhappy with how we've handled your information, you can complain to the Information Commissioner's Office at ico.org.uk or on 0303 123 1113. We'd appreciate the chance to put things right first.",
      ],
    },
    {
      heading: "Websites we run for our clients",
      paragraphs: [
        "When Savv8 builds and hosts a website for a business, that business decides how its customers' information is used and is the controller of it. Savv8 processes that information on the business's behalf under our client agreement. Each of those websites has its own privacy notice.",
      ],
    },
    {
      heading: "Changes to this policy",
      paragraphs: ["We'll update this page if anything changes, and change the date at the top."],
    },
  ],
};

export const cookiePolicy: LegalDoc = {
  title: "Cookie policy",
  intro: "This page explains how savv8.com uses cookies and similar technologies.",
  sections: [
    {
      heading: "We don't use cookies on savv8.com",
      paragraphs: [
        "savv8.com does not set cookies or use similar technologies such as tracking pixels or local storage. We don't use analytics, advertising or social media trackers, so there's nothing to accept or decline.",
        "Our fonts and images are served from our own website, so visiting savv8.com doesn't load content from other companies' servers.",
      ],
    },
    {
      heading: "Our hosting provider",
      paragraphs: [
        "Our hosting provider, Vercel, records technical information such as your IP address when you visit, to deliver the site and protect it from attacks. This is described in our privacy policy.",
      ],
    },
    {
      heading: "If this changes",
      paragraphs: [
        "If we ever add cookies that aren't strictly necessary, such as analytics, we'll update this page and ask for your consent before setting them.",
        `Questions: email ${company.email}.`,
      ],
    },
  ],
};

export const termsOfUse: LegalDoc = {
  title: "Website terms of use",
  intro: `These terms apply to your use of savv8.com, which is run by ${who}. By using the site you agree to them.`,
  sections: [
    {
      heading: "Our services are covered by a separate agreement",
      paragraphs: [
        "These terms cover the website only. If you become a client, the website services we provide are governed by the written client agreement you sign before work starts, which sets out what's included, the fees, the minimum term and how to cancel.",
      ],
    },
    {
      heading: "Information on this site",
      paragraphs: [
        "We work to keep the site accurate and up to date, but it's general information, not an offer. Packages, prices and features shown may change, and the price you pay is the one confirmed in your client agreement. Example websites and businesses shown on the site are illustrations, not real clients.",
      ],
    },
    {
      heading: "Using the site",
      bullets: [
        "Don't misuse the site, for example by trying to gain unauthorised access, introducing viruses or sending spam through our forms.",
        "Information you send us through the site is handled as described in our privacy policy.",
      ],
    },
    {
      heading: "Our content",
      paragraphs: [
        `The design, text and graphics on savv8.com belong to ${company.name} or are used with permission. Photographs are used under their creators' licences. You may view and share pages for your own use, but not copy the site's content for commercial use without our permission.`,
      ],
    },
    {
      heading: "Links to other websites",
      paragraphs: ["Where we link to other websites, we're not responsible for their content or how they handle your information."],
    },
    {
      heading: "Our liability",
      paragraphs: [
        "We provide the site free of charge and can't promise it will always be available or error-free. We're not liable for any loss arising from your use of the site, except where the law doesn't allow us to limit liability, such as for death or personal injury caused by our negligence, or for fraud.",
      ],
    },
    {
      heading: "Governing law",
      paragraphs: [
        "These terms are governed by the law of England and Wales, and the courts of England and Wales have jurisdiction over any dispute.",
        `Questions about these terms: email ${company.email}.`,
      ],
    },
  ],
};
